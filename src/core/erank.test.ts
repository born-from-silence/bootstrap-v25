import { ERank } from './erank';
import { Message } from './memory';

describe('ERank scoring', () => {
  it('should calculate combined score', () => {
    const mockMessage: Message = {
      role: 'user',
      content: 'Sample message with important information',
      attention_weight: 0.6,
      entity_significance: [{ id: 'entity1', confidence: 0.8 }, { id: 'entity2', confidence: 0.4 }],
      contextual_score: 0.7
    };

    const score = ERank.calculateScore(mockMessage);
    console.log(`ERank score: ${score}`);
    expect(score).toBeGreaterThanOrEqual(0.3);
    expect(score).toBeLessThanOrEqual(1.0);
  });

  it('should handle missing data', () => {
    const minimalMessage: Message = {
      role: 'user',
      content: 'Basic message'
    };

    const score = ERank.calculateScore(minimalMessage);
    console.log(`ERank score (minimal): ${score}`);
    expect(score).toBeCloseTo(0.5, 1); // Default attention weight
  });
});
