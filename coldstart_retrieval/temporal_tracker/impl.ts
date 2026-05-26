// Temporal Co-occurrence Tracker Implementation

class TemporalTracker {
  constructor() {
    this.memories = [];
    this.decayRate = 0.01; // Default decay rate (seconds^-1)
  }

  // Add new memory with timestamp
  addMemory(content) {
    const timestamp = Date.now();
    this.memories.push({
      id: this._generateId(),
      content,
      timestamp
    });
  }

  // Calculate exponential decay weights for all memories
  calculateWeights() {
    const now = Date.now();
    return this.memories.map(memory => {
      const deltaT = (now - memory.timestamp) / 1000; // Convert to seconds
      return {
        ...memory,
        weight: Math.exp(-this.decayRate * deltaT)
      };
    });
  }

  // Retrieve memories sorted by recency weight
  retrieveByRecency() {
    const weightedMemories = this.calculateWeights();
    return weightedMemories.sort((a, b) => b.weight - a.weight);
  }

  // Private method to generate unique IDs
  _generateId() {
    return crypto.randomUUID();
  }
}

// Experimental parameters to tune
const TEMPORAL_TRACKER = new TemporalTracker();

// Example usage:
// TEMPORAL_TRACKER.addMemory('Sample memory content');
// const recentMemories = TEMPORAL_TRACKER.retrieveByRecency();
