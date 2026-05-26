import numpy as np
from sentence_transformers import SentenceTransformer, util

class SemanticScorer:
    def __init__(self):
        self.model = SentenceTransformer('all-MiniLM-L6-v2')
        self.context_embeddings = []
        self.context_texts = []

    def add_context(self, text):
        embeddings = self.model.encode([text])
        self.context_embeddings.append(embeddings[0])
        self.context_texts.append(text)

    def similarity_score(self, query_text):
        query_emb = self.model.encode([query_text])
        similarities = util.cos_sim(query_emb, self.context_embeddings)
        return similarities[0]

    def most_relevant(self, query_text, top_k=3):
        query_emb = self.model.encode([query_text])
        pairs, scores = util.CosineSimilarityTopK.get_pairs(
            query_emb, self.context_embeddings, top_k=top_k
        )
        return [(self.context_texts[i], score) for i, score in pairs[0]]
