// Semantic Entropy Plugin for Context Pruning

class SemanticEntropyPlugin {
  calculateEntropy(text: string): number {
    if (text.length === 0) return 0;
    const uniqueWords = new Set(text.toLowerCase().split(/\s+/));
    const totalWords = text.split(/\s+/).length;
    return uniqueWords.size / totalWords;
  }
}
