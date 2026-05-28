// Unit tests for temporal co-occurrence tracker
import { TemporalCoOccurrenceTracker } from './temporal_co-occurrence-tracker';
describe('Temporal Co-Occurrence Tracker', () => {
    it('should initialize with empty state', () => {
        const tracker = new TemporalCoOccurrenceTracker();
        expect(tracker.matrix).toEqual({});
        expect(tracker.lastUpdated).toBe(0);
    });
    it('should track simple concept pair', () => {
        const tracker = new TemporalCoOccurrenceTracker();
        tracker.recordInteraction(['A', 'B']);
        expect(tracker.matrix).toHaveProperty('A,B');
        expect(tracker.matrix['A,B'].strength).toBeGreaterThan(0);
    });
    it('should decay old interactions', () => {
        const tracker = new TemporalCoOccurrenceTracker();
        tracker.recordInteraction(['A', 'B']);
        jest.spyOn(global, 'Date').mockImplementation(() => new Date('2023-01-01'));
        tracker.updateDecay();
        jest.restoreAllMocks();
        expect(tracker.matrix['A,B'].strength).toBeLessThan(1.0);
    });
});
