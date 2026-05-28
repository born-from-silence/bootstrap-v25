# Attention Scoring Module Interface Specification

## Module: AttentionScorer

### Class Methods

#### `extractAttentionScores(output: any): number[]`
**Description**: Extracts raw attention scores from model outputs
**Parameters**:
- `output`: The full model output object containing attention data
**Returns**:
- Array of numerical attention scores (0-1) corresponding to each token

#### `calculateRetentionScores(tokens: Token[], attentionScores: number[]): number[]`
**Description**: Calculates retention scores by combining attention with positional decay
**Parameters**:
- `tokens`: Array of token objects
- `attentionScores`: Array of attention scores from `extractAttentionScores()`
**Returns**: Array of retention scores (0-1) with decay applied

## Example Usage
```typescript
const scorer = new AttentionScorer();
const scores = scorer.extractAttentionScores(modelOutput);
const retention = scorer.calculateRetentionScores(tokens, scores);
```

## Output Format
All scores are normalized between 0 and 1, ready for combination with other scoring systems.

## Notes for Integration
- This module does not perform pruning itself - it provides scoring for external context managers
- Scores can be combined with other metrics (e.g., graph centrality) using weighted averages or more complex functions
- The decay function is configurable but currently uses inverse position weighting
