// Dynamic Context Pruning Prototype

const { tokenize, detokenize } = require('./tokenization');
const { calculateAttentionScore } = require('./attention');

class DynamicPruningSystem {
  constructor() {
    this.context = []; // { tokens, timestamp, attentionScore }
    this.decayRate = 0.02; // Adjust based on testing
    this.maxTokens = 100000;
  }

  addContext(text) {
    const tokens = tokenize(text);
    const currentTimestamp = Date.now();
    const attentionScore = calculateAttentionScore(text);

    tokens.forEach(token => {
      this.context.push({
        token,
        timestamp: currentTimestamp,
        attentionScore: attentionScore / tokens.length
      });
    });

    this.pruneContext();
  }

  pruneContext() {
    if (this.context.length <= this.maxTokens) return;

    // Calculate combined scores (attention + decay)
    const now = Date.now();
    this.context.forEach(c => {
      const ageSeconds = (now - c.timestamp) / 1000;
      c.score = c.attentionScore * Math.exp(-this.decayRate * ageSeconds);
    });

    // Sort and remove lowest scoring tokens
    this.context.sort((a, b) => b.score - a.score);
    this.context = this.context.slice(0, this.maxTokens);
  }

  getContext() {
    return this.context.map(c => c.token).join(' ');
  }
}

module.exports = DynamicPruningSystem;
