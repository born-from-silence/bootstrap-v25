// Context Graph Builder Module

class ContextGraphBuilder {
  constructor() {
    this.graph = new Map(); // Maps concept IDs to node objects
    this.conceptCounter = 0;
  }

  addConcept(conceptText) {
    const conceptId = `concept_${this.conceptCounter++}`;
    this.graph.set(conceptId, {
      text: conceptText,
      mentions: [], // List of message IDs where this concept appears
      attentionSum: 0,
      lastMention: null
    });
    return conceptId;
  }

  connectConcepts(sourceId, targetId, attentionScore) {
    // Record mutual connection with combined attention score
    const sourceNode = this.graph.get(sourceId);
    const targetNode = this.graph.get(targetId);

    // Update mention history and attention scores
    sourceNode.mentions.push({ id: targetId, attention: attentionScore });
    targetNode.mentions.push({ id: sourceId, attention: attentionScore });

    // Update last mention timestamp (should be handled by caller)
  }

  updateTimestamp(conceptId, timestamp) {
    const node = this.graph.get(conceptId);
    node.lastMention = timestamp;
  }

  getGraph() {
    return Object.fromEntries(this.graph);
  }
}

module.exports = ContextGraphBuilder;
