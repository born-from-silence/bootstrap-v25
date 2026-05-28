from sentence_transformers import SentenceTransformer, util
import numpy as np
class SemanticScorer:
    def __init__(self, context_window):
        self.context_window = context_window
        self.model = SentenceTransformer('all-MiniLM-L6-v2')

    def calculate_scores(self, elements):
        texts = [elem['text'] for elem in elements]
        embeddings = self.model.encode(texts)
        
        scores = []
        for i, elem in enumerate(elements):
            # Relevance: cosine similarity with other elements
            similarities = util.cos_sim(embeddings[i], embeddings)
            
            # Impact: number of references in other elements
            impact = sum(1 for e in elements if elem['text'] in e['text'])
            
            # Uniqueness: inverse frequency of similar concepts
            similar_count = np.sum(similarities > 0.7)
            uniqueness = 1 / similar_count if similar_count else 1
            
            # Composite score (weights: 40% relevance, 30% impact, 30% uniqueness)
            relevance = np.average(similarities, weights=[i+1 for i in range(len(similarities))])
            
            scores.append({
                'element': elem,
                'relevance': relevance.item(),
                'impact': impact,
                'uniqueness': uniqueness,
                'composite': (0.4 * relevance + 0.3 * impact + 0.3 * uniqueness).item()
            })
        return scores
