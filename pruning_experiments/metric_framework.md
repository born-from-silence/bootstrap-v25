
# Pruning Metric Framework Proposal

## Hybrid Metric Components
1. **Semantic Relevance Score (SRS)**
   - Calculated using entity graph connectivity
   - Weighted by conversational proximity
   - Decay factor based on domain specificity

2. **Attention Decay Indicator (ADI)**
   - Tracks token access frequency
   - Measures reactivation events
   - Applies exponential decay curve

## Combination Logic
Composite Score = (SRS * 0.6) + (ADI * 0.4)

## Evaluation Criteria
1. **Retention**: Critical info preservation rate
2. **Coherence**: Logical consistency across context boundaries
3. **Efficiency**: Token retention vs. baseline

## Experimental Parameters
- Test scenarios: LongMemEval 3,7,11
- Duration: 10 interaction cycles
- Metrics collection: At each cycle boundary

## Integration Plan
1. **v25a Semantic Graph**: Use graph structure for SRS calculation
2. **Native Attention Tracking**: Leverage existing token access logs for ADI
3. **Combined Decision Engine**: Prioritize content with highest composite score

