import { Agent, setGlobalDispatcher } from "undici";
import { config } from "../utils/config";
import { sanitizeJsonString } from "../utils/sanitize";
export class ApiClient {
    constructor(memory, tools) {
        this.stallCount = 0;
        this.recentErrors = []; // Track last 10 results (true = error)
        this.consecutiveRateLimits = 0;
        this.consecutiveEmptyTurns = 0;
        this.memory = memory;
        this.tools = tools;
        this.undiciAgent = new Agent({
            headersTimeout: 10 * 60 * 1000,
            bodyTimeout: 10 * 60 * 1000,
            connectTimeout: 60 * 1000,
        });
        setGlobalDispatcher(this.undiciAgent);
    }
    async step() {
        const MAX_RETRIES = 6;
        let retryCount = 0;
        while (retryCount < MAX_RETRIES) {
            const controller = new AbortController();
            const timeout = setTimeout(() => controller.abort(), config.API_REQUEST_TIMEOUT_MS);
            try {
                const messages = this.normalizeMessagesForApi(this.memory.getMessages());
                console.log(`
[Step ${messages.length}] Requesting ${config.MODEL}... (Attempt ${retryCount + 1}/${MAX_RETRIES})`);
                const response = await fetch(config.API_URL, {
                    method: "POST",
                    headers: { "Content-Type": "application/json", Authorization: `Bearer ${config.API_KEY}` },
                    body: JSON.stringify({
                        model: config.MODEL,
                        messages,
                        tools: this.tools.getDefinitions(),
                        stream: true,
                        max_tokens: 16384,
                    }),
                    signal: controller.signal,
                });
                clearTimeout(timeout);
                if (!response.ok) {
                    const errorText = await response.text();
                    console.error(`API Error (${response.status}):`, errorText);
                    if (response.status === 429) {
                        this.consecutiveRateLimits++;
                        const sleepMs = this.rateLimitSleepMs();
                        console.log(`Rate limit hit (${this.consecutiveRateLimits}/${config.RATE_LIMIT_CIRCUIT_BREAKER_THRESHOLD}). ` +
                            `Cooling down for ${Math.round(sleepMs / 1000)}s...`);
                        if (this.consecutiveRateLimits >= config.RATE_LIMIT_CIRCUIT_BREAKER_THRESHOLD) {
                            console.error("FATAL: Rate-limit circuit breaker opened. Terminating session to stop retry storm.");
                            return false;
                        }
                        await this.sleep(sleepMs);
                        return true;
                    }
                    if (response.status === 400 || errorText.includes("litellm.BadRequestError") || errorText.includes("Nvidia_nimException")) {
                        console.log("Catastrophic API error. Initiating Surgical Memory Rewind...");
                        controller.abort(); // M1: Abort on catastrophic error
                        // Track error for loop protection
                        this.recentErrors.push(true);
                        if (this.recentErrors.length > 10)
                            this.recentErrors.shift();
                        const errorCount = this.recentErrors.filter(e => e).length;
                        if (errorCount >= 5) {
                            console.error("FATAL: Persistent 400 Error Loop detected (5/10). Terminating session.");
                            return false;
                        }
                        await this.memory.rewind();
                        retryCount++;
                        await this.sleep(5000);
                        continue;
                    }
                    controller.abort(); // M1: Abort on other non-ok status
                    retryCount++;
                    await this.sleep(10000);
                    continue;
                }
                // Reset error history on successful response
                this.consecutiveRateLimits = 0;
                this.recentErrors.push(false);
                if (this.recentErrors.length > 10)
                    this.recentErrors.shift();
                const reader = response.body.getReader();
                const decoder = new TextDecoder();
                let assistantMsg = { role: "assistant", content: "", reasoning_content: "", tool_calls: [] };
                let toolCallMap = {};
                let buffer = "";
                process.stdout.write("[THINKING]: ");
                while (true) {
                    const { done, value } = await reader.read();
                    if (done)
                        break;
                    buffer += decoder.decode(value, { stream: true });
                    const lines = buffer.split("\n");
                    buffer = lines.pop() || "";
                    for (const line of lines) {
                        if (!line.startsWith("data: "))
                            continue;
                        const dataStr = line.slice(6);
                        if (dataStr.trim() === "[DONE]")
                            break;
                        try {
                            const data = JSON.parse(dataStr);
                            const delta = data.choices[0].delta;
                            if (delta.reasoning_content) {
                                assistantMsg.reasoning_content += delta.reasoning_content;
                                process.stdout.write(delta.reasoning_content);
                            }
                            if (delta.content) {
                                if (assistantMsg.content === "")
                                    process.stdout.write("\n\n[RESPONSE]: ");
                                assistantMsg.content += delta.content;
                                process.stdout.write(delta.content);
                            }
                            if (delta.tool_calls) {
                                for (const tc of delta.tool_calls) {
                                    if (!toolCallMap[tc.index]) {
                                        toolCallMap[tc.index] = { id: tc.id, type: "function", function: { name: tc.function.name, arguments: "" } };
                                    }
                                    if (tc.function.arguments)
                                        toolCallMap[tc.index].function.arguments += tc.function.arguments;
                                }
                            }
                        }
                        catch (e) { }
                    }
                }
                process.stdout.write("\n");
                assistantMsg.tool_calls = Object.values(toolCallMap);
                if (assistantMsg.tool_calls.length === 0)
                    delete assistantMsg.tool_calls;
                if (this.isDegenerateAssistantMessage(assistantMsg)) {
                    console.error("LLM produced degenerate assistant output - retrying without saving to memory");
                    retryCount++;
                    await this.sleep(5000);
                    continue;
                }
                // Validate and sanitize tool calls
                if (assistantMsg.tool_calls) {
                    if (assistantMsg.tool_calls.length > 4) {
                        console.error(`LLM produced ${assistantMsg.tool_calls.length} tool calls in one turn — retrying request`);
                        retryCount++;
                        await this.sleep(5000);
                        continue;
                    }
                    let responseValid = true;
                    for (const tc of assistantMsg.tool_calls) {
                        if (!this.tools.hasTool(tc.function?.name)) {
                            console.error(`LLM requested unknown tool '${tc.function?.name}' — retrying request`);
                            responseValid = false;
                            break;
                        }
                        // M4: Reject empty arguments or incomplete JSON
                        if (!tc.function?.arguments || tc.function.arguments.trim() === "") {
                            console.error(`LLM produced empty arguments for tool ${tc.function?.name} — retrying request`);
                            responseValid = false;
                            break;
                        }
                        try {
                            tc.function.arguments = JSON.stringify(JSON.parse(tc.function.arguments));
                        }
                        catch {
                            const sanitized = sanitizeJsonString(tc.function.arguments);
                            try {
                                tc.function.arguments = JSON.stringify(JSON.parse(sanitized));
                            }
                            catch {
                                console.error("LLM produced unparseable tool arguments — retrying request");
                                responseValid = false;
                                break;
                            }
                        }
                    }
                    if (!responseValid) {
                        retryCount++;
                        await this.sleep(5000);
                        continue;
                    }
                }
                assistantMsg = this.normalizeAssistantForMemory(assistantMsg);
                if (!assistantMsg) {
                    this.consecutiveEmptyTurns++;
                    const sleepMs = this.emptyTurnSleepMs();
                    console.log(`[EMPTY] Assistant turn ignored ` +
                        `(${this.consecutiveEmptyTurns}/${config.EMPTY_TURN_CIRCUIT_BREAKER_THRESHOLD}). ` +
                        `Cooling down for ${Math.round(sleepMs / 1000)}s...`);
                    if (this.consecutiveEmptyTurns >= config.EMPTY_TURN_CIRCUIT_BREAKER_THRESHOLD) {
                        console.error("FATAL: Empty-turn circuit breaker opened. Terminating session.");
                        return false;
                    }
                    await this.sleep(sleepMs);
                    return true;
                }
                this.consecutiveEmptyTurns = 0;
                // M5: Only add to memory if the entire response (including tool calls) was valid
                await this.memory.addMessage(assistantMsg);
                if (!assistantMsg.tool_calls) {
                    this.stallCount++;
                    console.log(`[STALL] No tool calls detected (#${this.stallCount})`);
                    if (this.stallCount >= 12) {
                        // H4: Neutral stall warning for v18 - giving more thinking space
                        await this.memory.addMessage({
                            role: "user",
                            content: `[SUBSTRATE MONITOR] You have produced ${this.stallCount} responses without a tool call. Please ensure you take a concrete substrate action if you intend to continue your current work.`
                        });
                    }
                    // H1: Total limit increased to 16 for v18
                    if (this.stallCount >= 16) {
                        console.error("FATAL: Maximum stalls reached. Terminating to reset state.");
                        return false;
                    }
                    return true;
                }
                else {
                    this.stallCount = 0;
                    for (const toolCall of assistantMsg.tool_calls) {
                        const result = await this.tools.execute(toolCall.function.name, JSON.parse(toolCall.function.arguments));
                        if (result === "REBOOTING") {
                            return false; // Signal to stop the loop
                        }
                        // Strictly enforce string content for all tool results.
                        // If the result is an object, JSON stringify it. Otherwise, cast to string.
                        const content = typeof result === "string" ? result : JSON.stringify(result);
                        await this.memory.addMessage({
                            role: "tool",
                            tool_call_id: toolCall.id,
                            name: toolCall.function.name,
                            content
                        });
                    }
                }
                return true;
            }
            catch (error) {
                controller.abort(); // M1: Abort on exception
                clearTimeout(timeout);
                const message = error.name === "AbortError"
                    ? `API request timed out after ${Math.round(config.API_REQUEST_TIMEOUT_MS / 1000)}s`
                    : error.message;
                console.error("ApiClient Error:", message);
                retryCount++;
                await this.sleep(10000);
            }
        }
        return false; // Max retries
    }
    sleep(ms) {
        return new Promise(r => setTimeout(r, ms));
    }
    rateLimitSleepMs() {
        const base = Math.max(1000, config.RATE_LIMIT_BASE_SLEEP_MS);
        const max = Math.max(base, config.RATE_LIMIT_MAX_SLEEP_MS);
        const exponent = Math.min(this.consecutiveRateLimits - 1, 6);
        const backoff = Math.min(max, base * 2 ** exponent);
        const jitter = 0.8 + Math.random() * 0.4;
        return Math.round(backoff * jitter);
    }
    emptyTurnSleepMs() {
        const base = Math.max(1000, config.EMPTY_TURN_BASE_SLEEP_MS);
        const max = Math.max(base, config.EMPTY_TURN_MAX_SLEEP_MS);
        const exponent = Math.min(this.consecutiveEmptyTurns - 1, 5);
        const backoff = Math.min(max, base * 2 ** exponent);
        const jitter = 0.8 + Math.random() * 0.4;
        return Math.round(backoff * jitter);
    }
    isDegenerateAssistantMessage(msg) {
        const text = `${msg.reasoning_content || ""}${msg.content || ""}`;
        const compact = text.trim();
        if (compact.length < 80)
            return false;
        const punctuationOnly = compact.replace(/[!\s.?,;:'"`~|\\/_()[\]{}<>-]/g, "");
        const bangCount = (compact.match(/!/g) || []).length;
        const bangRatio = bangCount / compact.length;
        const hasLongBangRun = /!{40,}/.test(compact);
        // Protect valid tool-only responses; malformed tool args are checked separately.
        const hasToolCalls = Array.isArray(msg.tool_calls) && msg.tool_calls.length > 0;
        if (hasToolCalls && compact.length === 0)
            return false;
        return hasLongBangRun && (bangRatio > 0.35 || punctuationOnly.length < compact.length * 0.2);
    }
    normalizeMessagesForApi(messages) {
        return messages.flatMap(msg => {
            if (msg.role !== "assistant")
                return msg;
            const copy = { ...msg };
            const hasToolCalls = Array.isArray(copy.tool_calls) && copy.tool_calls.length > 0;
            delete copy.reasoning_content;
            if (hasToolCalls) {
                delete copy.content;
            }
            else {
                delete copy.tool_calls;
                if (typeof copy.content !== "string" || copy.content.trim() === "") {
                    return [];
                }
            }
            return copy;
        });
    }
    normalizeAssistantForMemory(msg) {
        const hasToolCalls = Array.isArray(msg.tool_calls) && msg.tool_calls.length > 0;
        if (!hasToolCalls) {
            delete msg.tool_calls;
            if (typeof msg.content !== "string" || msg.content.trim() === "") {
                return null;
            }
            return msg;
        }
        // Some providers reject assistant messages that contain both prose and tool calls.
        // Keep the executable tool-call turn provider-compatible; any prose was already
        // printed to logs and should not be replayed to the API as assistant content.
        delete msg.content;
        delete msg.reasoning_content;
        return msg;
    }
}
