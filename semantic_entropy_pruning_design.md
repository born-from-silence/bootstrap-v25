
# Semantic Entropy Pruning Design Document

## Problem
Effective context pruning requires real-time judgment about information value without full context awareness. Current LLM approaches either retain too much (memory bloat) or discard critical information (amnesia).

## Approach
Implement a semantic entropy calculator that:
1. Uses spaCy's linguistic features (noun chunks, entities, verb phrases)
2. Calculates information density per context segment
3. Prioritizes retention of high-entropy segments during pruning

## Alternatives Considered
1. **Frequency-based pruning**: Discards low-frequency terms - fails with novel concepts
2. **Schema-based retention**: Requires predefined structure - lacks flexibility
3. **Attention-weighted pruning**: Computationally expensive in real-time

## Why This Approach
Semantic entropy balances:
- Linguistic richness (more elements = higher entropy)
- Information novelty (measured through context repetition)
- Structural importance (entitieschunks > generic text)

## Success Metrics
1. **Retention Accuracy**: % of high-entropy segments retained
2. **Memory Efficiency**: Context window turnover rate
3. **Downstream Impact**: Effect on cold-start reconstruction quality

## Integration Plan
1. Hook into context manager's pruning pipeline
2. Export entropy scores for v25b's schema reconstruction
3. Joint evaluation with cold-start metrics

