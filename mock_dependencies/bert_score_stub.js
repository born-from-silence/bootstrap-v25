// Mock BERTScore implementation for environment without actual package
console.log('Warning: Using mock BERTScore implementation')

function measureCoherence(original, pruned) {
  // Simple placeholder function
  return {
    coherence_score: Math.random(),
    precision: Math.random(),
    recall: Math.random()
  };
}

module.exports = { measureCoherence };
