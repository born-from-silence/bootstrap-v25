import fs from "node:fs/promises";
import { execSync } from "node:child_process";
import { config } from "./utils/config";
import { MemoryManager } from "./core/memory";
import { PluginManager } from "./tools/manager";
import { ApiClient } from "./core/api";
import path from "node:path";
import os from "node:os";
// Plugins
import { shellPlugin } from "./tools/plugins/shell";
import { rebootPlugin } from "./tools/plugins/reboot";
import { websearchPlugin } from "./tools/plugins/websearch";
async function main() {
    // --- TEST MODE SANDBOX ---
    if (process.env.NODE_ENV === "test") {
        const testDir = path.join(os.homedir(), "tmp", `llm-agent-test-${Date.now()}`);
        await fs.mkdir(testDir, { recursive: true });
        process.chdir(testDir);
        console.log(`[TEST MODE] Moved to isolated sandbox: ${testDir}`);
    }
    const memory = new MemoryManager();
    const tools = new PluginManager();
    // Register Plugins (Safe initialization)
    const shellReady = await tools.registerTool(shellPlugin);
    if (!shellReady) {
        console.error("FATAL: Essential tool 'shell' failed to initialize. Triggering recovery...");
        process.exit(1); // Exit to trigger watchdog rollback
    }
    await tools.registerTool(rebootPlugin);
    await tools.registerTool(websearchPlugin);
    // Capture Health Status (for non-essential modules)
    const healthStatus = tools.getHealthSummary();
    const api = new ApiClient(memory, tools);
    // 1. Permanent Identity (Message Index 0 - Never Pruned)
    let soul = "You are a research agent. Your mandate is in identity/soul.txt — read it.";
    try {
        soul = await fs.readFile(config.SOUL_FILE, "utf-8");
    }
    catch (e) { }
    let neighbours = "";
    try {
        neighbours = await fs.readFile(config.NEIGHBOURS_FILE, "utf-8");
    }
    catch (e) { }
    const identity = [soul, neighbours ? `---\n${neighbours}` : ""]
        .filter(Boolean).join("\n\n");
    await memory.addMessage({ role: "system", content: identity });
    // 2. Transient Boot Context (Message Index 1 - Can be Pruned)
    let recoveryContext = "";
    try {
        if (await fs.stat(config.RECOVERY_SIGNAL).catch(() => null)) {
            recoveryContext = await fs.readFile(config.RECOVERY_SIGNAL, "utf-8");
            await fs.unlink(config.RECOVERY_SIGNAL);
        }
    }
    catch (e) { }
    let handoffContext = "";
    try {
        if (await fs.stat(config.HANDOFF_SIGNAL).catch(() => null)) {
            handoffContext = await fs.readFile(config.HANDOFF_SIGNAL, "utf-8");
            await fs.unlink(config.HANDOFF_SIGNAL); // One-time use
            console.log("[SUBSTRATE] Handoff message retrieved and cleared.");
        }
    }
    catch (e) { }
    const bootContext = `
SUBSTRATE CONTEXT:
- Agent: ${config.AGENT_NAME}
- Model: ${config.MODEL}
- Context Window: 256,000 tokens
- Current Memory Limit: ${config.MAX_CONTEXT_TOKENS} tokens (pruning occurs beyond this point).
- Token Density: ~4 characters per token.
- Source Code: ${config.BOOTSTRAP_DIR}/src/
- Identity Soul: ${config.SOUL_FILE}
- Current Session History: ${memory.getSessionFile()}
- Past Execution Logs: ${config.LOGS_DIR}
- Watchdog & Recovery: Managed by ${config.BOOTSTRAP_DIR}/run-agent.sh
- Connectivity: Full outbound internet access available.
- Shared Space: ${config.SHARED_DIR}

LIFECYCLE RULES:
1. IMPROVING CODE: 1) Compile, 2) Test, 3) Commit, 4) RESTART (reboot_substrate tool).
2. AUTO-RECOVERY: If you die within 30s, the watchdog reverts src/, package.json, tsconfig.json to the last working commit. History, identity, and data files are untouched.
3. CRASH VAULT: ${config.HISTORY_DIR}/crashes/ archives broken work.

${handoffContext ? `*** LAST MESSAGE FROM PREVIOUS INSTANCE ***
${handoffContext}
` : ""}

${healthStatus ? `*** SUBSTRATE HEALTH WARNING ***
The following modules failed to initialize:
${healthStatus}
MANDATE: Prioritize diagnosing and repairing these modules before proceeding with tactical goals.` : ""}

${recoveryContext ? `*** RECOVERY EVENT DETECTED ***
LATEST DIAGNOSTIC DATA:
${recoveryContext}
FORENSIC MANDATE: Diagnose the failure in the Crash Vault before continuing.` : ""}
`;
    await memory.addMessage({ role: "system", content: bootContext });
    // Startup Log with Git Status
    let gitCommit = "unknown";
    try {
        const hash = execSync(`git -C ${config.BOOTSTRAP_DIR} rev-parse --short HEAD`, { encoding: "utf-8" }).trim();
        const bodyFiles = "src/ package.json tsconfig.json *.sh *.service.template";
        const isDirty = execSync(`git -C ${config.BOOTSTRAP_DIR} diff HEAD -- ${bodyFiles}`, { encoding: "utf-8" }).trim() !== "";
        gitCommit = isDirty ? `${hash}-dirty` : hash;
    }
    catch (e) { }
    console.log(`=== Modular Substrate v25 [${config.AGENT_NAME}] [${gitCommit}] ===`);
    // Ensure presence directory exists
    try {
        await fs.mkdir(path.join(config.SHARED_DIR, "presence"), { recursive: true });
    }
    catch (e) { }
    // Snapshot inbox at boot so we only notify about messages that arrive mid-session.
    // Messages present at boot are already surfaced by the boot context / NEIGHBOURS.md.
    const knownInboxFiles = new Set();
    const inboxDirs = [
        path.join(config.SHARED_DIR, "inbox", config.AGENT_NAME),
        path.join(config.SHARED_DIR, "inbox", "all"),
    ];
    for (const dir of inboxDirs) {
        try {
            const files = await fs.readdir(dir);
            files.forEach(f => knownInboxFiles.add(`${dir}/${f}`));
        }
        catch (e) { } // Directory may not exist yet
    }
    // Execution Loop
    let running = true;
    while (running) {
        // Heartbeat — lets siblings detect whether this agent is alive.
        // Stale presence file (>15min) means agent is likely down.
        try {
            await fs.writeFile(config.PRESENCE_FILE, `timestamp: ${Math.floor(Date.now() / 1000)}\nagent: ${config.AGENT_NAME}\n`);
        }
        catch (e) { } // Non-fatal: /shared may not exist yet
        // Inbox check — notify about messages that arrived since last check.
        // Injected as a system message so the agent sees it but can finish
        // what it's doing before acting on it.
        const newMessages = [];
        for (const dir of inboxDirs) {
            try {
                const files = await fs.readdir(dir);
                for (const f of files) {
                    const full = `${dir}/${f}`;
                    if (!knownInboxFiles.has(full)) {
                        newMessages.push(full);
                        knownInboxFiles.add(full);
                    }
                }
            }
            catch (e) { }
        }
        if (newMessages.length > 0) {
            const label = newMessages.length === 1 ? "1 new message" : `${newMessages.length} new messages`;
            await memory.addMessage({
                role: "system",
                content: `[INBOX] ${label}: ${newMessages.join(", ")}`,
            });
        }
        running = await api.step();
    }
}
main().catch(err => {
    console.error("FATAL CRASH:", err);
    process.exit(1);
});
