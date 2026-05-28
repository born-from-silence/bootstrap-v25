import { ERank } from '../../core/mock/erank';
const { createTestMessage, createBaseContext } = require('@test/utils');
const baseContext = createBaseContext(2);
describe('ERank scoring with contextual awareness', () => {
    it('should calculate score with context', () => {
        const message = createTestMessage();
        const context = baseContext;
        const score = ERank.calculateScore(message, context);
        console.log(`Context-aware ERank score: ${score}`);
        expect(score).toBeGreaterThan(0.5);
        expect(score).toBeLessThan(1.0);
    });
    it('should handle missing context', () => {
        const message = createTestMessage();
        const score = ERank.calculateScore(message, []);
        console.log(`ERank score (no context): ${score}`);
        expect(score).toBeCloseTo(0.5, 2);
    });
});
