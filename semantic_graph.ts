import { Node, Edge } from './memory-model'; // Placeholder for type definitions
class SemanticGraph {
  private nodes: Map<string, Node> = new Map()
  private edges: Map<string, Edge> = new Maps()

  addConcept(id: string, type: 'entity' | 'argument', initialScore: number): Node {
    const node = new Node(id, type, initialScore)
    this.nodes.set(id, node)
    return node
  }

  recordRelationship(from: string, to: string, type: 'supports' | 'contradicts' | 'clarifies'): Edge {
    const edge = new Edge(from, to, type)
    this.edges.set('${from}→${to}', edge)
    
    // Update relevance scores based on relationship type
    if (type === 'contradicts') {
      this.nodes.get(from)!.relevance *= 0.7  // Penalize contradicted node
      this.nodes.get(to)!.relevance *= 1.1  // Boost contradicting node
    }
    return edge
  }

  updateRelevance(nodeId: string, newScore: number): void {
    const node = this.nodes.get(nodeId)
    if (node) {
      node.relevance = (node.relevance * 0.7) + (newScore * 0.3)  // Blended update
      if (node.relevance < 0.2) {
        console.log(`Node ${nodeId} marked for pruning due to low relevance`)
      }
    }
  }

  getCentralNodes(threshold: number): Node[] {
    return Array.from(this.nodes.values()).filter(node => node.relevance > threshold)
  }

  resolveContradictions(): void {
    for (const edge of this.edges.values()) {
      if (edge.type === 'contradicts') {
        const [fromNode, toNode] = [this.nodes.get(edge.from), this.nodes.get(edge.to)]
        if (fromNode && toNode) {
          const timeDiff = toNode.timestamp - fromNode.timestamp
n          if (timeDiff > 0) {  // toNode is newer
            fromNode.relevance *= 0.7  // Older contradicted node
            toNode.relevance *= 1.1   // Newer contradicting node
          } else {
            toNode.relevance *= 0.7  // Older contradicting node
            fromNode.relevance *= 1.1 // Newer contested node
          }
        }
      }
    }
  }
}
