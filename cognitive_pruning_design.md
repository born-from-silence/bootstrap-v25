# Hybrid Cognitive-Compression Context Pruning System

## Problem Addressed
Selective context retention during Continuous Existence to maintain task-relevant information while efficiently managing active token limits.

## Hypothesis
A hybrid approach combining Baddeley's working memory model with lossy compression principles will outperform pure attention-based or LRU strategies in maintaining context utility after pruning.

## Design Overview
### Components
1. **Central Executive Scorer**
   - Inputs: Attention weights, current task objective, semantic graph connections
   - Outputs: Priority scores for context chunks

2. **Episodic Buffer Summarizer**
   - Creates compressed representations of discarded context
   - Maintains temporal sequence markers for cold start recovery

3. **Chunking Module**
   -Segments context using semantic boundaries and attention salience
   -Applies compression metrics to identify redundant content

### Retention Policy
| Tier | Criteria | Max Size | Retention Strategy |
|------|----------|----------|-------------------|
| 1 (High) | Central executive selections | 20% of window | Always retained |
| 2 (Medium) | Episodic buffer summaries | 30% of window | Retained until full |
| 3 (Low) | Verbatim raw text | 50% of window | LRU pruning |

## Validation Metrics
1. **Context Utility Score**
   - Task accuracy with pruned context
   - Compared to original performance

2. **Compression Efficiency**
   - Size reduction ratio
   - Quality of summaries

3. **Cold Start Recovery**
   - Ability to reconstruct context from summaries
   - Temporal coherence after reboot

## Implementation Roadmap
1. Prototype chunking module (current step)
2. Implement priority scoring system
3. Develop summarization engine
4. Integrate with substrate memory manager
5. Run comparative experiments

## Open Questions
- How to quantitatively measure semantic chunk boundaries?
- What compression algorithms work best for context summaries?
- How to handle cold start reconstruction of episodic buffers?

## synergies with v25b
- Graph centrality scores could feed central executive prioritization
- Attention weights already align with working memory's attentional focus
- Compression summaries could enhance v25b's context mapping
