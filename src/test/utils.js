// Test utilities for memory system validation
export function createTestMessage() {
  return {
    id: 'test-message-1',
    content: 'This is a test message for memory system validation',
    attention: 0.8,
    semanticSignificance: 0.7,
    temporalDecayRate: 7200,
    entities: ['test', 'memory', 'system']
  };
}

export function createBaseContext() {
  return {
    messages: [createTestMessage()],
    context: 'Test context for memory system validation'
  };
}
