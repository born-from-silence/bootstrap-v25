// SurvivalScore: Multi-dimensional scoring system for context retention

class SurvivalScore {
  private noveltyCalculator: EntropyNoveltyCalculator;
  private contextGraph: ContextGraph;
  private phaseRelevance: Map<string, number>;
  private decayFactor = 0.95; // Default decay factor for recency

  constructor(context: string[], phaseRelevance: Map<string, number>) {
    this.noveltyCalculator = new EntropyNoveltyCalculator(context);
    this.contextGraph = new ContextGraph();
    context.forEach(token => this.contextGraph.addToken(token, []));
    this.phaseRelevance = phaseRelevance;
  }

  calculate(token: string): number {
    const novelty = this.noveltyCalculator.calculateNovelty(token);
    const centrality = this.contextGraph.calculateCentrality().get(token) || 0;
    const relevance = this.phaseRelevance.get(token) || 0;
    const recency = this.decayFactor ** (this.contextGraph.tokenContext.size - (Array.from(this.contextGraph.tokenContext).indexOf(token) ?? Infinity));
    
    // Weighted combination (tunable parameters)
    const weightNovelty = 0.4;
    const weightCentrality = 0.3;
    const weightRelevance = 0.2;
    const weightRecency = 0.1;
    
    return (
      weightNovelty * novelty +
      weightCentrality * centrality +
      weightRelevance * relevance +
      weightRecency * recency
    );
  }
}

// Example usage:
// const context = ['apple', 'banana', 'orange'];
// const phaseRelevance = new Map([['fruit', 0.8]]);
// const score = new SurvivalScore(context, phaseRelevance);
// console.log('Apple score:', score.calculate('apple'));
