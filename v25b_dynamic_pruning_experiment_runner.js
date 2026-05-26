// Dynamic Pruning Experiment Runner

const { measureCoherence } = require('./berthscore_coherence_meter');
const { calculateAttentionScore } = require('./v25b_attention_scoring_module');
const { buildConceptGraph, calculateCentrality } = require('./graph_centrality_analyzer');
const { updateFrequency, getFrequency } = require('./frequency_tracker');

function simulatePruning(contextItems, strategy = 'attention') {
  const prunedContext = [];
  const attentionScores = {};
  const conceptGraph = buildConceptGraph(contextItems);
  const centralityScores = calculateCentrality(conceptGraph);

  for (const item of contextItems) {
    // Calculate attention score components
    const semanticScore = calculateAttentionScore(item);
    const freqScore = getFrequency(item.text);
    const centralityScore = centralityScores[item.text] || 0;
    const attentionScore = (0.5 * semanticScore + 0.3 * freqScore + 0.2 * centralityScore);
    attentionScores[item.id] = attentionScore;

    // Pruning decision based on strategy
    if (strategy === 'attention') {
      if (attentionScore > 0.7) {
        prunedContext.push(item);
      }
    } else if (strategy === 'lru') {
      // Simple LRU implementation
      if (prunedContext.length < contextItems.length * 0.6) {
        prunedContext.push(item);
      }
    }
  }

  return { prunedContext, attentionScores };
}

function runExperiment(contextData, strategies = ['attention', 'lru']) {
  const results = {};

  for (const strategy of strategies) {
    const { prunedContext, attentionScores } = simulatePruning(contextData, strategy);
    const coherence = measureCoherence(contextData, prunedContext);

    results[strategy] = {
      strategy,
      coherence,
      tokenRetention: prunedContext.length / contextData.length,
      attentionScores
    };
  }

  return results;
}

module.exports = { simulatePruning, runExperiment };

