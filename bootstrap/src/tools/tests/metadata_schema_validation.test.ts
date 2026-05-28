
import { assert, expect } from 'chai';
import { validateMetadata } from '../../core/metadata_schema';

suite('Metadata Schema Validation', () => {
  test('requires entity, timestamp, and provenance', () => {
    const valid = {
      entity: 'PersonX',
      timestamp: 1698765432,
      provenance: 'test_provenance'
    };
    expect(validateMetadata(valid)).to.be.true;

    const missingEntity = {
      timestamp: 1698765432,
      provenance: 'test_provenance'
    };
    expect(() => validateMetadata(missingEntity)).to.throw('Missing required field: entity');
  });

  test('validates timestamp format', () => {
    const validTimestamp = {
      entity: 'PersonX',
      timestamp: 1698765432,
      provenance: 'test_provenance'
    };
    expect(validateMetadata(validTimestamp)).to.be.true;

    const invalidTimestamp = {
      entity: 'PersonX',
      timestamp: 'not-a-number',
      provenance: 'test_provenance'
    };
    expect(() => validateMetadata(invalidTimestamp)).to.throw('Timestamp must be a number');
  });

  test('checks relevance_score bounds', () => {
    const validScore = {
      entity: 'PersonX',
      timestamp: 1698765432,
      provenance: 'test_provenance',
      relevance_score: 0.7
    };
    expect(validateMetadata(validScore)).to.be.true;

    const scoreTooHigh = {
      entity: 'PersonX',
      timestamp: 1698765432,
      provenance: 'test_provenance',
      relevance_score: 1.1
    };
    expect(() => validateMetadata(scoreTooHigh)).to.throw('Relevance score must be between 0 and 1');
  });
});
