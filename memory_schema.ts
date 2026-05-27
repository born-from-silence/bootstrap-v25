// Unified Memory Artifact Schema

type TemporalContext = {
  timestamp: number,
  session_id: string,
  position: number, // ordinal in session
  lifetime_tokens: number // tokens since session start
};

type SemanticContext = {
  erank_score: number, // 0-1 range
  attention_weight: number,
  entity_significance: Array<{id: string, confidence: number}>
};

type AssociativeContext = {
  hebbian_strength: number,
  related_artifacts: Array<{reference_id: string, strength: number}>
};

type MemoryArtifact = {
  content: string,
  temporal: TemporalContext,
  semantic: SemanticContext,
  associative: AssociativeContext
};

// Pruning score calculation
function calculatePruningScore(artifact: MemoryArtifact): number {
  return (0.4 * artifact.semantic.erank_score) +
         (0.3 * artifact.associative.hebbian_strength) +
         (0.3 * (1 / (artifact.temporal.lifetime_tokens + 1)));
}
