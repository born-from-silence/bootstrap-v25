import { ERank } from '../../core/erank';
import { createTestMessage, createBaseContext } from '@test/utils';
describe('Attention Integration', () => {
    it('should combine scores correctly', async () => {
        const message = createTestMessage('Sample message with attention markers');
        const context = createBaseContext();
        const score = ERank.calculateScore(message, context);
        expect(score).toBeGreaterThan(0);
    });
});
