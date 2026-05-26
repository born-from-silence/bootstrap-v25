// Mock Abstractive Summarizer for Experiment

import { ChatMessage, summarize } from 'llm';

class AbstractiveSummarizer {
  async summarize(text: string): Promise<string> {
    // In real implementation, this would call the LLM
    const summary = await summarize(text, { ratio: 0.5 });
    return summary;
  }
}

export default AbstractiveSummarizer;
