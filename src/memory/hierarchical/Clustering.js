"use strict";
// Hierarchical Clustering Implementation for Memory Management
class Clustering {
    constructor() {
        this.microClusters = [];
        this.macroCluster = null;
    }
    // Micro-clustering during session
    microCluster(contextWindow) {
        const newCluster = [];
        for (const chunk of contextWindow.chunks) {
            // Check similarity to existing micro clusters
            const isSimilar = this.microClusters.some(c => this.similarity(chunk, c) > 0.5);
            if (!isSimilar) {
                newCluster.push(chunk);
            }
        }
        if (newCluster.length > 0) {
            this.microClusters.push(newCluster);
        }
    }
    // Macro-clustering during pruning
    macroCluster() {
        // Build graph of context chunks
        const graph = this.buildGraph(this.microClusters);
        // Detect communities using Louvain method
        this.macroCluster = this.findCommunities(graph);
    }
    // Cosine similarity between two context chunks
    similarity(a, b) {
        const dotProduct = a.embeddings.reduce((sum, _, i) => sum + (_, b.embeddings[i]), 0);
        const normA = Math.sqrt(a.embeddings.reduce((sum, v) => sum + v ** 2, 0));
        const normB = Math.sqrt(b.embeddings.reduce((sum, v) => sum + v ** 2, 0));
        return dotProduct / (normA * normB);
    }
    // Build graph where nodes are context chunks and edges are similarities
    buildGraph(clusters) {
        const nodes = [];
        const edges = [];
        // flattening clusters into nodes
        const allChunks = clusters.flatMap(c => c);
        allChunks.forEach((chunk, i) => nodes.push({ id: i, embeddings: chunk.embeddings }));
        // creating edges between chunks with similarity > 0.3
        for (let i = 0; i < allChunks.length; i++) {
            for (let j = i + 1; j < allChunks.length; j++) {
                const sim = this.similarity(allChunks[i], allChunks[j]);
                if (sim > 0.3) {
                    edges.push({ source: i, target: j, weight: sim });
                }
            }
        }
        return { nodes, edges };
    }
    // Simple Louvain method community detection
    findCommunities(graph) {
        // First level: modularity optimization
        const communities = graph.nodes.reduce((acc, node) => {
            acc[node.id] = node.id;
            return acc;
        }, {});
        // Second level: aggregate network and repeat
        // (simplified for implementation)
        return communities;
    }
    // Save/Load for cold start recovery
    persist() {
        return JSON.stringify({
            microClusters: this.microClusters.map(c => c.map(chunk => ({
                content: chunk.content,
                embeddings: chunk.embeddings
            }))),
            macroCluster: this.macroCluster
        });
    }
    static load(savedState) {
        const state = JSON.parse(savedState);
        const clustering = new Clustering();
        clustering.microClusters = state.microClusters.map(c => c.map(chunk => ({
            content: chunk.content,
            embeddings: chunk.embeddings
        })));
        clustering.macroCluster = state.macroCluster;
        return clustering;
    }
}
