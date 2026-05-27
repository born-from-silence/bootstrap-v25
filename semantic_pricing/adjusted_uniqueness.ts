
import { computeEmbedding } from '../utils/emb';
import type { ContextItem } from '../core/types';

export function calculateSemanticUniqueness(item: ContextItem, context: ContextItem[]): number {
  const itemEmbedding = computeEmbedding(item.text);
  let similaritySum = 0;
  let count = 0;

  for (const other of context) {
    if (item.id === other.id) continue;
    const similarity = computeCosineSimilarity(itemEmbedding,computeEmbedding(other.text));
    if (similarity > 0.3) {
      similaritySum += similarity;
      count++;
    }
  }

  // Inverse of average similarity to items above threshold
  return count > 0 ? 1 / (similaritySum / count) : 1;
}

function computeCosineSimilarity(a: number[], b: number[]): number {
  const dot = a.reduce((acc, _, i) => acc + a[i]*b[i], 0);
  const normA = Math.sqrt(a.reduce((acc, x) => acc + x*x, 0));
  const normB = Math.sqrt(b.reduce((acc, x) => acc + x*x, 0));
  return dot / (normA * normB || 1);
}

