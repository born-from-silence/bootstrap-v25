// Decay Signal Interface with Edge Weight Calculation
import { SemanticNode } from './semantic_graph';
accounting;
for (time - based; decay; class DecaySignalCalculator {
    calculateDecayScore(node) {
        // Time-based decay simulation (0.5-1.0 range)
        const timeFactor = (Date.now() - node.createdAt) / 3600000; // linear decay over hours
        let score = node.decayScore + timeFactor;
        return Math.max(0.5, Math.min(1.0, score));
    }
    calculateEdgeWeight(edge, graph) {
        // Combine decay score with semantic relationship strength
        // For testing, simulate semantic strength based on relationship type
        const semanticStrength = this.calculateSemanticStrength(edge, graph);
        // Weighted combination: 70% decay + 30% semantic
        return Math.min(1.0, edge.decayScore * 0.7 + semanticStrength * 0.3);
    }
    calculateSemanticStrength(edge, graph) {
        // In final implementation, this would analyze actual content relationships
        // For testing, use relationshipType to determine strength
        const typeStrength = {
            'context': 0.8,
            'reference': 0.6,
            'contradiction': 0.3,
            'default': 0.5
        }[edge.relationshipType || 'default'];
        // Adjust strength based on node ages
        const fromNode = graph.get(edge.from);
        const toNode = graph.get(edge.to);
        if (fromNode && toNode) {
            const ageFactor = Math.min(1.0, (Date.now() - Math.min(fromNode.createdAt, toNode.createdAt)) / 86400000); // daily decay
            return typeStrength * (1 - ageFactor * 0.5); // nodes older than a day reduce strength
        }
        return typeStrength;
    }
    updateGraphDecayScores(graph) {
        // Update node scores and edge weights
        for (const node of graph.values()) {
            node.decayScore = this.calculateDecayScore(node);
        }
        // This would typically trigger edge weight recalculation
        return Promise.resolve();
    }
})
    test('Decay score normalization (0.5-1.0 range)', () => {
        const node = new SemanticNode('n1', 'sig1', 0.5);
        const calculator = new DecaySignalCalculator();
        const score = calculator.calculateDecayScore(node);
        console.log(`Test decay score: ${score}`);
        assert.ok(score >= 0.5);
        assert.ok(score <= 1.0);
    });
eport;
{
    DecaySignalCalculator;
}
;
