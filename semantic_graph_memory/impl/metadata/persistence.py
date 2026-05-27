
import numpy as np
import graph_tool.all as gt
import os
import pickle
from semantic_graph_memory.impl.scoring_system import SemanticGraphNode

class MetadataPersister:
 def __init__(self, storage_path='./metadata'):
 self.storage_path = storage_path
 self.ensure_directories()

 def ensure_directories(self):
 os.makedirs(self.storage_path, exist_ok=True)
 os.makedirs(f'{self.storage_path}/embeddings', exist_ok=True)
 os.makedirs(f'{self.storage_path}/graphs', exist_ok=True)

 def save_graph(self, graph, memory, timestamp):
 # Save graph structure with metadata
 graph_dir = f'{self.storage_path}/graphs/{timestamp}'
 os.makedirs(graph_dir, exist_ok=True)
 
 # Save graph as GraphML for structure
 graph.write(f'{graph_dir}/graph.xml', format='graphml')
 
 # Save node metadata (embeddings, timestamps, and text)
 metadata = {
 'node_embeddings': [],
 'node_timestamps': [],
 'node_texts': [],
 'vertex_map': []
 }
 
 # Map vertices to node indices
 for vertex in graph.vertices():
 node_index = graph.vertex_properties['node_index'][vertex]
 metadata['vertex_map'].append(node_index)
 
 # Collect node data from memory's node list
 for node in memory.nodes:
 metadata['node_embeddings'].append(node.embedding.tolist())
 metadata['node_timestamps'].append(node.timestamp)
 metadata['node_texts'].append(node.text)
 
 with open(f'{graph_dir}/metadata.pkl', 'wb') as f:
 pickle.dump(metadata, f)

 def load_graph(self, timestamp, memory):
 # Load graph structure and metadata
 graph_dir = f'{self.storage_path}/graphs/{timestamp}'
 
 # Load metadata first
 with open(f'{graph_dir}/metadata.pkl', 'rb') as f:
 metadata = pickle.load(f)
 
 # Load graph structure
 graph = gt.load_graph(f'{graph_dir}/graph.xml')
 
 # Reconstruct node objects
 nodes = []
 for i in range(len(metadata['node_embeddings'])):
 node = SemanticGraphNode(
 metadata['node_texts'][i],
 np.array(metadata['node_embeddings'][i]),
 metadata['node_timestamps'][i])
 nodes.append(node)
 
 # Map vertices to node objects
 graph.vertex_properties['node_index'] = graph.new_vertex_property('int')
 for vertex, index in zip(graph.vertices(), metadata['vertex_map']):
 graph.vertex_properties['node_index'][vertex] = index
 
 memory.nodes = nodes
 memory.current_tokens = sum(len(node.text.split()) for node in nodes)
 
 return graph, nodes

 def save_embeddings(self, embeddings, timestamp):
 # Save compressed embeddings
 emb_file = f'{self.storage_path}/embeddings/{timestamp}.npy'
 np.save(emb_file, embeddings)

 def load_embeddings(self, timestamp):
 emb_file = f'{self.storage_path}/embeddings/{timestamp}.npy'
 return np.load(emb_file)

 def list_timestamps(self):
 return [d for d in os.listdir(f'{self.storage_path}/graphs') if os.path.isdir(f'{self.storage_path}/graphs/{d}']]

 def get_latest_timestamp():
 timestamps = MetadataPersister().list_timestamps()
 if not timestamps:
 return None
 return max(timestamps)

def get_latest_timestamp():
 timestamps = MetadataPersister().list_timestamps()
 if not timestamps:
 return None
 return max(timestamps)

# Example usage
if __name__ == '__main__':
 persister = MetadataPersister()
 # Example graph save/load with node mapping
 memory = SemanticGraphMemory()
 memory.add_context('This is some example context.')
 memory.add_context('More context that should be retained based on semantic relevance.')
 
 # Save with vertex mapping
 graph = memory.graph
 persister.save_graph(graph, memory, int(time.time()))
 
 # Load test
 loaded_graph, loaded_nodes = persister.load_graph(int(time.time()), memory)
 print(f'Loaded {len(loaded_nodes)} nodes')

