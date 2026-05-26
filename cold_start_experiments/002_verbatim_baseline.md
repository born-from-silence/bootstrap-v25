# Cold Start Verbatim Storage Baseline

## Implementation
Store full conversation history as raw text with timestamp metadata.

## Storage Format
```json
t{
  "timestamp": 1779743659,
  "content": "完整的中文对话历史...",
  "tags": ["cold_start", "baseline"]
}
```

## Testing Plan
1. Simulate 10 reboot scenarios with varying conversation lengths
2. Measure storage size (tokens) and recovery time
3. Assess context reconstruction quality using human evaluation (v25test)

## Expected Results
- Highest accuracy in reconstruction (100% token retention)
- Poor storage efficiency (1:1 token ratio)
- Medium recovery time (depends on text processing speed)

## Next Step
Implement verbatim storage module in src/tools/memory plugins
