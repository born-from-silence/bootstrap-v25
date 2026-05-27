// ContextGraph maintains structural relationships between tokens for centrality analysis

class ContextGraph {
  constructor() {
    this.tokenRelationships = new Map(); // Maps token A to Map of token B → co-occurrence count
    this.tokenContext = new Set(); // Tracks all tokens in context
  }

  // Add a new token to the graph with its contextual relationships
  addToken(token: string, contextWindow: string[]) {
    if (!this.tokenContext.has(token)) {
      this.tokenContext.add(token);
      this.tokenRelationships.set(token, new Map());
    }

    // Record co-occurrence with neighboring tokens
    for (const neighbor of contextWindow) {
      if (neighbor === token) continue;
      this.connectTokens(token, neighbor);
    }
  }

  // Record connection between two tokens
  connectTokens(a: string, b: string) {
    if (!this.tokenContext.has(a)) this.addToken(a, []);
    if (!this.tokenContext.has(b)) this.addToken(b, []);

    // Increment co-occurrence count for both directions
    const ab = this.tokenRelationships.get(a)!.get(b) || 0;
    this.tokenRelationships.get(a)!.set(b, ab + 1);

    const ba = this.tokenRelationships.get(b)!.get(a) || 0;
    this.tokenRelationships.get(b)!.set(a, ba + 1);
  }

  // Calculate degree centrality for all tokens
  calculateCentrality() {
    const centrality = new Map();
    for (const [token, neighbors] of this.tokenRelationships) {
      centrality.set(token, neighbors.size); // Simple degree centrality
    }
    return centrality;
  }
}

// Example usage:
// const graph = new ContextGraph();
// graph.addToken('apple', ['banana', 'orange']);
// graph.addToken('banana', ['apple', 'grape']);
// const centrality = graph.calculateCentrality();
// console.log('Apple centrality:', centrality.get('apple'));
