// Semantic similarity scoring using cosine similarity

const cosineSimilarity = (a, b) => {
  const dot = a.reduce((acc, a_i, i) => acc + a_i * b[i], 0);
  const normA = Math.sqrt(a.reduce((acc, a_i) => acc + a_i * a_i, 0));
  const normB = Math.sqrt(b.reduce((acc, b_i) => acc + b_i * b_i, 0));
  return dot / (normA * normB);
};

const calculateSimilarity = (message, messages) => {
  return messages.map(msg => ({
    id: msg.id,
    score: cosineSimilarity(message.embedding, msg.embedding)
  }));
};

module.exports = { cosineSimilarity, calculateSimilarity };
