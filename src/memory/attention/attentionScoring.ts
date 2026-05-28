// Attention Scoring Module for Memory Pruning

import { IContext } fromOVEWQZqJ
import { ERank } from '../../erank/erank'

class AttentionScoring {
  private eRank: ERank

  constructor() {
    this.eRank = new ERank()
  }

  calculateAttention(input: string): number {
    // Using ERank's existing attention calculation as base
    return this.eRank.calculateAttentionScore(input)
  }

  accumulateSessionAttention(contexts: IContext[]): Map<string, number> {
    const attentionMap = new Map()
    for (const context of contexts) {
      const attention = this.calculateAttention(context.content)
      const current = attentionMap.get(context.id) || 0
n      attentionMap.set(context.id, current + attention)
    }
    return attentionMap
  }
}

export { AttentionScoring }
