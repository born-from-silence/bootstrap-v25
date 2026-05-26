
class MemorySnapshot {
  constructor(context) {
    this.context = context;
  }

  generateSummary() {
    return `SUMMARY: ${this.context.substring(0, 100)}...`;
  }

  extractEntities() {
    return [
      { name: 'Alice', type: 'Person' },
      { name: 'Bob', type: 'Person' }
    ];
  }
}

module.exports = MemorySnapshot;

