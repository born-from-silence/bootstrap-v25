const assert = require('assert');
const reconstructionEngine = require('./reconstruction_engine');

// Mock filesystem for testing
const mockFs = {
  './file1.md': '{"working_set_id": "ws_1", "semantic_significance": 0.8, "temporal_decay_rate": 3600}',
  './file2.md': '{"working_set_id": "ws_1", "semantic_significance": 0.6, "temporal_decay_rate": 7200}',
  './file3.md': '{"working_set_id": "ws_2", "semantic_significance": 0.9, "temporal_decay_rate": 1800}'}
};

// Test reconstructContext
test('reconstructContext returns most relevant working set', async () => {
  const context = reconstructionEngine.reconstructContext(mockFs);
  assert.ok(context.length > 0, 'Context should not be empty');
  console.log('Test passed: reconstructContext returned non-empty context');
});
