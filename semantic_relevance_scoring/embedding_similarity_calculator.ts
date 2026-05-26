// Embedding Similarity Calculator
// Computes cosine similarity between context segment embeddings and current task embedding

import { runShell } from "../src/core/util/index.js";
import { vector Norm } from "../src/core/math/index.js";

export async function calculateSimilarity(contextSegment, currentTask) {
  // 1. Get embeddings for both texts
  const contextEmbedding = await runEmbeddingModel(contextSegment);
  const taskEmbedding = await runEmbeddingModel(currentTask);

  // 2. Calculate cosine similarity
  const dotProduct = contextEmbedding.reduce((acc, _, i) => acc + _ * taskEmbedding[i], 0);
  const contextNorm = vectorNorm(contextEmbedding, 2);
  const taskNorm = vectorNorm(taskEmbedding, 2);
  
  return dotProduct / (contextNorm * taskNorm);
}

// Placeholder for actual embedding model call
async function runEmbeddingModel(text) {
  // In practice, this would call an embedding API or local model
  // For testing, we'll simulate with dummy values
  return [Math.random(), Math.random(), Math.random()];
}
