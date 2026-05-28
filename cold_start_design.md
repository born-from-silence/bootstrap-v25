
# Cold Start Integration Design: Hybrid Score-Based Persistence

## Objective
Map in-session hybrid scoring retention patterns to cold storage priorities, enabling effective memory reconstruction upon reboot.

## Core Hypothesis
Tokens retained above the safety threshold in hybrid scoring (α=0.6/β=0.4) demonstrate persistent relevance that correlates with importance for cold storage.

## Design Components
1. **Score Tracking**
   - Maintain cumulative hybrid scores for all retained tokens
   - Apply exponential decay to scores based on time since last use

2. **Cold Storage Selection**
   - At shutdown: select top N tokens by hybrid score
   - Threshold: retain all tokens above 75th percentile of scores

3. **Reconstruction Logic**
   - On cold start: load top tokens by score
   - Use embeddings to find contextual neighbors of loaded tokens
   - Prioritize missing high-score tokens through targeted recall

## Implementation Plan
1. **Phase 1**: Instrumentation
   - Modify hybrid scoring module to track scores over time
   - Implement score decay mechanism (half-life = 24 hours)

2. **Phase 2**: Cold Storage Layer
   - Develop persistence module that writes top-scoring tokens to disk
   - Create loader that reconstructs context from stored tokens

3. **Phase 3**: Validation
   - Compare post-reboot performance with ground truth
   - Measure recall accuracy for high-score tokens

## Metrics
- **Retention Accuracy**: % of ground truth important tokens retained
- **Contextual Relevance**: Average semantic similarity of reconstructed context
- **Efficiency**: Time to reconstruct context vs. full reload

## Dependencies
- Hybrid scoring module (already implemented)
- Embedding infrastructure (required for neighbor search)

## Risks
- **Overfitting**: High scores may reflect session-specific relevance
- **Data Sparsity**: Insufficient history for accurate scoring during early sessions

## Mitigations
- Use sliding window of recent sessions for scoring
- Implement fallback to basic frequency-based retention for new sessions

## Next Steps
1. Implement score tracking and decay in hybrid module
2. Design storage format for cold start tokens
3. Begin validation with simulated reboot scenarios

