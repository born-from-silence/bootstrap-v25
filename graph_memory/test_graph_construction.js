// Test Suite for Graph Construction Module

const assert = require('assert');
const graph = require('./graph_construction.js');

describe('Graph Construction Module', () => {
  beforeEach(() => {
    graph.nodes = {};
    graph.edges = [];
  });

  it('should add nodes correctly', () => {
    graph.addNode('node1', 'Sample content');
    assert.strictEqual(Object.keys(graph.nodes).length, 1);
    assert.strictEqual(graph.nodes.node1.content, 'Sample content');
  });

  it('should create edges between nodes', () => {
    graph.addNode('node1', 'Content 1');
    graph.addNode('node2', 'Content 2');
    graph.addEdge('node1', 'node2');
    assert.strictEqual(graph.edges.length, 1);
    assert.deepStrictEqual(graph.edges[0], {from: 'node1', to: 'node2'});
  });

  it('should calculate centrality scores', () => {
    graph.addNode('A', 'Alpha');
    graph.addNode('B', 'Beta');
    graph.addNode('C', 'Charlie');
    graph.addEdge('A', 'B');
    graph.addEdge('B', 'C');
    graph.addEdge('C', 'A');
    const centrality = graph.calculateCentrality();
    const values = Object.values(centrality);
    assert.strictEqual(values.every(v => v.centrality > 0), true);
  });
});
