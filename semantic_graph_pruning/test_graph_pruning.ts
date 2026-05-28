// Test suite for semantic graph pruning prototype

describe('Semantic Graph Pruner', () => {
  it('should construct a graph from sample session data', async () => {
    // Arrange
    await runShell('echo "User: What is AI?\nAgent: Artificial intelligence is a field of computer science.\nUser: What is machine learning?\nAgent: Machine learning is a subset of AI." > ~/data/session.log');

    // Act
    const graph = await constructSessionGraph();

    // Assert
    expect(Object.keys(graph.nodes).length).toBeGreaterThan(0);
    expect(graph.edges.length).toBeGreaterThan(0);
  });

  it('should prune low-value nodes based on activity scores', () => {
    // Arrange
    const graph = {
      nodes: {
        'AI': { id: 'AI', vector: { artificial: 1, intelligence: 1 }, weightedValue: 0.8 },
        'ML': { id: 'ML', vector: { machine: 1, learning: 1 }, weightedValue: 0.4 }
      },
      edges: []
    };
    const pruner = new SemanticPruner(graph, { AI: 0.8, ML: 0.4 });

    // Act
    const prunedGraph = pruner.prune();

    // Assert
    expect(prunedGraph.nodes).toHaveProperty('AI');
    expect(prunedGraph.nodes).not.toHaveProperty('ML');
  });

  it('should merge similar nodes using cosine similarity', () => {
    // Arrange
    const graph = {
      nodes: {
        'AI1': { id: 'AI1', vector: { artificial: 1, intelligence: 1 } },
        'AI2': { id: 'AI2', vector: { artificial: 1, intelligence: 1, systems: 1 } }
      },
      edges: []
    };
    const pruner = new SemanticPruner(graph, {});

    // Act
    const prunedGraph = pruner.prune();

    // Assert
    expect(Object.keys(prunedGraph.nodes).length).toBe(1);
  });
});
