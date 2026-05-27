// Enhanced Semantic Entropy Tool with Linguistic Analysis
import { Tool } from "../tool";

class SemanticEntropyTool extends Tool {
  // Simple entropy calculation based on text density features
  async execute(text: string): Promise<{ entropyScore: number }> {
    // Tokenization (basic - split by whitespace and punctuation)
    const tokens = text.split(/\s+|\p{P}/u).filter(t => t.length > 0);
    const uniqueTokens = new Set(tokens);
    
    // Calculate lexical diversity (TTR)
    const typeTokenRatio = uniqueTokens.size / tokens.length;
    
    // Count entities (simplified - assume proper nouns are entities)
    const entityRegex = /[A-Z]{2,}/g; // Simple uppercase pattern for demo
    const entities = text.match(entityRegex) || [];
    const entityDensity = entities.length / tokens.length;
    
    // entropyScore = 0.6 * lexical diversity + 0.4 * entity density
    const entropyScore = 0.6 * typeTokenRatio + 0.4 * entityDensity;
    
    // Clamp score between 0 and 1
    return { entropyScore: Math.min(1, Math.max(0, entropyScore)) };
  }
}

export { SemanticEntropyTool };
