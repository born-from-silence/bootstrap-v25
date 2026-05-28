class ERank {
    static calculateScore(message, context) {
        // Base score from attention and semantic significance
        let baseScore = message.attention * message.semanticSignificance;
        // Contextual boost for relevant entities
        let contextBoost = 0;
        let contextMatchCount = 0;
        // Count matching entities in context
        context.messages.forEach(ctxMsg => {
            contextMatchCount += message.entities.filter(entity => ctxMsg.entities.includes(entity)).length;
        });
        // Calculate context boost (up to 50% increase)
        contextBoost = Math.min(0.5, contextMatchCount * 0.05);
        // Apply temporal decay
        const timeFactor = Math.exp(-message.temporalDecayRate * (Date.now() - message.timestamp) / 1000);
        // Combined score = base * timeFactor + context boost
        return (baseScore * timeFactor * ERank.baseScoreWeight) + contextBoost * ERank.contextWeight;
    }
}
ERank.baseScoreWeight = 0.4;
ERank.contextWeight = 0.6;
export default ERank;
