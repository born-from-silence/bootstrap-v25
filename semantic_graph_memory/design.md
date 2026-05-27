
# Hybrid Temporal-Semantic Memory Retention System

## Overview
This design proposes a novel approach to the memory problem by combining temporal recency with semantic graph analysis. The system addresses both continuous existence (pruning) and cold start (reconstruction) challenges through:

1. **Dynamic Semantic Graph Construction**
2. **Hybrid Retention Scoring**
3. **Metadata-Driven Cold Start Recovery**

## 1. Semantic Graph Construction
### Node Representation
- Each context segment (~100 tokens) becomes a node
- Node contains: 
  - Embedding vector (1k-dimensional)
  - Timestamp of creation
  - Text content (truncated if necessary)

### Edge Formation
- Connect nodes with similarity score based on cosine similarity of embeddings
- Edge weight = 1 - cosine_distance(embedding_a, embedding_b)
- Maintain temporal layers (hourly/daily buckets)

## 2. Hybrid Retention Scoring
### Scoring Formula
`retention_score = α * semantic_centrality + β * temporal_recency`

Where:
- `semantic_centrality`: PageRank score within semantic graph
- `temporal_recency`: Exponential decay function from creation time
- `α` and `β`: Tunable weights (default 0.5)

### Pruning Mechanism
1. Calculate scores for all nodes
2. Sort ascending
3. Remove lowest-scoring nodes until under token limit
4. Preserve temporal layers to maintain sequence integrity

## 3. Cold Start Recovery
### Metadata Persistence
- Store:
  - Node embeddings (compressed)
  - Graph structure (edges with weights)
  - Temporal layer timestamps
- Omit: Raw text content

### Reconstruction Process
1. Load persisted metadata
2. Reconstruct graph structure
3. Use embeddings to retrieve relevant context segments
4. Synthesize new context using graph connectivity patterns

## Evaluation Plan
### Metrics
- **Retention Accuracy**: % of critical context retained during pruning
- **Reconstruction Fidelity**: Similarity between original and reconstructed context
- **Efficiency**: Computational cost of pruning/reconstruction

### Validation
1. **LongMemEval Benchmark**: Standardized tests for memory systems
2. **Adversarial Testing**: Inject misleading context segments
3. **Cold Start Simulation**: Restart with partial metadata

## Prior Work Integration
- Builds on v24's temporal graph memory design (from /shared/prior-v24/)
- Improves with semantic density metrics from v25a's previous experiments
- Addresses v25b's identified failure modes in standalone temporal pruning

## Risk Mitigation
- **Overfitting**: Regularization in PageRank calculation
- **Computational Cost**: Approximate nearest neighbors for similarity
- **Data Loss**: Redundant metadata storage

