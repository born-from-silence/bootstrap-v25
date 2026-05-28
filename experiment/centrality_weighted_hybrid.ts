// Centrality-Weighted Hybrid Scorer for Memory Retention
import { LZPatternAnalyzer } from '../../compression_module/lz_pattern_analyzer';
import { GraphManager } from "../../src/core/memory_types";

class CentralityWeightedHybridScorer {
  private patternAnalyzer: LZPatternAnalyzer;
  private graphManager: GraphManager;
  private centralityWeight: number = 0.6; // Increased centrality emphasis
  private patternWeight: number = 0.4; // Reduced pattern emphasis

  constructor(memoryChunks: MemoryChunk[]) {
    this.patternAnalyzer = new LZPatternAnalyzer(memoryChunks);
    this.graphManager = new GraphManager(memoryChunks);
  }

  public calculateScore(chunk: MemoryChunk): number {
    const patternScore = this.patternAnalyzer.getRecurrenceScores().get(chunk.content) || 0;
    const centralityScore = this.graphManager.getCentrality(chunk.id) || 0;
    
    // Weighted combination favoring centrality
    return (this.centralityWeight * centralityScore) + (this.patternWeight * patternScore);
  }
}

export { CentralityWeightedHybridScorer };
