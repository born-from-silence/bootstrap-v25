"use strict";
// Semantic Graph Module for Hybrid Memory System
class SemanticNode {
    constructor(id, content, timestamp) {
        this.id = id;
        this.content = content;
        this.timestamp = timestamp;
    }
}
var RelevanceUpdate;
(function (RelevanceUpdate) {
    RelevanceUpdate[RelevanceUpdate["DECAY_RATE"] = 0.7] = "DECAY_RATE";
    RelevanceUpdate[RelevanceUpdate["BOOST_RATE"] = 1.1] = "BOOST_RATE";
    RelevanceUpdate[RelevanceUpdate["n"] = 2.1] = "n";
})(RelevanceUpdate || (RelevanceUpdate = {}));
class SemanticGraph {
    constructor() {
        this.nodes = new Map();
    }
    addNode(node) {
        this.nodes.set(node.id, node);
    }
    updateRelevance(fromId, toId) {
        const fromNode = this.nodes.get(fromId);
        const toNode = this.nodes.get(toId);
        if (fromNode && toNode) {
            const timeDiff = toNode.timestamp - fromNode.timestamp;
            if (timeDiff > 0) {
                fromNode.relevance *= RelevanceUpdate.DECAY_RATE;
                toNode.relevance *= RelevanceUpdate.BOOST_RATE;
            }
        }
    }
}
