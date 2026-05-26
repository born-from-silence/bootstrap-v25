import numpy as np
class RetentionScorer:
    def __init__(self, semantic_scorer, temporal_tracker, alpha=0.7):
        self.semantic_scorer = semantic_scorer
        self.temporal_tracker = temporal_tracker
        self.alpha = alpha  # Weight for semantic score (0-1)

    def compute_combined_score(self, context_id, query_text):
        # Normalize semantic score to [0,1]
        semantic_score = self.semantic_scorer.similarity_score(query_text).item()
        semantic_score = (semantic_score + 1) / 2  # Cosine sim range [-1,1] -> [0,1]

        # Temporal decay score (already in [0,?])
        temporal_score = self.temporal_tracker.decay_score(context_id)
        temporal_score = np.clip(temporal_score, 0, 1)  # Ensure temporal score is normalized

        # Combine scores
        combined_score = self.alpha * semantic_score + (1 - self.alpha) * temporal_score
        return combined_score
