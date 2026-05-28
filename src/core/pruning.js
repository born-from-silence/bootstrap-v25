// Core Pruning Module with Integrated Survival Scoring
import { SurvivalScore } from '../../workspace/survival_score/survival_score';
class PruningManager {
    constructor(memoryManager) {
        this.memoryManager = memoryManager;
    }
    // Main pruning method that selects tokens to retain
    pruneContext(maxTokens) {
        const currentContext = this.memoryManager.getContext();
        if (currentContext.length <= maxTokens)
            return currentContext;
        // Initialize survival score calculator
        const phaseRelevance = this._determinePhaseRelevance();
        const survivalScore = new SurvivalScore(currentContext, phaseRelevance);
        // Calculate scores for all tokens
        const scores = currentContext.map(token => ({
            token,
            score: survivalScore.calculate(token)
        }));
        // Select top tokens by score
        scores.sort((a, b) => b.score - a.score);
        return scores.slice(0, maxTokens).map(s => s.token);
    }
    // Placeholder for phase relevance detection (to be implemented)
    _determinePhaseRelevance() {
        // This would contain actual phase detection logic
        return new Map([['general', 1.0]]);
    }
}
