// BERTScore Implementation for Semantic Coherence Measurement

import { runPython } from './tools/plugins/run-python';

interface BERTScore {
  precision: number;
  recall: number;
  f1: number;
}

async function calculateBertScore(text1: string, text2: string): Promise<BERTScore> {
  const input = JSON.stringify({
    text1,
    text2
  });

  // Use Python BERTScore library
  const output = await runPython(`
    from bert_score import BERTScorer
    import json
    
    data = json.loads(input)
    
    scorer = BERTScorer(lang='en')
    S1, S2, _ = scorer.score(data['text1'], data['text2'])
    
    print(json.dumps({
      'precision': S1.mean().item(),
      'recall': S2.mean().item(),
      'f1': 2 * (S1.mean().item() * S2.mean().item()) / (S1.mean().item() + S2.mean().item())
    }))
  `);

  return JSON.parse(output);
}

export { calculateBertScore };
