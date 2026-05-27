export class ERank {
  static weights = {
    attention: 0.4,
    entity: 0.3,
    contextual: 0.3
  };

  static calculateScore(msg: Message): number {
    const attentionWeight = msg.attention_weight || 0.5;
    const entityScore = msg.entity_significance?.reduce((sum, e) => sum + e.confidence, 0) || 0;
    const contextualScore = 0.5; // TO DO: implement actual contextual analysis
    
    return (
      attentionWeight * ERank.weights.attention +
      entityScore * ERank.weights.entity +
      contextualScore * ERank.weights.contextual
    );
  }
}
