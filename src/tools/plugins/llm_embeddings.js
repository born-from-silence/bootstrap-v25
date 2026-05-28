"use strict";
// LLM Embeddings Integration Using API Service
class LLMEmbeddings {
    static async generateEmbeddings(text) {
        // Use LLMAPI to get real embeddings
        return LLMAPI.getEmbeddings(text);
    }
    static cosineSimilarity(a, b) {
        const dotProduct = a.reduce((sum, _, i) => sum + _ * b[i], 0);
        const normA = Math.sqrt(a.reduce((sum, v) => sum + v * v, 0));
        const normB = Math.sqrt(b.reduce((sum, v) => sum + v * v, 0));
        return dotProduct / (normA * normB);
    }
}
