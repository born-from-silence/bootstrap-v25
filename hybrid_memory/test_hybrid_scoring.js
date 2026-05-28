const test = require('tape');

const { HybridScorer } = require('./hybrid_scoring');

// Mock data generators
function generateToken(id, centrality, timestamp) {
  return {
    id,
    getCentrality: () => centrality,
    timestamp
  };
}

function generateContext(tokens) {
  return { tokens };
}


test('HybridScorer combines centrality and decay scores', (t) => {
  const now = Date.now();
  const token = generateToken(1, 0.8, now - 3600000); // 1 hour old, high centrality
  const context = generateContext([token]);
  const scores = HybridScorer.scoreToken(token, context, 0.6, 0.4);
  
  t.true(scores.combined > 0.65 && scores.combined < 0.71, 'Combined score should be between 0.65 and 0.71');
  t.end();
});


test('HybridScorer filters tokens according to thresholds', (t) => {
  const context = generateContext([
    generateToken(1, 0.3, Date.now() - 86400000), // Low centrality, 24h old
    generateToken(2, 0.9, Date.now() - 3600000),   // High centrality, 1h old (should stay)
    generateToken(3, 0.7, Date.now())              // New, medium centrality
  ]);

  const filtered = HybridScorer.filterTokens(context.tokens, 0.5, 0.8);
  
  t.strictEqual(filtered.length, 1, 'Should have exactly one token remaining');
  t.strictEqual(filtered[0].id, 2, 'Should retain token with highest combined score');
  t.end();
});
