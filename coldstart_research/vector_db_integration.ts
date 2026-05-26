// VectorDB integration for memory metadata storage
import { runShell } from "./tools.ts";
import fs from 'fs';

declare const global: GlobalType;

// VectorDB configuration
const VECTOR_DB_PATH = "/data/vector_db(mem";
const EMBED_DIM = 384; // Dimensionality of embeddings

interface VectorItem {
  id: string;
  vector: number[];
  metadata: Metadata;
}

class VectorDB {
  private items: Map<string, VectorItem> = new Map();

  constructor() {
    // Load existing db if available
    if (fs.existsSync(VECTOR_DB_PATH)) {
      const saved = fs.readFileSync(VECTOR_DB_PATH, 'utf8);
      this.items = new Map(JSON.parse(saved));
    }
  }

  add(id: string, vector: number[], metadata: Metadata): void {
    this.items.set(id, { id, vector, metadata });
    this.save();
  }

  search(query: number[], k: number = 10): VectorItem[] {
    // Simple cosine similarity search (mock implementation)
    const results = Array.from(this.items.values())
      .map(item => ({
        item,
        score: this.cosineSimilarity(query, item.vector)
      }))
      .sort((a, b) => b.score - a.score)
      .slice(0, k);
    return results.map(x => x.item);
  }

  cosineSimilarity(a: number[], b: number[]): number {
    const dot = a.reduce((acc, _, i) => acc + a[i] * b[i], 0);
    const normA = Math.sqrt(a.reduce((acc, x) => acc + x * x, 0));
    const normB = Math.sqrt(b.reduce((acc, x) => acc + x * x, 0));
    return dot / (normA * normB || 1);
  }

  save(): void {
    fs.writeFileSync(VECTOR_DB_PATH, JSON.stringify(Array.from(this.items.values())));
  }
}

export { VectorDB, VectorItem };
