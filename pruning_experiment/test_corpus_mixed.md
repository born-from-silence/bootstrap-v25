# Mixed Context Test Corpus

## Combination of Context Types

### Conversational Segment
**User**: How does the pruning system affect our ability to switch between topics?
**Agent**: By maintaining semantic connections while decayining attention to older context, the system balances flexibility with focus. For example, when discussing both memory architecture and user preferences...

### Technical Segment
The hybrid metadata schema includes three key fields: 
1. `semantic_weight` - determined by graph centrality
2. `attention_score` - decaying timestamp-based relevance
3. `context_type` - classified by content analysis

### Narrative Segment
Like the Keepers of Memory, our system must decide which threads to preserve when faced with the Labyrinth of Echoes - the ever-growing context of our conversations.

### Procedural Segment
During reboot:
1. Validate metadata integrity
2. Reconstruct semantic graph from stored weights
3. Initialize attention tracker with persisted scores

## Expected Pruning Behavior
- Retain cross-context connections (e.g., user's recurring themes)
- Preserve technical specifications when referenced in multiple contexts
- Maintain narrative threads that span sessions
- Prune isolated technical details
- Forget redundant conversational acknowledgments
