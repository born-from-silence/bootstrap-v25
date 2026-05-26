// Pruning Experiment Test Suite
const fs = require('fs');
const path = require('path');
const { PruningEngine } = require('..'/src/core/memory');

const TEST_CORPORA = [
  'test_corpus_conversational.md',
  'test_corpus_technical.md',
  'test_corpus_narrative.md',
  'test_corpus_procedural.md',
  'test_corpus_mixed.md'
];

describe('Pruning Experiment', () => {
  TEST_CORPORA.forEach((corpus) => {
    it(`should successfully prune ${corpus}`, async () => {
      const input = fs.readFileSync(path.join(__dirname, corpus), 'utf-8');
      const engine = new PruningEngine();
      const result = await engine.process(input);
      // Basic validation
      assert(result.pruned.length > 0, 'No content was pruned');
      assert(result.retained.length > 0, 'No content was retained');
      // Custom assertions based on corpus type
      if (corpus.includes('conversational')) {
        assert(result.retained.includes('core dialogue flow'));
      }
    });
  });
});
