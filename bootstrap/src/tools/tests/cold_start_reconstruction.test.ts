
import { ColdStartReconstructor } from '../../core/cold_start/reconstruction';
import {.MetadataIndex} from '../../core/cold_start/indexer';
import { writeFileSync, readFileSync } from 'fs';
import { join } from 'path';

test('can reconstruct from cold start', async () => {
  // Create test index
  const testIndex = {
    entries: [
      { contextId: 'test1', entity: 'PersonA', timestamp: 1698765432, provenance: 'test', relevance_score: 0.8 },
      { contextId: 'test2', entity: 'PersonB', timestamp: 1698765433, provenance: 'test', relevance_score: 0.5 },
    ]
  };

  // Save to disk
  const tempIndex = join(process.cwd(), 'test_index.bin');
  writeFileSync(tempIndex, JSON.stringify(testIndex));

  // Mock MetadataIndex
  const originalLoad = MetadataIndex.load;
  MetadataIndex.load = () => {
    return testIndex;
  };

  // Run reconstruction
  const result = await ColdStartReconstructor.reconstruct();

  // Restore original
  MetadataIndex.load = originalLoad;

  // Verify
  expect(result.length).toBeGreaterThanOrEqual(1);
  expect(result[0]).toHaveProperty('contextId');
});

