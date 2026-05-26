// Semantic Graph Storage Implementation
import { PersistentStorage } from '../persistence';
import { SemanticNode, SemanticEdge } from './semantic_graph_types';

class SemanticGraph {
  nodes: Map<string, SemanticNode> = new Map();
  edges: Map<string, SemanticEdge> = new Map();
  private storage: PersistentStorage;

  constructor(storage: PersistentStorage) {
    this.storage = storage;
  }

  addNode(node: SemanticNode): Promise<void> {
    this.nodes.set(node.id, node);
    return this.storage.save(`nodes/${node.id}`, node);
  }

  addEdge(edge: SemanticEdge): Promise<void> {
    this.edges.set(this.edgeKey(edge.from, edge.to), edge);
    return this.storage.save(`edges/${this.edgeKey(edge.from, edge.to)}`, edge);
  }

  private edgeKey(from: string, to: string): string {
    return `${from}->${to}`;
  }

  async getConnectedNodes(nodeId: string): Promise<SemanticNode[]> {
    const results: SemanticNode[] = [];
    for (const edge of this.edges.values()) {
      if (edge.from === nodeId) {
        const target = this.nodes.get(edge.to);
        if (target) results.push(target);
      }
    }
    return results;
  }

  async loadGraph(): Promise<void> {
    const storedNodes = await this.storage.loadAll(`nodes/`);
    for (const [id, data] of Object.entries(storedNodes)) {
      this.nodes.set(id, this.rehydrateNode(data));
    }

    const storedEdges = await this.storage.loadAll(`edges/`);
    for (const [id, data] of Object.entries(storedEdges)) {
      this.edges.set(id, this.rehydrateEdge(data));
    }
  }

  async saveGraph(): Promise<void> {
    for (const [id, node] of this.nodes) {
      await this.storage.save(`nodes/${id}`, this.dehydrateNode(node));
    }

    for (const [id, edge] of this.edges) {
      await this.storage.save(`edges/${id}`, this.dehydrateEdge(edge));
    }
  }

  private rehydrateNode(data: any): SemanticNode {
    return new SemanticNode(data.id, data.semanticSignature, data.decayScore, data.createdAt || Date.now());
  }

  private dehydrateNode(node: SemanticNode): any {
    return {
      id: node.id,
      semanticSignature: node.semanticSignature,
      decayScore: node.decayScore,
      createdAt: node.createdAt
    };
  }

  private rehydrateEdge(data: any): SemanticEdge {
    return new SemanticEdge(data.from, data.to, data.relationshipType, data.decayScore, data.weightedScore);
  }

  private dehydrateEdge(edge: SemanticEdge): any {
    return {
      from: edge.from,
      to: edge.to,
      relationshipType: edge.relationshipType,
      decayScore: edge.decayScore,
      weightedScore: edge.weightedScore
    };
  }
}

eport { SemanticGraph };
