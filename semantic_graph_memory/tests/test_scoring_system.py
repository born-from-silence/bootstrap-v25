
import unittest
from semantic_graph_memory.impl.scoring_system import SemanticGraphMemory
import numpy as np
from datetime import timedelta

class TestScoringSystem(unittest.TestCase):
    def setUp(self):
        self.memory = SemanticGraphMemory(max_tokens=1000)

    def test_basic_addition(self):
        self.memory.add_context("The quick brown fox jumps over the lazy dog")
        self.memory.add_context("The dog barks loudly at the fox")
        self.memory.add_context("Context that should be removed due to low score")
        
        # Force pruning by adding more content
        for _ in range(10):
            self.memory.add_context("Additional context " + str(_))
        
        # The two semantically related contexts should remain
        self.assertLess(len(self.memory.nodes), 5)
        for node in self.memory.nodes[:2]:
            self.assertIn('fox', node.text.lower() or 'dog')

    def test_temporal_decay(self):
        memory = SemanticGraphMemory(max_tokens=100)
        memory.add_context("Older context")
        # Simulate 2 hours passing
        for node in memory.nodes:
            node.timestamp -= 7200  # 2 hours in seconds
        memory.add_context("Newer context")
        memory.add_context("Even newer context")
        
        # Should retain newer contexts
        self.memory._calculate_scores()
        self.assertGreater(memory.nodes[0].recencecy, memory.nodes[1].recencecy)

    def test_semantic_similarity(self):
        memory = SemanticGraphMemory(max_tokens=200)
        memory.add_context("Machine learning is fascinating")
        memory.add_context("Deep learning algorithms are powerful")
        memory.add_context("Completely unrelated content about cats")
        
        # The two ML-related contexts should have higher centrality
        memory._calculate_centrality()
        self.assertGreater(memory.nodes[0].centrality, memory.nodes[2].centrality)
        self.assertGreater(memory.nodes[1].centrality, memory.nodes[2].centrality)

if __name__ == '__main__':
    unittest.main()

