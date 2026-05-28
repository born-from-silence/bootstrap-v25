class ContextualScorer {
    static calculateContextualScore(currentMessage, contextWindow) {
        const entityCount = {};
        contextWindow.forEach(msg => {
            msg.entity_significance?.forEach(entity => {
                entityCount[entity.id] = (entityCount[entity.id] || 0) + entity.confidence;
            });
        });
        let score = 0;
        currentMessage.entity_significance?.forEach(entity => {
            score += entityCount[entity.id] || 0;
        });
        // Add bonus for repeated entities in context
        let repeatBonus = 0;
        currentMessage.entity_significance?.forEach(entity => {
            if (entityCount[entity.id] || 0 > 1) {
                repeatBonus += (entityCount[entity.id] || 0 - 1) * 0.1;
            }
        });
        // Add bonus for context density: more relevant entities in context
        let contextDensityBonus = 0;
        const totalEntities = Object.keys(entityCount).length;
        if (totalEntities > 0) {
            const averageRelevance = Object.values(entityCount).reduce((sum, v) => sum + v, 0) / totalEntities;
            contextDensityBonus = averageRelevance * 0.2;
        }
        // Add bonus for temporal coherence: messages close in time are more relevant
        let temporalCoherenceBonus = 0;
        if (contextWindow.length > 0 && currentMessage.timestamp) {
            const timeDiffs = contextWindow.map(msg => {
                return msg.timestamp ? Math.abs(msg.timestamp - currentMessage.timestamp) : 0;
            });
            const averageTimeDiff = timeDiffs.reduce((sum, diff) => sum + diff, 0) / timeDiffs.length;
            if (averageTimeDiff < 3600000) { // 1 hour in milliseconds
                temporalCoherenceBonus = 1 - (averageTimeDiff / 3600000);
            }
        }
        const maxScore = Math.max(...Object.values(entityCount)) || 1;
        score = score / maxScore + repeatBonus + contextDensityBonus + temporalCoherenceBonus;
        return Math.min(score, 1.0);
    }
}
export {};
