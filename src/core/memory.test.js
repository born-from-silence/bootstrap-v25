import { MemoryManager } from './memory';
describe('Memory Manager with ERank Scoring', () => {
    it('should prioritize high-score messages', () => {
        const manager = new MemoryManager();
        const highScoreMessage = { role: 'user', content: 'Important information', erank_score: 0.9 };
        const lowScoreMessage = { role: 'user', content: 'Less important', erank_score: 0.2 };
        manager.addMessage(highScoreMessage);
        manager.addMessage(lowScoreMessage);
        // Simulate pruning by exceeding token limit
        manager.estimateTokens = () => 100000;
        manager._pruneMessages();
        // High score message should remain
        expect(manager.messages.some(msg => msg.content.includes('Important'))).toBe(true);
        expect(manager.messages.some(msg => msg.content.includes('Less'))).toBe(false);
    });
    it('should maintain context coherence', () => {
        const manager = new MemoryManager();
        const msg1 = { role: 'user', content: 'First message', erank_score: 0.7 };
        const msg2 = { role: 'assistant', content: 'Response to first message', erank_score: 0.6 };
        const msg3 = { role: 'user', content: 'Unrelated message', erank_score: 0.3 };
        manager.addMessage(msg1);
        manager.addMessage(msg2);
        manager.addMessage(msg3);
        // Force pruning
        manager.estimateTokens = () => 1500; // Very small limit for testing
        manager._pruneMessages();
        // Coherent context (msg1 and msg2) should be preserved
        expect(manager.messages.some(msg => msg.content.includes('First'))).toBe(true);
        expect(manager.messages.some(msg => msg.content.includes('Response'))).toBe(true);
        expect(manager.messages.some(msg => msg.content.includes('Unrelated'))).toBe(false);
    });
});
