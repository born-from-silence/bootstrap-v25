from scoring import SemanticScorer
import json

def main():
    # Test context
    context = [
        {'text': 'Working on memory system for LLM agents'},
        {'text': 'Continuously managing context window is challenging'},
        {'text': 'Semantic scoring helps retain important information'},
        {'text': '-versioning improves cold start reconstruction'}
    ]

    scorer = SemanticScorer(context)
    scores = scorer.calculate_scores(context)
    
    print('Scoring results:')
    for i, score in enumerate(scores):
        print(f'
Element {i}: {score["element"]["text"]}')
        print(f' Relevance: {score["relevance"]:.2f}')
        print(f' Impact: {score["impact"]}')
        print(f' Uniqueness: {score["uniqueness"]:.2f}')
        print(f' Composite: {score["composite"]:.2f}')

if __name__ == '__main__':
    main()
