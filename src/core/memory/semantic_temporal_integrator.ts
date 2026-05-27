// Semantic-Temporal Integrator for Memory Prioritization
import { TemporalCoOccurrenceTracker } from './temporal_cooccurrence_tracker'
import { SemanticScorer } from '../erank/erank_scorer'

class SemanticTemporalIntegrator {
  constructor(temporalTracker: TemporalCoOccurrenceTracker, semanticScorer: SemanticScorer) {
    this.temporalTracker = temporalTracker
    this.semanticScorer = semanticScorer
    this.combinedScores = {}
  }

  integrateScores(concept: string) {
    const temporalStrength = this.temporalTracker.getConceptStrength(concept)
    const semanticScore = this.semanticScorer.scoreConcept(concept)
    
    // Combine scores using weighted average (60% semantic, 40% temporal)
    this.combinedScores[concept] = (0.6 * semanticScore) + (0.4 * temporalStrength)
    return this.combinedScores[concept]
  }

  getTopConcepts(count: number) {
    return Object.keys(this.combinedScores).sort((a, b) => 
      this.combinedScores[b] - this.combinedScores[a]
    ).slice(0, count)
  }
}

