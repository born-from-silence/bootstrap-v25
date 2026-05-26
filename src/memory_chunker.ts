// Memory Chunker Plugin - Semantic segmentation of context

class MemoryChunk {
  constructor(
    public content: string,
    public boundaries: Boundary[],
    public score: number,
    public references: string[] = []
  ) {}
}

type Boundary = 'PARAGRAPH' | 'CODE_BLOCK' | 'CONVERSATION_TURN';

export class MemoryChunker {
  constructor(private context: string) {}

  segment(): MemoryChunk[] {
    const chunks: MemoryChunk[] = [];
    const blocks = this.context.split('

');
    let inCodeBlock = false;
    for (const block of blocks) {
      if (block.startsWith('```
')) {
        inCodeBlock = true;
        chunks.push(new MemoryChunk(block, ['CODE_BLOCK'], 0.5));
      } else if (block.includes('```')) {
        inCodeBlock = false;
        chunks.push(new MemoryChunk(block, ['PARAGRAPH'], 0.5));
      } else if (inCodeBlock) {
        chunks[chunks.length - 1].content += '

' + block;
      } else {
        chunks.push(new MemoryChunk(block, ['PARAGRAPH'], 0.5));
      }
    }
    return chunks;
  }

  calculateSemanticDensity(chunk: MemoryChunk): number {
    // Placeholder for future embedding-based scoring
    return 0.5;
  }
}

/*
TEST PLAN: Next steps should verify code block detection works with multi-line code and mixed content
*/
