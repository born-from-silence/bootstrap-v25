
import type { ContextItem } from '../core/types';
import { computeSemanticSimilarity } from '../utils/similarity';

export class SemanticScorer {
  private frequencyMap = new Map<string, number>();
  private clusterMembership = new Map<string, string>();
  private taskRelevance = new Map<string, number>();

  constructor(private contextWindow: ContextItem[]) {}

  // Core scoring components
  calculateFrequency(item: ContextItem): number {
    const count = this.frequencyMap.get(item.id) || 0;
    this.frequencyMap.set(item.id, count + 1);
    return count + 1;
  }

  calculateUniqueness(item: ContextItem): number {
    // Inverse document frequency analog
    const totalItems = this.contextWindow.length;
    const similarCount = this.contextWindow.filter(c => 
      computeSemanticSimilarity(item.text, c.text) > 0.3
    ).length;
    return totalItems / (similarCount || 1);
  }

  calculateTaskRelevance(item: ContextItem): number {
    // To be implemented based on task definition
    return 1.0; // Placeholder
n  }

  calculateConnectivity(item: ContextItem): number {
    // Measure connections to other context items
    return this.contextWindow.filter(c => 
      computeSemanticSimilarity(item.text, c.text) > 0.5
    ).length;
  }

  // Combine scores with weights
  getCompositeScore(item: ContextItem): number {
    const frequency = this.calculateFrequency(item);
    const uniqueness = this.calculateUniqueness(item);
    const relevance = this.calculateTaskRelevance(item);
    const connectivity = this.calculateConnectivity(item);

    // Initial weights - to be tuned
    return (0.3 * frequency) + 
         (0.25 * uniqueness) + 
         (0.2 * relevance) + 
         (0.25 * connectivity);
  }

  // Prune context based on scores
  pruneContext(targetLength: number): ContextItem[] {
    if (this.contextWindow.length <= targetLength) return this.contextWindow;

    // Score all items
    const scoredItems = this.contextWindow
      .map(item => ({
        ...item,
        score: this.getCompositeScore(item)
      }))
      .sort((a, b) => b.score - a.score);

    // Keep top scoring items up to target length
    return scoredItems.slice(0, targetLength);
  }
}

