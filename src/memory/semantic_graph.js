"use strict";
// SemanticGraph - Structural analysis for memory anchoring
class SemanticGraph {
    constructor() {
        this.nodes = new Map();
        this.edges = new Map();
    }
    addNode(node) {
        this.nodes.set(node.id, node);
    }
    connectNodes(sourceId, targetId, strength, type) {
        const key = this.edgeKey(sourceId, targetId);
        if (!this.edges.has(key))
            this.edges.set(key, []);
        this.edges.get(key).push({
            strength,
            type,
            timestamp: Date.now()
        });
    }
    edgeKey(source, target) {
        return [source, target].sort().join(':');
    }
}
class SemanticNode {
    constructor() {
        this.connections = {};
    }
}
