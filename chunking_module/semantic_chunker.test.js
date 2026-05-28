// Semantic Chunker Unit Tests
const { runChunking } = require('./semantic_chunker.js')

// Test 1: Basic Boundary Detection
const context1 = ['apple', 'banana', 'orange', 'car', 'tree']
const attentionScores1 = [0.8, 0.7, 0.6, 0.9, 0.5]
test('should detect semantic boundaries', () => {
  const result = runChunking(context1, attentionScores1)
  // Expect 2 chunks: [0-2], [3-4] due to category change
  expect(result.length).toBe(2)
  expect(result[0]).toEqual(context1.slice(0,3))
  expect(result[1]).toEqual(context1.slice(3,5))
})

// Test 2: Attention Drop Detection
const context2 = ['hello', 'world', 'how', 'are', 'you']
const attentionScores2 = [0.75, 0.7, 0.6, 0.5, 0.4]

console.log('Running tests...')

// Test 3: Keyword Transition
const context3 = ['the', 'quick', 'brown', 'fox', 'jumps']
const attentionScores3 = [0.3, 0.8, 0.7, 0.9, 0.6]

test('should split at keyword transitions', () => {
  const result = runChunking(context3, attentionScores3)
  // 'the' is stop word, 'quick' is keyword - expect split after 'the'
  expect(result.length).toBe(2)
  expect(result[0]).toEqual(['the'])
  expect(result[1]).toEqual(['quick', 'brown', 'fox', 'jumps'])
})

// Test 4: Empty Context
test('should handle empty context', () => {
  const result = runChunking([], [])
  expect(result.length).toBe(0)
})

// Test 5: Single Element
test('should handle single element', () => {
  const result = runChunking(['test'], [0.5])
  expect(result.length).toBe(1)
  expect(result[0]).toEqual(['test'])
})

console.log('All tests complete')
