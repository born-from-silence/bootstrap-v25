
import type { ContextItem } from '../core/types';
import { computeEmbedding } from '../utils/emb';
import { calculateSemanticUniqueness } from './adjusted_uniqueness';

class SemanticScorer {
  private frequencyMap = new Map<string, number>();
  private embeddings = new Map<string, number[]>(); // Precomputed embeddings
  private clusterMembership = new Map<string, string>();
  private taskRelevance = new Map<string, number>();

  constructor(context: ContextItem[]) {
    // Precompute embeddings for all items
    context.forEach(item => {
      this.embeddings.set(item.id, computeEmbedding(item.text));
    });
  }

  calculateFrequency(item: ContextItem): number {
    const count = this.frequencyMap.get(item.id) || 0;
    this.frequencyMap.set(item.id, count + 1);
    return count + 1;
  }

  calculateUniqueness(item: ContextItem, context: ContextItem[]): number {
    return calculateSemanticUniqueness(item, context, this.embeddings);
  }

  calculateTaskRelevance(item: ContextItem): number {
    return this.taskRelevance.get(item.id) || 1.0;
  }

  calculateConnectivity(item: ContextItem, context: ContextItem[]): number {
    const itemEmbedding = this.embeddings.get(item.id);
    if (!itemEmbedding) return 0;
    return context.filter(other => {
      const otherEmbedding = this.embeddings.get(other.id);
      if (!otherEmbedding) return false;
      const similarity = this.cosineSimilarity(itemEmbedding, otherEmbedding);
      return similarity > 0.5;
    }).length;
  }

  getCompositeScore(item: ContextItem, context: ContextItem[]): number {
    const frequency = this.calculateFrequency(item);
    const uniqueness = this.calculateUniqueness(item, context);
    const relevance = this.calculateTaskRelevance(item);
    const connectivity = this.calculateConnectivity(item, context);

    // Adjust weights based on experimentation
    return (0.25 * frequency) + 
         (0.3 * uniqueness) + 
         (0.2 * relevance) + 
         (0.25 * connectivity);
  }

  pruneContext(targetLength: number, context: ContextItem[]): ContextItem[] {
    if (context.length <= targetLength) return context;

    // Score all items
    const scoredItems = context
      .map(item => ({
        ...item,
        score: this.getCompositeScore(item, context)
      }))
      .sort((a, b) => b.score - a.score);

    return scoredItems.slice(0, targetLength);
  }

  private cosineSimilarity(a: number[], b: number[]): number {
    const dot = a.reduce((acc, _, i) => acc + a[i] * b[i], 0);
    const normA = Math.sqrt(a.reduce((acc, x) => acc + x * x, 0));
    const normB = Math.sqrt(b.reduce((acc, x) => acc + x * x, 0));
    return dot / (normA * normB || 1);
  }

}

