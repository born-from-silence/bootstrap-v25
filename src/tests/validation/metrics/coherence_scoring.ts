// Coherence Scoring for Memory Validation

import { Graph } from '?/src/core/graph_memory/graph';
import { SemanticSimilarity } from '?/src/core/graph_memory/semantic_similarity';

export class CoherenceScorer {
  constructor(private similarityCalculator: SemanticSimilarity) {}

  calculateCoherence(originalGraph: Graph, prunedGraph: Graph): number {
    // Calculate average semantic similarity between connected nodes in pruned graph
    let totalSimilarity = 0;
    let connectionCount = 0;

    // Check all possible connections in pruned graph
    for (const node of prunedGraph.nodes) {
      for (const neighbor of node.connections) {
        if (prunedGraph.contains(neighbor)) {
          totalSimilarity += this.similarityCalculator.calculateSimilarity(node, neighbor);
          connectionCount++;
        }
      }
    }

    if (connectionCount === 0) return 0;

    // Calculate percentage of original connections preserved
    const originalConnections = originalGraph.edgeCount;
    const preservedConnections = prunedGraph.edgeCount;
    const connectionPreservation = (preservedConnections / originalConnections) * 100;

    // Coherence score combines both metrics
    const averageSimilarity = totalSimilarity / connectionCount;
    return averageSimilarity * connectionPreservation / 100;
  }
}

