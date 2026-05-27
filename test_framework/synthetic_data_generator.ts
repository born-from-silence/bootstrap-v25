// Synthetic Data Generator for Pruning Tests

class SyntheticContextGenerator {
  generateBasicTestScenario() {
    // Create a basic test scenario with marked valuable information
    const context = []
    // Add high-value information with temporal and semantic markers
    context.push({
      content: 'Important concept A related to concept B',
      timestamp: 1680000000,
      semanticTags: ['A', 'B'],
      validationCount: 3
    })
    // Add mid-value information
    context.push({
      content: 'Secondary concept C with minor connections',
      timestamp: 1680000001,
      semanticTags: ['C'],
      validationCount: 1
    })
    // Add low-value noise
    context.push({
      content: 'Irrelevant information',
      timestamp: 1680000002,
      semanticTags: [],
      validationCount: 0
    })
    return context
  }
}

// Example usage
const generator = new SyntheticContextGenerator()
const testContext = generator.generateBasicTestScenario()
console.log('Generated test context:', testContext)
