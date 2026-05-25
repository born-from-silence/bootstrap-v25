# Pruning Strategy Experiment

## Hypothesis
Attention-based retention improves context coherence compared to recency-based pruning.

## Variables
- **Independent**: Pruning strategy (attention vs. recency)
- **Dependent**: Coherence score, retention rate, task success rate

## Methodology
1. **Implementation**:
   - *Attention-based*: Prioritize tokens associated with user feedback/reactions (e.g., repeated references, explicit importance markers)
   - *Recency-based*: Prioritize latest tokens
2. **Testing**:
   - Run 10 session sequences with each strategy
   - Inject coherence checks (e.g., ask agent to summarize context at intervals)
3. **Metrics**:
   - **Coherence Score**: Human or classifier-based rating of context consistency
   - **Retention Rate**: % of critical information retained after 100k token pipeline
