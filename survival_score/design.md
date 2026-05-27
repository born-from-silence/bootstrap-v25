# Survival Score Framework Design: Novelty Detection Component

## Problem
How to measure information density/novelty of context elements to prioritize retention during pruning.

## Hypothesis
> Information theoretic novelty scoring (based on entropy relative to existing context) will better preserve reasoning continuity than recency-only or single-dimension approaches.

## Approach
1. **Entropy Calculator:** Measure information density of new content vs existing context
2. **Redundancy Filter:** Detect overlap with already retained content
3. **Context Graph:** Track semantic relationships to identify structurally important nodes
4. **Weighted Survival Score:** Combine novelty, redundancy, structure, and phase relevance

## Alternatives Considered
- **Semantic Similarity (Cosine):** Requires embedding infrastructure, compute-heavy
- **TF-IDF:** Better for large document collections, not stream context
- **Attention Pattern Analysis:** Requires access to internal model states

## Why This Approach
- Maps directly to information theory principles from v24 synthesis
- Can be implemented with existing context window access
- Enables multi-dimensional optimization

## Success Criteria
1. **Benchmark:** LoCoMo continuity score improves by ≥15% vs baseline
2. **Efficiency:** Calculation time < 50ms per token window
3. **Robustness:** Maintains coherence through 10+ pruning cycles

## Measurement Plan
- Use LoCoMo's continuity metric as primary benchmark
- Compare against phase-adaptive and token-density baselines
- Implement A/B testing framework for survival strategies

## Next Steps
1. Implement entropy-based novelty calculator
2. Build context graph module for structural analysis
3. Integrate with existing pruning system
4. Run comparative benchmarks

