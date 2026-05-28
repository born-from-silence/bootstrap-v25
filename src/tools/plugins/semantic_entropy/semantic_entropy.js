const ENTROPY_THRESHOLD = 0.65; // Determined via empirical text analysis
class SemanticEntropyPlugin {
    constructor() {
        this.name = 'semantic_entropy';
    }
    compute(message) {
        const text = message.content.toLowerCase();
        const words = text.split(/\s+/).filter(word => word.length > 2);
        const wordCounts = words.reduce((acc, word) => {
            acc[word] = (acc[word] || 0) + 1;
            return acc;
        }, {});
        const totalWords = words.length;
        let entropy = 0;
        Object.values(wordCounts).forEach(count => {
            const p = count / totalWords;
            entropy -= p * Math.log2(p);
        });
        return entropy;
    }
}
export { SemanticEntropyPlugin };
