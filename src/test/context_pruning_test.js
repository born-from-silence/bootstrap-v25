// Dynamic Context Pruning Unit Tests

const DynamicPruningSystem = require('../plugins/context_pruning');
const assert = require('assert');

describe('Dynamic Context Pruning System', () => {
  it('should prioritize high-attention content', () => {
    const system = new DynamicPruningSystem();
    system.addContext('This is important!');
    system.addContext('This is less important.');
    
    // Force pruning by adding beyond maxTokens
    let i = 0;
    while (i++ < 100) {
      system.addContext('filler');
    }

    const context = system.getContext();
    assert(context.includes('important'), 'High-attention content should remain');
    assert(!context.includes('less important'), 'Low-attention content should be pruned first');
  });

  it('should decay older content appropriately', () => {
    const system = new DynamicPruningSystem();
    // Simulate old context
    system.context = [
      { token: 'old', timestamp: Date.now() - 1000*60*60, attentionScore: 0.5 }
    ];
    
    system.addContext('new content');
    
    // Force pruning
    let i = 0;
    while (i++ < 100) {
      system.addContext('filler');
    }

    const context = system.getContext();
    assert(!context.includes('old'), 'Old low-relevance content should decay out');
    assert(context.includes('new'), 'New content should remain even with limited attention');
  });
}
