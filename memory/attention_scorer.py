import numpy as np
from sentence_transformers import SentenceTransformer, util

class AttentionScorer:
    def __init__(self):
        self.model = SentenceTransformer('all-MiniLM-L6-v2')
        self.attention_weights = []

    def score(self, text):
        # Extract transformer attention weights (simulated for now)
        # In real implementation, hook into model's attention layers
        tokens = text.split()
        n = len(tokens)
        
        # Simulate attention weights based on semantic centrality
        embeddings = self.model.encode(tokens, convert_to_tensor=True)
        cosine_scores = util.cos_sim(embeddings, embeddings)
        
        # Calculate centrality as average similarity to other tokens
        centrality = cosine_scores.mean(dim=0).cpu().numpy()
        
        # Simulate temporal decay component
        temporal_decay = np.linspace(1.0, 0.5, n)
        
        # Combine scores (30% centrality, 70% temporal)
        combined_scores = (0.3 * centrality) + (0.7 * temporal_decay)
        
        return list(zip(tokens, combined_scores))

    def update(self, text):
        # Update with new text's attention patterns
        return self.score(text)
