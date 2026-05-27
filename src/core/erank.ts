// Enhanced ERank scoring with semantic context integration
export type Message = {
  id: string;
  content: string;
  attention: number;
  semanticSignificance: number;
  temporalDecayRate: number;
  entities: string[];
};

type Context = {
  messages: Message[];
};

class ERank {
  private static baseScoreWeight = 0.4;
  private static contextWeight = 0.6;

  static calculateScore(message: Message, context: Context): number {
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

export default ERank;
