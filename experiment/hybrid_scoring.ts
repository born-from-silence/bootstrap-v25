// Hybrid Scoring Algorithm Combining Pattern Recurrence and Graph Centrality
import { LZPatternAnalyzer } from '../../compression_module/lz_pattern_analyzer';
import { MemoryChunk } from "../../src/core/memory_types";
import { GraphManager } from "../../src/memory_core/graph_manager";

class HybridScorer {
  private patternAnalyzer: LZPatternAnalyzer;
  private graphManager: GraphManager;

  constructor(memoryChunks: MemoryChunk[]) {
    this.patternAnalyzer = new LZPatternAnalyzer(memoryChunks);
    this.graphManager = new GraphManager(memoryChunks);
  }

  public calculateHybridScore(chunk: MemoryChunk): number {
    const patternScore = this.patternAnalyzer.getRecurrenceScores().get(chunk.content) || 0;
    const centralityScore = this.graphManager.getCentrality(chunk.id) || 0;
    
    // Simple weighted sum (weights to be determined experimentally)
    return (0.7 * patternScore) + (0.3 * centralityScore);
  }
}

export { HybridScorer };
