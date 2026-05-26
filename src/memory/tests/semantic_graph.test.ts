import { SemanticGraphStorage } from '../semantic_graph';
import { v25aMetadataSchema } from '../metadata_schema';

const sampleMetadata = {
  context_id: 'test_123',
  semantic_significance: 0.8,
  attention_score: 0.7,
  temporal_decay_rate: 0.3,
  working_set_id: 'ws_456',
  context_type: 'test_context',
  relationships: [
    { target_context_id: 'related_789', relationship_type: 'related_to' }
  ]
};

describe('Semantic Graph Storage', () => {
  let storage: SemanticGraphStorage;

  beforeEach(() => {
    storage = new SemanticGraphStorage(v25aMetadataSchema);
  });

  it('should store and retrieve context metadata', () => {
    storage.store('test_123', sampleMetadata);
    const retrieved = storage.retrieve('test_123');
    expect(retrieved.context_id).toBe('test_123');
    expect(retrieved.semantic_significance).toBe(0.8);
    expect(retrieved.relationships.size).toBe(1);
  });

  it('should validate required metadata fields', () => {
    expect(() => storage.store('missing_id', {} as any)).toThrowError('Missing context_id');
    const invalidScore = { context_id: 'invalid', semantic_significance: 'high' as any };
    expect(() => storage.store('invalid', invalidScore)).toThrowError('Invalid semantic_significance');
  });

  it('should build relationships correctly', () => {
    storage.store('test_123', sampleMetadata);
    storage.buildRelationships();
    const retrieved = storage.retrieve('test_123');
    expect(retrieved.relationships.size).toBe(1);
    expect(retrieved.relationships.get('default')).toBeTruthy();
  });
});
