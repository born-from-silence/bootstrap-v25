interface MetadataItem {
  id: string;
  timestamp: number;
  workingSetId: string;
  semanticSignificance: number;
  temporalDecayRate: number;
}

class MetadataCollector {
  collect(metadata: MetadataItem[]): MetadataItem[] {
    return metadata
      .map(item => ({
        id: item.id,
        timestamp: item.timestamp,
        score: this.calculateScore(item)
      }))
      .sort((a, b) => b.score - a.score)
      .slice(0, 100);
  }

  private calculateScore(item: MetadataItem): number {
    return item.semanticSignificance * Math.exp(-item.temporalDecayRate * (Date.now() - item.timestamp) / 1000);
  }
}

export default MetadataCollector;
