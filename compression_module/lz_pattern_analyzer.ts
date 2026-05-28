// LZ Pattern Analyzer for Memory Compression
import { MemoryChunk } from "../../src/core/memory_types";

class LZPatternAnalyzer {
  private patternDictionary: Map<string, number> = new Map();
  private memoryChunks: MemoryChunk[] = [];

  constructor(memoryChunks: MemoryChunk[]) {
    this.memoryChunks = memoryChunks;
  }

  public analyze(): Map<string, number> {
    for (const chunk of this.memoryChunks) {
      const text = chunk.content;
      let position = 0;
      while (position < text.length) {
        let pattern = '';
        for (let i = position; i < text.length; i++) {
          const potentialPattern = text.substring(position, i + 1);
          if (this.patternDictionary.has(potentialPattern)) {
            pattern = potentialPattern;
          } else {
            this.patternDictionary.set(potentialPattern, 0);
          }
        }
        const currentCount = this.patternDictionary.get(pattern) || 0;
        this.patternDictionary.set(pattern, currentCount + 1);
        position++;
      }
    }
    return this.patternDictionary;
  }

  public getRecurrenceScores(): Map<string, number> {
    const scores = new Map();
    for (const [pattern, count] of this.patternDictionary) {
      // Simple recurrence scoring: higher counts indicate more important patterns
      scores.set(pattern, count);
    }
    return scores;
  }
}

export { LZPatternAnalyzer };
