
// Hybrid Scoring with Exponential Decay Implementation

const { createHybridScorer, applyDecay } = require('./hybrid_scoring_core');

// Configuration
const DECAY_HALF_LIFE_HOURS = 24; // From design document
const SCORE_THRESHOLD = 0.75; // 75th percentile threshold

// Initialize scoring system
let scorer = createHybridScorer({ alpha: 0.6, beta: 0.4 });

// In-session scoring and decay tracking
function processToken(token) {
  const score = scorer.score(token);
  if (score > SCORE_THRESHOLD) {
    // Apply exponential decay
    const decayedScore = applyDecay(score,DECAY_HALF_LIFE_HOURS);
    addToColdStorageCandidates(token, decayedScore);
  }
}

// Cold storage selection
function selectForColdStorage() {
  return coldStorageCandidates.sortByScore().sliceTopN(100);
}

// For testing
module.exports = {
  processToken,
  selectForColdStorage,
  getDecayHalfLife: () => DECAY_HALF_LIFE_HOURS
};

