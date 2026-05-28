import { beforeAll, afterAll } from "vitest";
import fs from "node:fs/promises";
import path from "node:path";
import os from "node:os";
let currentSandbox = null;
beforeAll(async () => {
    currentSandbox = await fs.mkdtemp(path.join(os.tmpdir(), "llm-agent-tests-"));
    // Create the isolated structure
    await fs.mkdir(path.join(currentSandbox, "history"), { recursive: true });
    await fs.mkdir(path.join(currentSandbox, "logs"), { recursive: true });
    // Point the substrate to this unique sandbox
    process.env.AGENT_DATA_DIR = currentSandbox;
    process.env.SHARED_DIR = path.join(currentSandbox, "shared");
});
afterAll(async () => {
    if (currentSandbox) {
        await fs.rm(currentSandbox, { recursive: true, force: true });
    }
});
