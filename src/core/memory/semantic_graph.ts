// Semantic Graph Module for Hybrid Memory System

class SemanticNode {
  constructor(public id: string, public content: string, public timestamp: number) {}
}

enum RelevanceUpdate {
  DECAY_RATE = 0.7,
  BOOST_RATE = 1.1
n}

class SemanticGraph {
  private nodes: Map<string, SemanticNode> = new Map();

  addNode(node: SemanticNode) {
    this.nodes.set(node.id, node);
  }

  updateRelevance(fromId: string, toId: string) {
    const fromNode = this.nodes.get(fromId);
    const toNode = this.nodes.get(toId);
    if (fromNode && toNode) {
      const timeDiff = toNode.timestamp - fromNode.timestamp;
      if (timeDiff > 0) {
        fromNode.relevance *= RelevanceUpdate.DECAY_RATE;
        toNode.relevance *= RelevanceUpdate.BOOST_RATE;
      }
    }
  }
}
