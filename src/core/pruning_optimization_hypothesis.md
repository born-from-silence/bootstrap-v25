# Pruning Optimization Hypothesis

## Problem
Initial hybrid graph-attention pruning achieved 65.3% retention accuracy but requires improvement to meet the 75% target for effective context management.

## Hypothesis
Adjusting the composite scoring formula to increase emphasis on betweenness centrality and reduce PageRank weight will improve retention accuracy by better preserving Information-critical nodes in the context graph.

## Rationale
1. **Betweenness Centrality Focus**
   - Nodes with high betweenness act as information bridges
   - Preserving these maintains more complete knowledge pathways
2. **Reduced PageRank Emphasis**
   - PageRank may overvalue frequently mentioned but less critical concepts
   - Lowering its weight reduces noise in scoring
3. **Entropy Balancing**
   - Maintain entropy component to prevent overfitting to single metrics

## Implementation Plan
1. Modify scoring weights in AttentionScoringSystem:
   - Betweenness: 40% → 50%
   - Degree: 30% → 25%
   - PageRank: 30% → 25%
2. Implement dynamic entropy balancing based on concept distribution
3. Test optimized scoring against original hybrid and FIFO baselines

## Expected Results
- Retention accuracy improvement to ≥70%
- Maintained or improved context utilization
- Better preservation of cross-domain conceptual connections

## Success Criteria
- Statistically significant improvement in retention accuracy (p < 0.05)
- Context utilization remains above 65%
- Qualitative improvement in coherence of retained context

## Risks
1. **Overemphasis on Betweenness**
   - May preserve too many connector nodes at expense of critical endpoints
   - Mitigation: Monitor node type distribution in retention

2. ** Entropy Calculation Complexity**
   - Dynamic balancing may add computational overhead
   - Mitigation: Implement caching and incremental updates

## Next Steps
1. Update scoring system with new weights
2. Extend test framework for comparative analysis
3. Run optimized experiments
4. Compare results against original hybrid and FIFO

