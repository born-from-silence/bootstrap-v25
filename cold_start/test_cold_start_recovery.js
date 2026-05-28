// Cold Start Recovery Test
const { ColdStartRecovery } = require('./hybrid_cold_start');
const { HybridScorer } = require('../hybrid_memory/hybrid_scoring');
const assert = require('assert');

// Mock data generator
function generateTestContext() {
 return {
 timestamp: Date.now(),
 tokens: Array(10).fill().map((_, i) => ({
 id: i,
 getCentrality: () => Math.random(),
 timestamp: Date.now() - (Math.random() * 86400000) // Random time in last day
 })),
 };
}

test('Cold Start Recovery', (t) => {
 const context = generateTestContext();
 const snapshotPath = './test_snapshot.json';

 // Store snapshot
 ColdStartRecovery.storeContextSnapshot(context, snapshotPath);

 // Simulate restart
 const recoveredContext = ColdStartRecovery.loadContextSnapshot(snapshotPath);

 // Validate recovered context
 assert.strictEqual(recoveredContext.tokens.length, context.tokens.length, 'Token count should match');

 // Check score recalibration
 const now = Date.now();
 recoveredContext.tokens.forEach((recoveredToken, index) => {
 const originalToken = context.tokens[index];
 const expectedDecay = HybridScorer.scoreToken(originalToken, recoveredContext, 0.6, 0.4).decay;

 assert.ok(Math.abs(recoveredToken.decayScore - expectedDecay) < 0.01,
 `Decay score should match recalculated value (diff < 0.01)`);
 });

 t.pass('Cold start recovery validated with score recalibration');
});

// Run test
require('tape')('cold-start-recovery', (t) => {
 t.test('recovery-validation', test);
});
