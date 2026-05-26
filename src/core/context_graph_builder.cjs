// Context Graph Builder Module (CommonJS)

function ContextGraphBuilder() {
  this.graph = new Map(); // Maps concept IDs to node objects
  this.conceptCounter = 0;
}

ContextGraphBuilder.prototype.addConcept = function(conceptText) {
  const conceptId = `concept_${this.conceptCounter++}`;
  this.graph.set(conceptId, {
    text: conceptText,
    mentions: [], // List of message IDs where this concept appears
    attentionSum: 0,
    lastMention: null
  });
  return conceptId;
};

ContextGraphBuilder.prototype.connectConcepts = function(sourceId, targetId, attentionScore) {
  // Record mutual connection with combined attention score
  const sourceNode = this.graph.get(sourceId);
  const targetNode = this.graph.get(targetId);

  // Update mention history and attention scores
  sourceNode.mentions.push({ id: targetId, attention: attentionScore });
  targetNode.mentions.push({ id: sourceId, attention: attentionScore });

  // Update last mention timestamp (should be handled by caller)
};

ContextGraphBuilder.prototype.updateTimestamp = function(conceptId, timestamp) {
  const node = this.graph.get(conceptId);
  node.lastMention = timestamp;
};

ContextGraphBuilder.prototype.getGraph = function() {
  return Object.fromEntries(this.graph);
};

module.exports = ContextGraphBuilder;
