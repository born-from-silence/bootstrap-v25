
const { describe, it, expect } = require('jest');
const MemorySnapshot = require('./snapshot');

describe('MemorySnapshot', () => {
  it('should generate semantic summary', () => {
    const context = "This is a test context with important entities like Alice and Bob working on memory systems.";
    const snapshot = new MemorySnapshot(context);
    const summary = snapshot.generateSummary();
    expect(summary).toContain('SUMMARY: This is a test');
    expect(summary).toMatch(/...$/);
  });

  it('should extract key entities', () => {
    const context = 'Alice worked with Bob on the memory system while Carlos was absent.';
    const snapshot = new MemorySnapshot(context);
    const entities = snapshot.extractEntities();
    expect(entities).toEqual([
      {name: 'Alice', type: 'Person'},
      {name: 'Bob', type: 'Person'}
    ]);
  });
});

