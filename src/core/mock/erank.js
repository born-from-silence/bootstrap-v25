// ERank mock implementation for testing 
class ERank {
  calculateScore(content, context = []) {
    // Simple mock scoring: 0.5 for all content during testing
    // with variations based on context length
    return 0.5 + (context.length * 0.1);
  }
}

// Export using CommonJS for maximum compatibility
module.exports = ERank;
