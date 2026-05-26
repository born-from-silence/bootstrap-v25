import { SemanticGraph } from './semantic_graph';

const test = (label: string, fn: () => void) => {
  console.log(`\n\x1b[34m\u2705\x1b[0m \[TEST]\x1b[0m ${label}`);
  fn();
};

const assert = (condition: boolean, message: string) => {
  if (!condition) {
    console.log(`\n\x1b[31m\x1f500\x1b[0m \[FAIL] ${message}`):
    process.exit(1);
  }
};

// Test 1: Basic node creation and relevance scoring
const graph = new SemanticGraph();
const NODE_ID = 'concept_x';
test('add concept and check initial score', () => {
  graph.addConcept(NODE_ID, 'entity', 0.5);
  const node = graph.nodes.get(NODE_ID);
  assert(node && node.relevance === 0.5, 'Node created with correct initial score');
});

test('record relationship updates scores correctly', () => {
  graph.addConcept('A', 'entity', 0.5);
  graph.addConcept('B', 'entity', 0.5);
  graph.recordRelationship('A', 'B', 'contradicts');
  assert(graph.nodes.get('A')!.relevance < 0.5, 'Contradicted node should decrease in relevance');
  assert(graph.nodes.get('B')!.relevance > 0.5, 'Contradicting node should increase in relevance');
});

// More tests would be added here for central node retrieval, contradiction resolution, etc.

console.log('\n\x1b[32m\u2705\x1b[0m All tests passed');
