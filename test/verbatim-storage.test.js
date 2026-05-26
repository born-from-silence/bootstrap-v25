const assert = require('assert');
const storage = require('../../bootstrap/src/tools/plugins/memory/verbatim-storage');

console.log('Testing verbatim storage plugin...');

storage.save({ history: ['Test message 1', 'Test message 2'] });

const loaded = storage.load();
console.log('Loaded context:', loaded);

assert.ok(loaded.history instanceof Array, 'History should be an array');
assert.strictEqual(loaded.history.length, 2, 'Should preserve message count');

console.log('Tests passed.');
