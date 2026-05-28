// Hybrid Cold Start Recovery Module
const fs = require('fs');
const { HybridScorer } = require('../hybrid_memory/hybrid_scoring');
const { EbbinghausDecay } = require('../decay_model/decay');

const ColdStartRecovery = {
 storeContextSnapshot: (context, path = './context_snapshot.json') => {
 const snapshot = {
 timestamp: Date.now(),
 tokens: context.tokens.map(token => ({
 id: token.id,
 ...HybridScorer.scoreToken(token, context, 0.6, 0.4)
 })),
 };

 fs.writeFileSync(path, JSON.stringify(snapshot, null, 2));
 return path;
 },

 loadContextSnapshot: (path = './context_snapshot.json') => {
 if (!fs.existsSync(path)) return null;

 const data = JSON.parse(fs.readFileSync(path, 'utf-8'));
 const now = Date.now();

 // Re-score tokens with current time to update decay
 return {
 timestamp: now,
 tokens: data.tokens.map(entry => ({
 ...entry,
 decayScore: EbbinghausDecay.calculateScore(entry.timestamp, now, 3600)
 })),
 };
 }
};

module.exports = { ColdStartRecovery };
