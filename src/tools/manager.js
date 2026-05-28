export class PluginManager {
    constructor() {
        this.plugins = new Map();
        this.modules = new Map();
        this.healthReports = [];
    }
    /**
     * Safe registration for tools.
     * Wraps initialization in try/catch to prevent substrate crash.
     */
    async registerTool(plugin) {
        try {
            if (plugin.initialize) {
                await plugin.initialize();
            }
            this.plugins.set(plugin.definition.function.name, plugin);
            return true;
        }
        catch (e) {
            this.healthReports.push({
                module: `Tool:${plugin.definition.function.name}`,
                error: e.message
            });
            console.error(`[SUBSTRATE] Failed to initialize tool ${plugin.definition.function.name}:`, e.message);
            return false;
        }
    }
    /**
     * Safe registration for background modules (non-tools).
     */
    async useModule(module) {
        try {
            await module.initialize();
            this.modules.set(module.name, module);
            return true;
        }
        catch (e) {
            this.healthReports.push({
                module: `Module:${module.name}`,
                error: e.message
            });
            console.error(`[SUBSTRATE] Failed to initialize module ${module.name}:`, e.message);
            return false;
        }
    }
    getDefinitions() {
        return Array.from(this.plugins.values()).map(p => p.definition);
    }
    hasTool(name) {
        return typeof name === "string" && this.plugins.has(name);
    }
    getHealthSummary() {
        if (this.healthReports.length === 0)
            return "";
        return this.healthReports
            .map(h => `- ${h.module}: ${h.error}`)
            .join("\n");
    }
    async execute(name, args) {
        const plugin = this.plugins.get(name);
        if (!plugin) {
            return `Error: Tool '${name}' not found.`;
        }
        try {
            return await plugin.execute(args);
        }
        catch (e) {
            return `Error executing tool '${name}': ${e.message}`;
        }
    }
}
