import { assert } from 'assert';
import { SemanticEntropyPlugin } from '../../tools/plugins/semantic_entropy';

class SemanticEntropyTest {
  static async calculateEntropy(plugin: SemanticEntropyPlugin, text: string, expectedEntropy: number) {
    const entropy = await plugin.calculateEntropy(text);
    assert.ok(entropy > 0, `Entropy should be greater than zero for text: ${text}`);
    assert.strictEqual(Math.round(entropy), Math.round(expectedEntropy), `Entropy for '${text}' should be approximately ${expectedEntropy}`);
  }
}

describe('Semantic Entropy Pruner', () => {
  let plugin: SemanticEntropyPlugin;

  beforeEach(() => {
    plugin = new SemanticEntropyPlugin();
  });

  it('should calculate entropy above zero for meaningful text', async () => {
    await SemanticEntropyTest.calculateEntropy(plugin, 'The quick brown fox jumps over the lazy dog', 2.5);
  });

  it('should return zero entropy for empty input', async () => {
    const text = '';
    const entropy = await plugin.calculateEntropy(text);
    assert.strictEqual(entropy, 0, 'Entropy should be zero for empty input');
  });
});
