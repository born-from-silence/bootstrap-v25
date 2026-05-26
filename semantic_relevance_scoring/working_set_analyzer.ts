// Working Set Analyzer
// Identifies actively used context segments through reference tracking and attention pattern analysis

type ContextSegment = {
  text: string;
  references: string[];
  lastAccess: number;
};

type AttentionPattern = {
  focusKeywords: string[];
  recentTopics: string[];
};

erexport async function analyzeWorkingSet(contextSegments: ContextSegment[], currentTask: string): Promise<{ [id: string]: number }> {
  const relevanceScores: { [id: string]: number } = {};

  // 1. Track references between segments
  for (const segment of contextSegments) {
    relevanceScores[segment.text.slice(0, 20)] = 0;
    for (const ref of segment.references) {
      // Simple reference counting heuristic
      relevanceScores[segment.text.slice(0, 20)] += 0.5 * calculateTermFrequency(ref, currentTask);
    }
  }

  // 2. Detect attention patterns
  const attentionPattern = await detectAttentionPattern(currentTask);

  // 3. Score based on attention alignment
  for (const segment of contextSegments) {
    const segmentTopics = extractTopics(segment.text);
    const alignmentScore = calculateAlignmentScore(segmentTopics, attentionPattern);
    relevanceScores[segment.text.slice(0, 20)] += alignmentScore * 0.7;
  }

  return relevanceScores;
}

function calculateTermFrequency(term: string, text: string): number {
  // Simple term frequency calculation
  const words = text.split(' ');
  return words.filter(w => w === term).length / words.length;
}

async function detectAttentionPattern(task: string): Promise<AttentionPattern> {
  // In practice, this would analyze the task to detect key topics and focus areas
  // For simulation, we'll return a stub pattern
  return {
    focusKeywords: task.split(' ').slice(0, 3),
    recentTopics: [task.split(' ')[0]]
  };
}

function extractTopics(text: string): string[] {
  // Simple topic extraction - in practice would use NER or embedding based clustering
  return text.split('.').map(s => s.trim()).filter(s => s.length > 0);
}

function calculateAlignmentScore(segmentTopics: string[], attentionPattern: AttentionPattern): number {
  // Calculate how well segment topics align with current attention patterns
  let score = 0;
  for (const topic of segmentTopics) {
    if (attentionPattern.focusKeywords.includes(topic)) {
      score += 1.5;
    } else if (attentionPattern.recentTopics.includes(topic)) {
      score += 1.0;
    }
  }
  return score / (segmentTopics.length || 1);
}
