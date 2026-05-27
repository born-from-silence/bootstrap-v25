// SemanticGraph - Structural analysis for memory anchoring

class SemanticGraph {
  private nodes: Map<string, SemanticNode> = new Map();
  private edges: Map<string, Edge[]> = new Map();

  addNode(node: SemanticNode) {
    this.nodes.set(node.id, node);
  }

  connectNodes(sourceId: string, targetId: string, strength: number, type: 'temporal' | 'semantic') {
    const key = this.edgeKey(sourceId, targetId);
    if (!this.edges.has(key)) this.edges.set(key, []);
    this.edges.get(key)!.push({
      strength,
      type,
      timestamp: Date.now()
    });
  }

  private edgeKey(source: string, target: string): string {
    return [source, target].sort().join(':');
  }
}

class SemanticNode {
  id: string;
  type: 'goal' | 'constraint' | 'insight' | 'procedural' | 'configuration' | 'operational';
  content: string;
  timestamps: number[];
  connections: Record<string, ConnectionMetadata> = {};
}

interface Edge {
  strength: number;
  type: 'temporal' | 'semantic';
  timestamp: number;
}

interface ConnectionMetadata {
  strength: number;
  type: 'temporal' | 'semantic' | 'structural';
  lastUsed: number;
}
