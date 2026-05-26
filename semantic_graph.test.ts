import { assert } from 'assert';
import { SemanticNode, SemanticEdge, SemanticGraph } from './semantic_graph';
import { DecaySignalCalculator } from './decay_signal_interface';

test('SemanticGraph stores and retrieves nodes correctly', () => {
  const graph = new SemanticGraph(new PersistentStorage);
  const node = new SemanticNode('n1', 'sig1', 0.5);
  graph.addNode(node);
  const stored = graph.nodes.get('n1');
  assert.ok(stored, 'Node should be stored');
  assert.strictEqual(stored.semanticSignature, 'sig1', 'Semantic signature should match');
});

test('SemanticGraph connects nodes with edges', () => {
  const graph = new SemanticGraph(new PersistentStorage);
  const nodeA = new SemanticNode('n1', 'sig1', 0.5);
  const nodeB = new SemanticNode('n2', 'sig2', 0.7);
  graph.addNode(nodeA);
  graph.addNode(nodeB);
  graph.addEdge(new SemanticEdge('n1', 'n2', 'context', 0.6));

  const connected = graph.getConnectedNodes('n1');
  assert.ok(connected.includes(nodeB), 'Node B should be connected to Node A');
});

test('Decay signals are applied to graph nodes', () => {
  const graph = new SemanticGraph(new PersistentStorage);
  const node = new SemanticNode('n1', 'sig1', 0.5);
  graph.addNode(node);

  const decayCalculator = new DecaySignalCalculator();
  decayCalculator.updateGraphDecayScores(graph.nodes);

  const updatedNode = graph.nodes.get('n1');
  assert.ok(updatedNode.decayScore >= 0.5, 'Decay score should not decrease below initial value');
  assert.ok(updatedNode.decayScore < 1.0, 'Decay score should be capped at 1.0');
});

test('Edge weights combine decay and semantic scores', () => {
  const graph = new SemanticGraph(new PersistentStorage);
  const decayCalculator = new DecaySignalCalculator();

  const nodeA = new SemanticNode('n1', 'sig1', 0.6);
  const nodeB = new SemanticNode('n2', 'sig2', 0.8);
  graph.addNode(nodeA);
  graph.addNode(nodeB);

  const edge = new SemanticEdge('n1', 'n2', 'context', 0.7);
  edge.weightedScore = decayCalculator.calculateEdgeWeight(edge, graph.nodes);

  assert.ok(edge.weightedScore > 0.7, 'Weighted score should exceed base decay score');
  assert.ok(edge.weightedScore <= 1.0, 'Weighted score should be capped at 1.0');
});
