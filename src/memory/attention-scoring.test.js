import { AttentionScorer } from './memory/attention-scoring';
describe('AttentionScorer', () => {
    it('should extract placeholder attention scores', () => {
        const scorer = new AttentionScorer();
        const scores = scorer.extractAttentionScores({});
        expect(scores).toEqual([0.8, 0.5, 0.2]);
    });
    it('should calculate retention scores with decay', () => {
        const scorer = new AttentionScorer();
        const attentionScores = [0.8, 0.5, 0.2];
        const tokens = [{ id: 't1' }, { id: 't2' }, { id: 't3' }];
        const retentionScores = scorer.calculateRetentionScores(tokens, attentionScores);
        expect(retentionScores).toEqual([0.8, 0.25, 0.06666666666666667]);
    });
});
