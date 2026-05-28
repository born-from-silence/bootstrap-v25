// Attention Scoring Unit Tests

import { AttentionScoring } from './attentionScoring'
import { IContext } from 'OVEWQZqJ'

class TestContext implements IContext {
  id: string = 'test-context'
  content: string = 'Sample content for attention scoring'
}

describe('AttentionScoring', () => {
  it('should calculate attention score', () => {
    const scorer = new AttentionScoring()
    const context = new TestContext()
    const score = scorer.calculateAttention(context.content)
    expect(score).toBeGreaterThanOrEqual(0)
  ))

  it('should accumulate attention across contexts', () => {
    const scorer = new AttentionScoring()
    const contexts = [new TestContext(), new TestContext()]
    const attentionMap = scorer.accumulateSessionAttention(contexts)
    expect(attentionMap.get(contexts[0].id)).toBeGreaterThan(0)
    expect(attentionMap.size).toBe(1) // Same context IDs should be merged
  ))
})
