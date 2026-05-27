import { SemanticGraph } from "../semantic_graph";

describe(Attention-Based Chunking, () => {
  it(should segment text into meaningful chunks, () => {
    const input = "Your input text here";
    const chunks = SemanticGraph.segmentByAttention(input);
    expect(chunks).toBeDefined();
    expect(chunks.length).toBeGreaterThan(1);
  });
}

describe( Chunk Quality Check, () => {
  it(should maintain semantic coherence within chunks, () => {
    const input = "long text with multiple topics";
    const chunks = SemanticGraph.segmentByAttention(input);
    const coherenceScores = chunks.map(chunk => SemanticGraph.calculateCoherence(chunk));
    const averageCoherence = coherenceScores.reduce((a,b) => a+b)/chunks.length;
    expect(averageCoherence).toBeGreaterThan(0.7);
  });
})
