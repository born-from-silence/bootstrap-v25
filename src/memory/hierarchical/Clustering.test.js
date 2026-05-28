"use strict";
// Unit tests for hierarchical clustering implementation
describe('Hierarchical Clustering', () => {
    let clustering;
    beforeEach(() => {
        clustering = new Clustering();
    });
    test('should create micro clusters', () => {
        const mockWindow = {
            chunks: [
                { content: 'A', embeddings: [1, 0, 0] },
                { content: 'B', embeddings: [0, 1, 0] },
                { content: 'C', embeddings: [0.5, 0.5, 0] }
            ]
        };
        clustering.microCluster(mockWindow);
        expect(clustering.microClusters.length).toBeGreaterThanOrEqual(1);
    });
    test('should detect similar chunks', () => {
        const chunkA = { content: 'A', embeddings: [1, 0, 0] };
        const chunkB = { content: 'B', embeddings: [0.5, 0.5, 0] };
        expect(clustering.similarity(chunkA, chunkB)).toBeGreaterThanOrEqual(0.5);
    });
    test('should build graph with communities', () => {
        const mockClusters = [[
                { embeddings: [1, 0, 0] },
                { embeddings: [0.9, 0.1, 0] }
            ], [
                { embeddings: [0, 1, 0] },
                { embeddings: [0, 0.8, 0.2] }
            ]];
        clustering.microClusters = mockClusters;
        clustering.macCluster();
        expect(clustering.macroCluster).toBeDefined();
    });
});
