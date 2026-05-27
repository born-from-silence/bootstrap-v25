// Dynamic Retention Scoring System
// Combines content type, relevance, usage patterns, and decay modeling

import * as fs from 'node:fs/promises';

type ContentClassification = 'technical' | 'social' | 'procedural' | 'generic';

type MemoryItem = {
  id: string;
  content: string;
  classification: ContentClassification;
  relevanceScore: number; // 0-1
  timestamp: number;
  usageCount: number;
};

function calculateRetentionScore(item: MemoryItem, currentTime: number): number {
  // Hybrid scoring: combines time decay with content value
  const timeDelta = currentTime - item.timestamp;
  const baseDecay = Math.exp(-timeDelta / (1000 * 60 * 60 * 2)); // 2-hour half-life baseline

  // Content type weighting (based on v24 findings)
  const typeWeight: Record<ContentClassification, number> = {
    technical: 1.5,
    procedural: 1.2,
    social: 0.8,
    generic: 1.0
  };

  // Usage reinforcement: more frequent use increases retention value
  const usageFactor = Math.min(1.5, 1 + item.usageCount * 0.1);

  // Combine factors
  return baseDecay * typeWeight[item.classification] * item.relevanceScore * usageFactor;
}

// Example: Prioritize which items to keep during pruning
function selectItemsToRetain(items: MemoryItem[], maxTokens: number): string[] {
  // Sort by score descending, return top N ids
  const now = Date.now();
  const scoredItems = items.map(item => ({
    ...item,
    score: calculateRetentionScore(item, now)
  }));

  // Sort by score descending, then by timestamp descending
  scoredItems.sort((a, b) => 
    b.score - a.score || b.timestamp - a.timestamp
  );

  // Select top N that fit within token limit
  // (This would require token counting implementation in real use)
  return scoredItems.slice(0, maxTokens).map(item => item.id);
}

// For benchmarking: Measure worst-case loss scenarios
function valueAtRisk(items: MemoryItem[], confidenceLevel: number): number {
  const scores = items.map(item => calculateRetentionScore(item, Date.now()));
  scores.sort((a, b) => a - b); // Ascending
  const index = Math.floor(scores.length * confidenceLevel);
  return scores[index];
}

export { calculateRetentionScore, selectItemsToRetain, valueAtRisk, MemoryItem, ContentClassification };
