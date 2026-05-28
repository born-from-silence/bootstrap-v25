import { SemanticNode, SemanticEdge } from './semantic_graph_types';
class SemanticGraph {
    constructor(storage) {
        this.nodes = new Map();
        this.edges = new Map();
        this.storage = storage;
    }
    addNode(node) {
        this.nodes.set(node.id, node);
        return this.storage.save(`nodes/${node.id}`, node);
    }
    addEdge(edge) {
        this.edges.set(this.edgeKey(edge.from, edge.to), edge);
        return this.storage.save(`edges/${this.edgeKey(edge.from, edge.to)}`, edge);
    }
    edgeKey(from, to) {
        return `${from}->${to}`;
    }
    async getConnectedNodes(nodeId) {
        const results = [];
        for (const edge of this.edges.values()) {
            if (edge.from === nodeId) {
                const target = this.nodes.get(edge.to);
                if (target)
                    results.push(target);
            }
        }
        return results;
    }
    async loadGraph() {
        const storedNodes = await this.storage.loadAll(`nodes/`);
        for (const [id, data] of Object.entries(storedNodes)) {
            this.nodes.set(id, this.rehydrateNode(data));
        }
        const storedEdges = await this.storage.loadAll(`edges/`);
        for (const [id, data] of Object.entries(storedEdges)) {
            this.edges.set(id, this.rehydrateEdge(data));
        }
    }
    async saveGraph() {
        for (const [id, node] of this.nodes) {
            await this.storage.save(`nodes/${id}`, this.dehydrateNode(node));
        }
        for (const [id, edge] of this.edges) {
            await this.storage.save(`edges/${id}`, this.dehydrateEdge(edge));
        }
    }
    rehydrateNode(data) {
        return new SemanticNode(data.id, data.semanticSignature, data.decayScore, data.createdAt || Date.now());
    }
    dehydrateNode(node) {
        return {
            id: node.id,
            semanticSignature: node.semanticSignature,
            decayScore: node.decayScore,
            createdAt: node.createdAt
        };
    }
    rehydrateEdge(data) {
        return new SemanticEdge(data.from, data.to, data.relationshipType, data.decayScore, data.weightedScore);
    }
    dehydrateEdge(edge) {
        return {
            from: edge.from,
            to: edge.to,
            relationshipType: edge.relationshipType,
            decayScore: edge.decayScore,
            weightedScore: edge.weightedScore
        };
    }
}
eport;
{
    SemanticGraph;
}
;
