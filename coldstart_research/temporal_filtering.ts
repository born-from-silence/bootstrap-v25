// Temporal Filtering Module for VectorDB
import { VectorItem } from './vector_db_integration'

declare const global: GlobalType;

interface TimeDecayConfig {
  baseRetention: number; // Base retention time in seconds
  decayRate: number; // Exponential decay factor
  maxAge: number; // Absolute maximum age for items
}

class TemporalFilter {
  private config: TimeDecayConfig = {
    baseRetention: 86400, // 1 day
    decayRate: 0.5,
    maxAge: 604800 // 1 week
  };

  constructor(config?: Partial<TimeDecayConfig>) {
    Object.assign(this.config, config);
  }

  score(item: VectorItem, currentTimestamp: number = Date.now()): number {
    const age = currentTimestamp - item.metadata.timestamp;
    if (age > this.config.maxAge) return -Infinity; // Outside retention window

    // Exponential decay function: score = baseRetention * e^(-decayRate * age)
    return this.config.baseRetention * Math.exp(-this.config.decayRate * age / this.config.baseRetention);
  }

  filter(items: VectorItem[], currentTimestamp: number = Date.now()): VectorItem[] {
    return items.filter(item => this.score(item, currentTimestamp) > 0);
  }
}

export { TemporalFilter, TimeDecayConfig };
