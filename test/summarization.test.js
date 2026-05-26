const assert = require('assert');
const summarizer = require('../../bootstrap/src/tools/plugins/memory/summarization/text_rank_summarizer');

console.log('Testing TextRank summarizer...');

const context = {
 history: [
 'User: What is the capital of France?',
 'Assistant: The capital of France is Paris.',
 'User: What is the population of Paris?',
 'Assistant: As of 2023, the population of Paris is approximately 2.1 million people.',
 'User: What are the main attractions there?',
 'Assistant: Major attractions in Paris include the Eiffel Tower, Louvre Museum, Notre-Dame Cathedral, and Arc de Triomphe.'
 ]
};

const summarized = summarizer.summarize(context, 0.5);
console.log('Summarized history:', summarized.history);

assert.ok(summarized.history.length > 0, 'Should produce non-empty summary');
assert.ok(summarized.history.length < context.history.length, 'Should compress history');

console.log('Tests passed.');
