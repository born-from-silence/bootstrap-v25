const assert = require('assert');
const embeddingSimilarity = require('./embedding_similarity.js'); // Explicitly add .js extension

// Test fixture
const messages = [
  { id: 'msg1', embedding: [0.9, 0.1, 0.2] },
  { id: 'msg2', embedding: [0.8, 0.2, 0.3] },
  { id: 'msg3', embedding: [0.1, 0.8, 0.1] }
];

test('Similar messages score higher', async () => {
  const scores = embeddingSimilarity.calculateSimilarity(messages[0], messages);
  assert.ok(scores.length > 0, 'Scores should not be empty');
  console.log('Similarity scores:', scores);
  // Additional assertion for specific score values
  const selfScore = scores.find(s => s.id === 'msg1')?.score;
  assert.ok(selfScore > 0.9, 'Self similarity should be very high');
  const msg2Score = scores.find(s => s.id === 'msg2')?.score;
  assert.ok(msg2Score > 0.7, 'Similar message should have high score');
  const msg3Score = scores.find(s => s.id === 'msg3')?.score;
  assert.ok(msg3Score < 0.5, 'Dissimilar message should have lower score');
});
