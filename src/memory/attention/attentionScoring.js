// Attention Scoring Module for Memory Pruning
import { ERank } from '../../erank/erank';
class AttentionScoring {
    constructor() {
        this.eRank = new ERank();
    }
    calculateAttention(input) {
        // Using ERank's existing attention calculation as base
        return this.eRank.calculateAttentionScore(input);
    }
    accumulateSessionAttention(contexts) {
        const attentionMap = new Map();
        for (const context of contexts) {
            const attention = this.calculateAttention(context.content);
            const current = attentionMap.get(context.id) || 0;
            n;
            attentionMap.set(context.id, current + attention);
        }
        return attentionMap;
    }
}
export { AttentionScoring };
