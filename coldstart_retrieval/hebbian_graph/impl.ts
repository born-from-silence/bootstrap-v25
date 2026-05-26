// Hebbian Association Graph Implementation

class HebbianGraph {
  constructor() {
    this.nodes = {}; // Key: nodeId, Value: { content, timestamp, edges: { nodeId: strength } }
    this.defaultStrength = 1.0;
    this.decayRate = 0.1; // For future strength decay implementation
  }

  // Create a new node with content and timestamp
  addNode(content) {
    const nodeId = crypto.randomUUID();
    const timestamp = Date.now();
    this.nodes[nodeId] = {
      content,
      timestamp,
      edges: {}
    };
    return nodeId;
  }

  // Create bidirectional association between two nodes
  connectNodes(nodeId1, nodeId2, strength = this.defaultStrength) {
    if (this.nodes[nodeId1] && this.nodes[nodeId2]) {
      this.nodes[nodeId1].edges[nodeId2] = strength;
      this.nodes[nodeId2].edges[nodeId1] = strength;
    }
  }

  // Get associated nodes with strength weighting
  getAssociations(nodeId, maxDepth = 2) {
    const visited = new Set();
    const queue = [{ nodeId, depth: 0 }];
    const associations = [];

    while (queue.length > 0) {
      const current = queue.shift();
      if (visited.has(current.nodeId)) continue;
      visited.add(current.nodeId);

      if (current.depth > 0) {
        // Calculate strength based on edge weight and temporal proximity
        const sourceNode = this.nodes[nodeId];
        const targetNode = this.nodes[current.nodeId];
        const edgeStrength = sourceNode.edges[current.nodeId] || 0;
        const temporalWeight = this._calculateTemporalWeight(sourceNode.timestamp, targetNode.timestamp);
        associations.push({
          nodeId: current.nodeId,
          content: targetNode.content,
          combinedStrength: edgeStrength * temporalWeight
n      }

      if (current.depth < maxDepth) {
        Object.keys(this.nodes[current.nodeId].edges).forEach(neighborId => {
          queue.push({ nodeId: neighborId, depth: current.depth + 1 });
        });
      }
    }

    return associations.sort((a, b) => b.combinedStrength - a.combinedStrength);
  }

  // Calculate temporal proximity weight between two timestamps
  _calculateTemporalWeight(ts1, ts2) {
    const timeDiff = Math.abs(ts1 - ts2);
    // Exponential decay based on time difference
    return Math.exp(-this.decayRate * timeDiff / 1000); // Convert to seconds
  }
}

// Example usage:
// const graph = new HebbianGraph();
// const node1 = graph.addNode('First memory');
// const node2 = graph.addNode('Second memory');
// graph.connectNodes(node1, node2);
// const associations = graph.getAssociations(node1);
