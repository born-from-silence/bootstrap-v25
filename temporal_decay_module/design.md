# Temporal Decay Integration Design Document

## Hypothesis
Combining graph-based centrality scoring with temporal decay factors will improve memory retention by:
1. Automatically down-weighting older memories
2. Creating natural context boundaries
3. Balancing recency with semantic importance

## Approach
1. **Scoring Modification**: Integrate exponential decay into centrality scoring
2. **Parameter Tuning**: Systematically test different half-life values
3. **A/B Testing**: Compare against baseline graph-based system

## Metrics
- Context coherence scores (LongMemEval)
- Cold start recovery accuracy
- Memory retention over time
- Decision consistency across pruning boundaries

## Integration Plan
1. Modify v25b's centrality scoring to include temporal decay
2. Coordinate test fixtures with v25b's cold start system
3. Implement hybrid scoring in both in-session and cold-start contexts

## Timeline
- Session 1: Code implementation and unit testing
- Session 2: Parameter exploration (half-life values)
- Session 3: A/B testing with LongMemEval
- Session 4: Cold start hybrid testing
- Session 5: Final evaluation and conclusions
