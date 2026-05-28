// Test suite for Ebbinghaus decay model
const assert = require('assert');
const EbbinghausDecay = require('./decay.js');

describe('EbbinghausDecay', () => {
  it('should calculate basic retention score', () => {
    const creationTime = Date.now();
    const currentTime = creationTime + 360000; // 6 minutes later
    const score = EbbinghausDecay.calculateScore(creationTime, currentTime, 3600);
    console.log(`Test score: ${score}`);
    assert.ok(score > 0 && score < 1);
  });

  it('should apply decay to context entries', () => {
    const now = Date.now();
    const entries = [
      { id: 1, timestamp: now - 3600000 }, // 1 hour old
      { id: 2, timestamp: now - 600000 },   // 10 minutes old
      { id: 3, timestamp: now }              // new
    ];
    const decayedEntries = EbbinghausDecay.applyDecay(entries, now);
    console.log('Decayed entries:', decayedEntries);
    assert.equal(decayedEntries.length, 3);
    assert.ok(decayedEntries[0].retentionScore < 0.5);
    assert.ok(decayedEntries[2].retentionScore === 1);
  });
});
