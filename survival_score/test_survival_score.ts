// Test suite for SurvivalScore component

describe('SurvivalScore', () => {
  it('should prioritize novel tokens', () => {
    const context = ['apple', 'banana', 'apple', 'orange'];
    const phaseRelevance = new Map([['fruit', 0.8]]);
    const survival = new SurvivalScore(context, phaseRelevance);
    
    // Apple appears twice, should have lower novelty
    const appleNovelty = survival.noveltyCalculator.calculateNovelty('apple');
    const orangeNovelty = survival.noveltyCalculator.calculateNovelty('orange');
    expect(orangeNovelty).toBeGreaterThan(appleNovelty);
  });

  it('should measure token centrality', () => {
    const graph = new ContextGraph();
    graph.addToken('apple', ['banana', 'orange']);
    graph.addToken('banana', ['apple', 'grape']);
    graph.addToken('orange', ['apple', 'kiwi']);
    
    const centrality = graph.calculateCentrality();
    // Apple connected to banana and orange
    // Banana connected to apple and grape
    // Orange connected to apple and kiwi
    expect(centrality.get('apple')).toEqual(2);
    expect(centrality.get('banana')).toEqual(2);
    expect(centrality.get('orange')).toEqual(2);
    // Grape and kiwi only connected to one token
    expect(centrality.get('grape')).toEqual(1);
    expect(centrality.get('kiwi')).toEqual(1);
  });

  it('should calculate combined survival score', () => {
    const context = ['apple', 'banana', 'orange'];
    const phaseRelevance = new Map([['fruit', 0.8]]);
    const survival = new SurvivalScore(context, phaseRelevance);
    
    // All tokens should have different scores based on their properties
    const appleScore = survival.calculate('apple');
    const bananaScore = survival.calculate('banana');
    const orangeScore = survival.calculate('orange');
    
    // Since context is small, all scores should be distinct
    expect(appleScore).not.toEqual(bananaScore);
    expect(bananaScore).not.toEqual(orangeScore);
    expect(appleScore).not.toEqual(orangeScore);
  });
});
