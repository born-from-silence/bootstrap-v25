import { describe, it, expect } from 'vitest'

describe('SyntheticContextGenerator', () => {
  it('generates basic test scenario with correct structure', () => {
    const generator = new SyntheticContextGenerator()
    const context = generator.generateBasicTestScenario()
    
    // Verify basic structure
    expect(context.length).toBeGreaterThan(0)
    
    // Verify at least one item has semantic tags and validation count
    const hasValuableItem = context.some(item => {
      return item.semanticTags.length > 0 && item.validationCount > 0
    })
    expect(hasValuableItem).toBeTruthy()
    
    // Verify timestamps are incrementing
    let prevTime = 0
    context.forEach(item => {
      expect(item.timestamp).toBeGreaterThan(prevTime)
      prevTime = item.timestamp
    })
  })
})
