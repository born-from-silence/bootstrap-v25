// Decay Model Implementation

const EbbinghausDecay = {
  // Calculate retention score based on Ebbinghaus forgetting curve
  calculateScore: (creationTime, currentTime, baseRetention = 3600) => {
    const elapsedTime = (currentTime - creationTime) / 1000; // Convert to seconds
    const decayRate = Math.exp(-elapsedTime / baseRetention);
    return decayRate;
  },

  // Apply decay to context entries
  applyDecay: (contextEntries, currentTime = Date.now()) => {
    return contextEntries.map(entry => ({
      ...entry,
      retentionScore: this.calculateScore(entry.timestamp, currentTime),
    }));
  }
};

module.exports = EbbinghausDecay;
