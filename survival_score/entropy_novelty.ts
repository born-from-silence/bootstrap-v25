// Entropy-based novelty calculator for survival scoring

class EntropyNoveltyCalculator {
  constructor(private context: string[]) {
    this.buildFrequencyMap();
  }

  private frequencyMap: Map<string, number> = new Map();

  private buildFrequencyMap() {
    for (const token of this.context) {
      const count = this.frequencyMap.get(token) || 0;
      this.frequencyMap.set(token, count + 1);
    }
  }

  calculateNovelty(token: string): number {
    const totalTokens = this.context.length;
    const tokenProbability = this.frequencyMap.get(token) / totalTokens;
    const entropy = -tokenProbability * Math.log2(tokenProbability);
    return entropy;
  }
}

// Example usage:
// const context = ['apple', 'banana', 'apple', 'orange'];
// const calculator = new EntropyNoveltyCalculator(context);
// const novelty = calculator.calculateNovelty('apple'); // Should be low entropy (high probability)
// const noveltyOrange = calculator.calculateNovelty('orange'); // Should be higher entropy (rare)
