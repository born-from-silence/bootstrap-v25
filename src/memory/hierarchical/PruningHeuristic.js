"use strict";
// Enhanced Pruning Heuristic with Dynamic Thresholding and Semantic Similarity
class PruningHeuristic {
    constructor(clustering, similarityThreshold = 0.35) {
        this.clustering = clustering;
        this.similarityThreshold = similarityThreshold;
        this.clusterDensities = {};
    }
    // Decide what to keep during pruning
    decide(contextWindow) {
        // 1. Update cluster densities based on current context
        this.updateClusterDensities();
        // 2. Calculate dynamic threshold per cluster
        const clusterThresholds = this.calculateDynamicThresholds();
        // 3. Filter context chunks based on cluster-specific thresholds
        return contextWindow.filter(chunk => {
            const clusterId = this.getDominantCluster(chunk);
            return this.meetsThreshold(chunk, clusterId, clusterThresholds[clusterId]);
        });
    }
    // Update cluster density metrics
    updateClusterDensities() {
        this.clusterDensities = this.clustering.microClusters.reduce((acc, cluster) => {
            const centroid = this.calculateCentroid(cluster);
            acc[cluster.id] = cluster.map(c => this.cosineSimilarity(c, centroid)).reduce((sum, val) => sum + val, 0) / cluster.length;
            return acc;
        }, {});
    }
    // Calculate dynamic thresholds based on cluster density
    calculateDynamicThresholds() {
        return Object.keys(this.clusterDensities).reduce((acc, clusterId) => {
            // Use 75th percentile of density distribution as threshold
            acc[clusterId] = parseFloat(this.clusterDensities[clusterId].toString()).toFixed(2);
            return acc;
        }, {});
    }
    // Check if chunk meets cluster-specific threshold
    meetsThreshold(chunk, clusterId, threshold) {
        // Calculate average similarity to cluster members
        const cluster, Members = this.clustering.microClusters.find(c => c.id === clusterId);
        const avgSimilarity = clusterMembers.reduce((sum, member) => sum + this.cosineSimilarity(chunk, member), 0) / clusterMembers.length;
        return avgSimilarity >= threshold;
    }
    // Get dominant cluster for a chunk
    getDominantCluster(chunk) {
        return this.clustering.microClusters.reduce((best, cluster) => {
            const similarity = this.cosineSimilarity(chunk, cluster.centroid);
            return similarity > best.similarity ? { cluster, similarity } : best;
        }, { similarity: -Infinity }).cluster.id;
    }
    // Cosine similarity between two context chunks
    cosineSimilarity(a, b) {
        const dotProduct = a.embeddings.reduce((sum, v, i) => sum + v * b.embeddings[i], 0);
        const normA = Math.sqrt(a.embeddings.reduce((sum, v) => sum + v * v, 0));
        const normB = Math.sqrt(b.embeddings.reduce((sum, v) => sum + v * v, 0));
        return dotProduct / (normA * normB);
    }
    // Calculate centroid of a cluster
    calculateCentroid(cluster) {
        const centroidEmbeddings = cluster.reduce((sum, chunk) => {
            chunk.embeddings.forEach((val, i) => {
                sum[i] = (sum[i] || 0) + val;
            });
            return sum;
        }, []);
        return centroidEmbeddings.map(val => val / cluster.length);
    }
}
