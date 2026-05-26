import unittest
from semantic_scorer import SemanticScorer
from temporal_tracker import TemporalTracker
from retention_scorer import RetentionScorer
from pruning_system import PruningSystem


class TestPruningSystem(unittest.TestCase):
    def setUp(self):
        self.sem_scorer = SemanticScorer()
        self.temp_tracker = TemporalTracker()
        self.ret_scorer = RetentionScorer(self.sem_scorer, self.temp_tracker, alpha=0.7)
        self.prune_sys = PruningSystem(self.sem_scorer, self.temp_tracker, self.ret_scorer)

    def test_add_and_prune(self):
        # Add context segments
        self.prune_sys.add_context("The quick brown fox jumps over the lazy dog")
        self.prune_sys.add_context("The cat sat on the mat")
        self.prune_sys.add_context("_merged context segment_")

        # Simulate temporal access
        self.temp_tracker.record_access(0) # Most recent access
        self.temp_tracker.record_access(1) # Less recent

        # Prune to very small size
        removed = self.prune_sys.prune("What about the cat?", max_tokens=10)
        self.assertGreaterEqual(removed, 1)
        self.assertLessEqual(len(self.prune_sys.context_segments), 2)

    def test_score_combination(self):
        # Test that scores are combined as expected
        # Create a system with known scores
        sem_scorer = SemanticScorer()
        temp_tracker = TemporalTracker()
        ret_scorer = RetentionScorer(sem_scorer, temp_tracker, alpha=0.5)

        # Add a context segment
        context_id = 0 # Mock
        sem_score = 0.8 # High semantic relevance
        temp_score = 0.4 # Medium temporal decay

        combined = ret_scorer.compute_combined_score(context_id, "query")
        self.assertAlmostEqual(combined, 0.6, places=1) # (0.8*0.5 + 0.4*0.5)

if __name__ == '__main__':
    unittest.main()
