import { describe, it, expect } from 'vitest'

describe('PruningOrchestrator', () => {
  beforeEach(() => {
    // Create test context
    this.context = [
      { content: 'Important concept A with connections', timestamp: 1680000000, semanticTags: ['A', 'B'], validationCount: 3 },
      { content: 'Secondary concept C', timestamp: 1680000001, semanticTags: ['C'], validationCount: 1 },
      { content: 'Irrelevant information', timestamp: 1680000002, semanticTags: [], validationCount: 0 },
      { content: 'Another important concept D related to A and C', timestamp: 1680000003, semanticTags: ['A', 'C', 'D'], validationCount: 2 }
    ]
  })

  it('should prioritize items with higher combined scores', () => {
    const orchestrator = new PruningOrchestrator()
    const scoredContext = this.context.map(item => ({
      ...item,
      score: orchestrator.calculateRetentionScore(item)
    }))

    // Sort by score descending to verify ordering
    const sortedContext = [...scoredContext].sort((a, b) => b.score - a.score)

    // The item with most semantic connections and validation should be first
    expect(sortedContext[0].content).toContain('A and C')

    // The item with no connections should be last
    expect(sortedContext[sortedContext.length - 1].content).toContain('Irrelevant information')
  })

  it('should prune context to specified maximum slots', () => {
    const orchestrator = new PruningOrchestrator()
    const prunedContext = orchestrator.prune(this.context, 2)

    expect(prunedContext.length).toBe(2)
    // The two most important items should remain
    expect(prunedContext[0].content).toContain('A and C') || expect(prunedContext[0].content).toContain('concept A')
    expect(prunedContext[1].content).toContain('A and C') || expect(prunedContext[1].content).toContain('concept A')
  })
})
