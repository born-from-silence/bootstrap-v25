import { afterEach, describe, test, expect, vi } from "vitest";
import { ApiClient } from "./api";
import { MemoryManager } from "./memory";
import { PluginManager } from "../tools/manager";
import { config } from "../utils/config";
describe("ApiClient", () => {
    afterEach(() => {
        vi.restoreAllMocks();
    });
    test("should initialize with zero stall count", () => {
        const memory = new MemoryManager();
        const tools = new PluginManager();
        const api = new ApiClient(memory, tools);
        // Using private access for testing purposes
        expect(api.stallCount).toBe(0);
    });
    test("detects exclamation-dominated degenerate assistant output", () => {
        const memory = new MemoryManager();
        const tools = new PluginManager();
        const api = new ApiClient(memory, tools);
        expect(api.isDegenerateAssistantMessage({
            role: "assistant",
            content: ` ${"!".repeat(1000)}`,
        })).toBe(true);
        expect(api.isDegenerateAssistantMessage({
            role: "assistant",
            content: "I found the issue. The benchmark should preserve whole reasoning chains before pruning.",
        })).toBe(false);
    });
    test("opens rate-limit circuit breaker after repeated 429s", async () => {
        const memory = new MemoryManager();
        const tools = new PluginManager();
        const api = new ApiClient(memory, tools);
        config.RATE_LIMIT_BASE_SLEEP_MS = 1;
        config.RATE_LIMIT_MAX_SLEEP_MS = 1;
        config.RATE_LIMIT_CIRCUIT_BREAKER_THRESHOLD = 2;
        api.sleep = vi.fn(async () => { });
        vi.stubGlobal("fetch", vi.fn(async () => ({
            ok: false,
            status: 429,
            text: async () => JSON.stringify({ error: { message: "Too Many Requests" } }),
        })));
        await memory.addMessage({ role: "system", content: "System" });
        expect(await api.step()).toBe(true);
        expect(await api.step()).toBe(false);
        expect(api.consecutiveRateLimits).toBe(2);
    });
    test("normalizes assistant tool-call messages for strict providers", async () => {
        const memory = new MemoryManager();
        const tools = new PluginManager();
        const api = new ApiClient(memory, tools);
        const normalized = api.normalizeMessagesForApi([
            {
                role: "assistant",
                content: "I will run a command.",
                reasoning_content: "Need shell.",
                tool_calls: [{
                        id: "call_1",
                        type: "function",
                        function: { name: "run_shell", arguments: "{\"command\":\"pwd\"}" },
                    }],
            },
        ]);
        expect(normalized[0].tool_calls).toHaveLength(1);
        expect(normalized[0].content).toBeUndefined();
        expect(normalized[0].reasoning_content).toBeUndefined();
    });
    test("drops empty assistant messages before API requests", async () => {
        const memory = new MemoryManager();
        const tools = new PluginManager();
        const api = new ApiClient(memory, tools);
        const normalized = api.normalizeMessagesForApi([
            { role: "system", content: "System" },
            { role: "assistant", content: "", reasoning_content: "" },
            { role: "assistant", content: "  " },
            { role: "assistant", content: "Useful content", reasoning_content: "hidden" },
        ]);
        expect(normalized).toHaveLength(2);
        expect(normalized[1]).toEqual({ role: "assistant", content: "Useful content" });
    });
    test("opens empty-turn circuit breaker instead of retrying tightly", async () => {
        const memory = new MemoryManager();
        const tools = new PluginManager();
        const api = new ApiClient(memory, tools);
        config.EMPTY_TURN_BASE_SLEEP_MS = 1;
        config.EMPTY_TURN_MAX_SLEEP_MS = 1;
        config.EMPTY_TURN_CIRCUIT_BREAKER_THRESHOLD = 2;
        api.sleep = vi.fn(async () => { });
        vi.stubGlobal("fetch", vi.fn(async () => ({
            ok: true,
            body: {
                getReader: () => {
                    let sent = false;
                    return {
                        read: async () => {
                            if (sent)
                                return { done: true, value: undefined };
                            sent = true;
                            return {
                                done: false,
                                value: new TextEncoder().encode('data: {"choices":[{"delta":{}}]}\\n\\n'),
                            };
                        },
                    };
                },
            },
        })));
        await memory.addMessage({ role: "system", content: "System" });
        expect(await api.step()).toBe(true);
        expect(await api.step()).toBe(false);
        expect(api.consecutiveEmptyTurns).toBe(2);
    });
});
