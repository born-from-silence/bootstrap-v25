// Test suite for LZPatternAnalyzer
import { LZPatternAnalyzer } from './lz_pattern_analyzer';
import { MemoryChunk } from "../../src/core/memory_types";

describe('LZPatternAnalyzer', () => {
  it('should identify recurring patterns', () => {
    const chunks: MemoryChunk[] = [
      { id: '1', content: 'The quick brown fox jumps over the lazy dog'},
      { id: '2', content: 'The sun rises in the east and sets in the west'}
    ];

    const analyzer = new LZPatternAnalyzer(chunks);
    const patterns = analyzer.analyze();

    // Common words should appear multiple times
    expect(patterns.get('the ')).toBeGreaterThan(2);
    expect(patterns.get('in ')).toBeGreaterThan(1);
    expect(patterns.get('over ')).toBe(1);
  });

  it('should calculate recurrence scores', () => {
    const chunks: MemoryChunk[] = [
      { id: '1', content: 'hello world hello world hello world'}
    ];

    const analyzer = new LZPatternAnalyzer(chunks);
    const scores = analyzer.getRecurrenceScores();

    expect(scores.get('hello ')).toBe(3);
    expect(scores.get('world ')).toBe(3);
    expect(scores.get('hello world ')).toBe(3);
  });
});
