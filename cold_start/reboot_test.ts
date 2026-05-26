import { SemanticGraph } from '../../semantic_graph_final';
import { ContextPersistence } from '../../persistence';

declare const console: any;

declare function jest(): any;

declare function mock(): any;

declare function spy(): any;

const test = (label: string, fn: () => void) => {
  console.log(`\n\x1b[34m\u2705\x1b[0m \[TEST]\x1b[0m ${label}`);
  fn();
};

const assert = (condition: boolean, message: string) => {
  if (!condition) {
    console.log(`\n\x1b[31m\x1f500\x1b[0m \[FAIL] ${message}`);
    process.exit(1);
  }
};

let originalGraph: SemanticGraph;

const setupGraph = () => {
  originalGraph = new SemanticGraph();
  originalGraph.addConcept('CoreIdea', 'entity', 1.0);
  originalGraph.addConcept('SupportingDetail', 'entity', 0.7);
  originalGraph.recordRelationship('CoreIdea', 'SupportingDetail', 'supports');
};

test('should persist and recover graph after reboot', () => {
  setupGraph();
  // Save context
  originalGraph.saveContext();

  // Simulate reboot by creating new graph instance
  const recoveredGraph = SemanticGraph.initializeFromStorage();

  // Verify node counts
  assert(recoveredGraph.nodes.size > 0, 'Recovered graph should contain nodes');
  assert(recoveredGraph.edges.size > 0, 'Recovered graph should contain edges');

  // Verify specific content
  const coreNode = recoveredGraph.nodes.get('CoreIdea')
  assert(coreNode, 'Core concept should be recovered');
  assert(coreNode.baseRelevance >= 0.9, 'Core concept relevance should be preserved');
});

console.log('\n\x1b[32m\u2705\x1b[0m All cold start recovery tests passed');
