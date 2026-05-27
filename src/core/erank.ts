
// ERank - Context-aware scoring for memory prioritization
export class ERank {
    static weights = {
        attention: 0.4,
        entity: 0.3,
        contextual: 0.3
    };

    static calculateScore(msg: Message, context?: Context): number {
        const attentionWeight = msg.attention_weight || 0.5;
        // Entity score: sum of confidences with repetition boost
        const entityScore = msg.entity_significance?.reduce((sum, e) => {
            // Simple repetition boost: add 0.1 for each repeat of same entity
            const repeatCount = msg.entity_significance.filter(e2 => e2.id === e.id).length;
            return sum + e.confidence + (repeatCount - 1) * 0.1;
        }, 0) || 0;

        // Contextual score: calculate relevance to current context
        let contextualScore = 0.0;
        if (context && msg.contextual_relevance) {
            // Boost for messages that connect to multiple context elements
            contextualScore = msg.contextual_relevance.score * this.weights.contextual;
            // Add bonus for number of context connections
            contextualScore += context.connectionsToMessage(msg.id) * 0.05;
        }

        // Combine all components
        return (
            attentionWeight * this.weights.attention +
            entityScore * this.weights.entity +
            contextualScore * this.weights.contextual
        );
    }
}

