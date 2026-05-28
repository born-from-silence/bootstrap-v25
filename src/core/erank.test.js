import { describe, it, expect } from 'vitest';
import { ERank } from './erank';
const createTestMessage = (atts) => ({
    role: 'user',
    content: 'Test message',
    ...atts
});
const baseContext = [
    createTestMessage({
        entity_significance: [{ id: 'entity1', confidence: 0.8 }]
    })
];
const enhancedContext = [
    createTestMessage({
        entity_significance: [{ id: 'entity1', confidence: 1.0 }, { id: 'entity2', confidence: 1.0 }]
    }),
    createTestMessage({
        entity_significance: [{ id: 'entity1', confidence: 1.0 }]
    })
];
const simpleEnhancedContext = [
    createTestMessage({
        entity_significance: [{ id: 'entity1', confidence: 1.0 }]
    })
];
describe('ERank scoring with contextual awareness', () => {
    it('should calculate score with context', () => {
        const message = createTestMessage({
            attention_weight: 0.6,
            entity_significance: [{ id: 'entity1', confidence: 0.8 }, { id: 'entity2', confidence: 0.4 }]
        });
        const score = ERank.calculateScore(message, baseContext);
        console.log(`Context-aware ERank score: ${score}`);
        expect(score).toBeGreaterThanOrEqual(0.3);
        expect(score).toBeLessThanOrEqual(1.0);
    });
    it('should handle missing context', () => {
        const message = createTestMessage({});
        const score = ERank.calculateScore(message, []);
        console.log(`ERank score (no context): ${score}`);
        expect(score).toBeCloseTo(0.5 * 0.4, 0.05); // 0.2 ± 0.05
    });
});
describe('Contextual scoring', () => {
    it('should increase score for contextually relevant messages', () => {
        const message = createTestMessage({
            entity_significance: [{ id: 'entity1', confidence: 0.8 }]
        });
        const scoreWithContext = ERank.calculateScore(message, enhancedContext);
        const scoreWithoutContext = ERank.calculateScore(message, []);
        console.log(`Score with context: ${scoreWithContext}`);
        console.log(`Score without context: ${scoreWithoutContext}`);
        expect(scoreWithContext).toBeGreaterThan(scoreWithoutContext + 0.05);
    });
    it('should increase score for messages with repeated entities', () => {
        const message = createTestMessage({
            entity_significance: [{ id: 'entity1', confidence: 0.8 }]
        });
        const contextWithRepeats = [
            createTestMessage({
                entity_significance: [{ id: 'entity1', confidence: 0.8 }]
            }),
            createTestMessage({
                entity_significance: [{ id: 'entity1', confidence: 0.8 }]
            })
        ];
        const scoreWithRepeats = ERank.calculateScore(message, contextWithRepeats);
        const scoreWithoutRepeats = ERank.calculateScore(message, []);
        console.log(`Score with repeats: ${scoreWithRepeats}`);
        console.log(`Score without repeats: ${scoreWithoutRepeats}`);
        expect(scoreWithRepeats).toBeGreaterThan(scoreWithoutRepeats);
    });
});
describe('ERank configuration', () => {
    it('should allow adjusting scoring weights', () => {
        eRankWeights.attention = 0.5;
        eRankWeights.entity = 0.3;
        eRankWeights.contextual = 0.2;
        const message = createTestMessage({
            attention_weight: 1.0,
            entity_significance: [{ id: 'entity1', confidence: 1.0 }]
        });
        const scoreWithCustomWeights = ERank.calculateScore(message);
        console.log(`Score with custom weights: ${scoreWithCustomWeights}`);
        expect(scoreWithCustomWeights).toBeCloseTo(1.0 * 0.5 + 1.0 * 0.3, 0.05);
    });
});
describe('Edge cases', () => {
    it('should handle null messages', () => {
        const score = ERank.calculateScore(null);
        expect(score).toBeNaN();
    });
    it('should handle empty messages', () => {
        const message = createTestMessage({});
        const score = ERank.calculateScore(message);
        expect(score).toBeCloseTo(0.5 * 0.4, 0.05);
    });
});
describe('Contextual scoring details', () => {
    it('should give higher score when context contains relevant entities', () => {
        const message = createTestMessage({
            entity_significance: [{ id: 'entity1', confidence: 0.8 }]
        });
        const scoreWithContext = ERank.calculateScore(message, simpleEnhancedContext);
        const scoreWithoutContext = ERank.calculateScore(message, []);
        console.log(`Score with simple context: ${scoreWithContext}`);
        console.log(`Score without context: ${scoreWithoutContext}`);
        expect(scoreWithContext).toBeGreaterThan(scoreWithoutContext + 0.05);
    });
});
export const eRankWeights = { attention: 0.5, entity: 0.3, contextual: 0.2 };
