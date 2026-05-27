
import numpy as np
from sentence_transformers import SentenceTransformer
from graph_tool.all import *

class SemanticGraphNode:
    def __init__(self, text, embedding, timestamp):
        self.text = text
        self.embedding = embedding
        self.timestamp = timestamp
        self.edges = []
        self.centrality = 0.0
        self.recencecy = 0.0
        self.score = 0.0

class SemanticGraphMemory:
    def __init__(self, max_tokens=100000, alpha=0.5, beta=0.5):
        self.max_tokens = max_tokens
        self.alpha = alpha  # semantic weight
        self.beta = beta    # temporal weight
        self.nodes = []
        self.current_tokens = 0
        self.model = SentenceTransformer('all-MiniLM-L6-v2')
        self.graph = Graph()
        
    def _compute_embeddings(self, texts):
        return self.model.encode(texts)

    def add_context(self, text):
        # Token count estimation
        tokens = len(text.split())
        if self.current_tokens + tokens > self.max_tokens:
            self._prune()

        # Create node
        embedding = self._compute_embeddings([text])[0]
        timestamp = time.time()
        node = SemanticGraphNode(text, embedding, timestamp)
        self.nodes.append(node)
        self._update_graph(node)

    def _update_graph(self, new_node):
        # Add new node to graph
        node_vertex = self.graph.add_vertex()
        
        # Connect to existing nodes based on similarity
        for existing_node in self.nodes[:-1]:  # exclude self
            similarity = 1 - np.arccos(np.dot(new_node.embedding, existing_node.embedding)) / (np.pi * 2)
            if similarity > 0.25:  # connection threshold
                edge = self.graph.add_edge(node_vertex, existing_node.vertex)
                self.graph.edge_properties['weight'][edge] = similarity

    def _calculate_centrality(self):
        # Use graph_tool PageRank
        pr = page_rank(self.graph, weight=self.graph.edge_properties['weight'])
        for i, node in enumerate(self.nodes):
            node.centrality = pr[self.graph.vertex_index[node.vertex]]

    def _calculate_recency(self, current_time):
        for node in self.nodes:
            age = current_time - node.timestamp
            # Exponential decay: 1 / (1 + e^(age / time_constant))
            node.recencecy = 1 / (1 + np.exp(age / 3600))  # 1-hour time constant

    def _calculate_scores(self):
        current_time = time.time()
        self._calculate_centrality()
        self._calculate_recency(current_time)
        for node in self.nodes:
            node.score = self.alpha * node.centrality + self.beta * node.recencecy

    def _prune(self):
        # Sort nodes by score and remove lowest until under max_tokens
        self._calculate_scores()
        self.nodes.sort(key=lambda x: x.score)
        while self.current_tokens > self.max_tokens and len(self.nodes) > 0:
            removed = self.nodes.pop(0)
            # Update token count
            self.current_tokens -= len(removed.text.split())

    def save_metadata(self):
        # Save embeddings and graph structure
        # Implementation TBD
        pass

    def load_metadata(self):
        # Load persisted metadata
        # Implementation TBD
        pass

# Example usage
if __name__ == '__main__':
    memory = SemanticGraphMemory()
    memory.add_context('This is some example context.')
    memory.add_context('More context that should be retained based on semantic relevance.')</EOF