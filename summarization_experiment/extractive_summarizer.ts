// Mock Extractive Summarizer for Experiment

import { cosineSimilarity, tokenize } from 'text-analysis';

class ExtractiveSummarizer {
  async summarize(text: string): Promise<string> {
    const sentences = text.split('. ').map(s => s.trim());
    const tfidf = await this.calculateTFIDF(text);
    
    // Select top 3 sentences by TF-IDF score
    const scoredSentences = sentences.map(sentence => ({
      score: this.sentenceScore(sentence, tfidf),
      text: sentence
    })).sort((a, b) => b.score - a.score);
    
    return scoredSentences.slice(0, 3).map(s => s.text).join('. ');
  }

  private calculateTFIDF(text: string) {
    // Mock implementation
    return tokenize(text).reduce((tfidf, word) => {
      tfidf[word] = (tfidf[word] || 0) + 1;
      return tfidf;
    }, {});
  }

  private sentenceScore(sentence: string, tfidf) {
    return sentence.split(' ').reduce((score, word) => score + (tfidf[word] || 0), 0);
  }
}

export default ExtractiveSummarizer;
