// Attention-Based Scoring Module (CommonJS) - Optimized

function AttentionScoringSystem(graphBuilder) {
 this.graphBuilder = graphBuilder;
 this.decayFactor = 0.95; // Daily decay factor for attention scores
}

AttentionScoringSystem.prototype.updateScores = function(attentionEvents) {
 attentionEvents.forEach(event => {
 const { sourceConcept, targetConcept, score } = event;
 const sourceNode = this.graphBuilder.graph.get(sourceConcept);
 const targetNode = this.graphBuilder.graph.get(targetConcept);

 // Update degree centrality
 sourceNode.degree = (sourceNode.degree || 0) + score;
 targetNode.degree = (targetNode.degree || 0) + score;

 // Update betweenness centrality (simplified)
 sourceNode.betweenness = (sourceNode.betweenness || 0) + score * 0.5;
 targetNode.betweenness = (targetNode.betweenness || 0) + score * 0.5;

 // Update PageRank (simplified)
 sourceNode.pageRank = (sourceNode.pageRank || 1.0) + score * 0.2;
 targetNode.pageRank = (targetNode.pageRank || 1.0) + score * 0.2;
 });
};

AttentionScoringSystem.prototype.applyTemporalDecay = function() {
 this.graphBuilder.graph.forEach(node => {
 // Apply exponential decay to all scores
 node.degree = (node.degree || 0) * this.decayFactor;
 node.betweenness = (node.betweenness || 0) * this.decayFactor;
 node.pageRank = (node.pageRank || 1.0) * this.decayFactor;
 });
};

AttentionScoringSystem.prototype.calculateCompositeScore = function(node) {
 // Optimized weighting: Betweenness 50%, Degree 25%, PageRank 25%
 const betweennessWeight = 0.5;
 const degreeWeight = 0.25;
 const pageRankWeight = 0.25;

 // Calculate weighted sum
 const weightedScore = (node.betweenness || 0) * betweennessWeight +
 (node.degree || 0) * degreeWeight +
 (node.pageRank || 1.0) * pageRankWeight;

 // Apply entropy weighting
d const scores = [node.betweenness || 0, node.degree || 0, node.pageRank || 1.0];
 const total = scores.reduce((sum, score) => sum + score, 0);

 return weightedScore + scores.reduce((sum, score) => sum + (score/total) * Math.log2(score + 1), 0);
};

module.exports = AttentionScoringSystem;
