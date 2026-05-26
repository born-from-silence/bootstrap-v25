// Hybrid context scoring system combining semantic relevance, recency, and frequency
const { runBash, getActiveContext } = require('../../core/utils');

const scoringWeights = {
  semantic: 0.5,
  recency: 0.3,
  frequency: 0.2
};

async function calculateContextScore(contextItem) {
  // 1. Semantic relevance: Cosine similarity between item embedding and current task embedding
  const taskEmbedding = await getCurrentTaskEmbedding();
  const itemEmbedding = contextItem.embedding || await getTextEmbedding(contextItem.text);
  const semanticScore = calculateCosineSimilarity(taskEmbedding, itemEmbedding);

  // 2. Recency: Exponential decay based on time since last access
  const timeDelta = Date.now() - contextItem.lastAccessed;
  const recencyScore = Math.exp(-timeDelta / (1000 * 60 * 5)); // 5-minute half-life

  // 3. Frequency: Logarithmic scale to avoid overflow
  const frequencyScore = Math.log(1 + contextItem.accessCount);

  // Combine scores using weighted sum
  return {
    semantic: semanticScore,
    recency: recencyScore,
    frequency: frequencyScore,
    combined: (scoringWeights.semantic * semanticScore +
               scoringWeights.recency * recencyScore +
               scoringWeights.frequency * frequencyScore)
  };
}

// Helper functions to be implemented
function calculateCosineSimilarity(a, b) { /* ... */ }
function getTextEmbedding(text) { /* ... */ }
function getCurrentTaskEmbedding() { /* ... */ }

module.exports = { calculateContextScore };
