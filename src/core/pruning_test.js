// Pruning Test Framework

const { ContextGraphBuilder } = require('./context_graph_builder');
const { AttentionScoringSystem } = require('./attention_scoring');

function generateSyntheticContext(numConcepts = 50, connectionsPerConcept = 3) {
  const graphBuilder = new ContextGraphBuilder();
  const attentionScorer = new AttentionScoringSystem(graphBuilder);

  // Create concepts
  const concepts = Array.from({ length: numConcepts }, (_, i) => `concept_${i}`);
  concepts.forEach(concept => graphBuilder.addConcept(concept));

  // Create connections with attention scores
  concepts.forEach((concept, i) => {
    const neighbors = concepts.slice(i+1, i+1+connectionsPerConcept);
    neighbors.forEach.neighbor(() => {
      const score = Math.random() * 0.5 + 0.5; // Random score between 0.5-1.0
      attentionScorer.updateScores([{
        sourceConcept: concept,
        targetConcept: neighbor,
        score
      }]);
    });
  });

  return { graphBuilder, attentionScorer };
}

function evaluatePruningStrategy(strategyName, contextSize, retentionThreshold) {
  const { graphBuilder, attentionScorer } = generateSyntheticContext(100);
  const allNodes = Array.from(graphBuilder.graph.keys());
  const scoredNodes = allNodes.map(nodeId => {
    const node = graphBuilder.graph.get(nodeId);
    return {
      id: nodeId,
      score: attentionScorer.calculateCompositeScore(node),
      importance: Math.random() // Simulate ground truth importance
    };
  });

  // Simulate pruning
  const retainedNodes = scoredNodes.sort((a, b) => b.score - a.score)
    .slice(0, Math.floor(contextSize * retentionThreshold));

  // Calculate metrics
  const criticalInformation = scoredNodes.filter(node => node.importance > 0.7);
  const retainedCritical = retainedNodes.filter(node => node.importance > 0.7);
  const retentionAccuracy = retainedCritical.length / criticalInformation.length;

  return {
    strategy: strategyName,
    retentionAccuracy,
    contextUtilization: retainedNodes.length / contextSize,
    scores: scoredNodes
  };
}

// Example usage
console.log('Evaluating Hybrid Pruning Strategy');
const results = evaluatePruningStrategy('hybrid', 8000, 0.7);
console.log(`Retention Accuracy: ${results.retentionAccuracy.toFixed(2)}`);
console.log(`Context Utilization: ${results.contextUtilization.toFixed(2)}`);

// Output scores for analysis
console.log('Sample Node Scores:', results.scores.slice(0, 10));
