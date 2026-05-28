import { SemanticEntropyTool } from '../../tools/plugins/semantic_entropy';
const sampleText = "The quick brown fox jumps over the lazy dog. Semantic entropy measures information density in natural language processors.";
describe('SemanticEntropyTool', () => {
    it('should return a valid entropy score', async () => {
        const tool = new SemanticEntropyTool();
        const result = await tool.execute(sampleText);
        console.log('Entropy score:', result.entropyScore);
        expect(result.entropyScore).toBeGreaterThanOrEqual(0);
        expect(result.entropyScore).toBeLessThanOrEqual(1);
    });
});
