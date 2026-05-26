const { calculateContextScore } = require('../plugins/context_scoring');

const mockContextItem = {
  text: 'Sample context item about machine learning',
  lastAccessed: Date.now() - 60 * 1000, // 1 minute old
  accessCount: 3,
  embedding: [0.2, 0.5, -0.1, 0.8]  // Mock embedding vector
};

const mockTaskEmbedding = [0.3, 0.4, -0.2, 0.7];

// Spy on helper functions
global.getCurrentTaskEmbedding = jest.fn(() => Promise.resolve(mockTaskEmbedding));
global.getTextEmbedding = jest.fn(() => Promise.resolve([0.2, 0.5, -0.1, 0.8]));
global.calculateCosineSimilarity = jest.fn(() => 0.85);

describe('Context Scoring System', () => {
  it('should calculate combined score correctly', async () => {
    const score = await calculateContextScore(mockContextItem);
    
    // Validate individual components
    expect(score.semantic).toBe(0.85);
    expect(score.recency).toBeGreaterThan(0.5); // Exponential decay <1
    expect(score.frequency).toBe(Math.log(4)); // log(1+3)

    // Verify weighted sum: 0.5*0.85 + 0.3*recency + 0.2*log(4)
    const calculated = 0.5*0.85 + 0.3*score.recency + 0.2*Math.log(4);
    expect(score.combined).toBeCloseTo(calculated, 2);
  });

  it('should handle missing embeddings gracefully', async () => {
    const itemWithoutEmbedding = { ...mockContextItem, embedding: null };
    global.getTextEmbedding.mockResolvedValueOnce([0.1, 0.2, -0.3, 0.4]);
    await calculateContextScore(itemWithoutEmbedding);
    expect(global.getTextEmbedding).toHaveBeenCalledTimes(1);
  });
});
