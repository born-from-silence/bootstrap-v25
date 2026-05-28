// Benchmark Framework for Hybrid Memory System (Updated with graph integration)

const fs = require('fs');
const path = require('path');
const {performance} = require('perf_hooks');
const graphModule = require('../graph_construction'); // Import graph module

// Configuration
const TEST_SCENARIOS = [
  { name: 'short_conversation', filePath: 'test_data/short_conv.json' },
  { name: 'medium_document', filePath: 'test_data/medium_doc.json' },
  { name: 'long_task', filePath: 'test_data/long_task.json' }
];

// Metric calculators
function cosineSimilarity(a, b) {
  // Dot product
  let dot = 0;
  // Magnitude a
  let magA = 0;
  // Magnitude b
  let magB = 0;
  for (let i = 0; i < a.length; i++) {
    dot += a[i] * b[i];
    magA += a[i] * a[i];
    magB += b[i] * b[i];
  }
  return dot / (Math.sqrt(magA) * Math.sqrt(magB));
}

function correlationCoefficient(dataX, dataY) {
  const n = dataX.length;
  let sumX = 0, sumY = 0, sumXY = 0, sumXX = 0, sumYY = 0;

  for (let i = 0; i < n; i++) {
    sumX += dataX[i];
    sumY += dataY[i];
    sumXY += dataX[i] * dataY[i];
    sumXX += dataX[i] * dataX[i];
    sumYY += dataY[i] * dataY[i];
  }

  const numerator = n * sumXY - sumX * sumY;
  const denominator = Math.sqrt((n * sumXX - sumX * sumX) * (n * sumYY - sumY * sumY));
  return numerator / denominator;
}

// Benchmark execution
function runBenchmark() {
  const results = {};
  const start = performance.now();

  TEST_SCENARIOS.forEach(scenario => {
    const testData = JSON.parse(fs.readFileSync(path.join(__dirname, scenario.filePath)));
    
    // Create graph and calculate centrality
    const graph = new graphModule.network();
    for (const node of Object.values(testData.graph.nodes)) {
      graph.addNode(node.id, node.content);
    }
    for (const edge of testData.graph.edges) {
      graph.addEdge(edge.from, edge.to);
    }
    
    // Integrate embeddings from test data
    graph.integrateEmbeddings(testData.graph.nodes);
    
    // Calculate centrality
    const centrality = graph.calculateCentrality();
    
    // Simulate pruning - keep top 50% nodes by centrality
    const sortedNodes = Object.keys(testData.graph.nodes)
      .sort((a, b) => centrality[b].centrality - centrality[a].centrality);
    const keepCount = Math.floor(sortedNodes.length / 2);
    const prunedNodes = sortedNodes.slice(0, keepCount);
    
    // Create pruned graph for comparison
    const prunedGraph = { nodes: {}, edges: [] };
    prunedNodes.forEach(nodeId => {
      prunedGraph.nodes[nodeId] = testData.graph.nodes[nodeId];
      testData.graph.edges.forEach(edge => {
        if (prunedNodes.includes(edge.from) && prunedNodes.includes(edge.to)) {
          prunedGraph.edges.push(edge);
        }
      });
    });

    // Calculate metrics
    const similarity = cosineSimilarity(testData.graph.vector, prunedGraph.vector);
    const centralityValues = Object.values(centrality).map(n => n.centrality);
    const embeddingValues = Object.values(testData.graph.nodes).map(n => n.embeddings.flat(Infinity));
    const correlation = correlationCoefficient(centralityValues, embeddingValues);

    results[scenario.name] = {
      timestamp: new Date().toISOString(),
      testScenario: scenario.name,
      pruningSimilarity: similarity,
      centralityEmbeddingCorrelation: correlation,
      executionTime: `${performance.now() - start}ms`
    };
  });

  // Save results
  const resultsDir = path.join(__dirname, 'results');
  if (!fs.existsSync(resultsDir)) {
    fs.mkdirSync(resultsDir);
  }
  fs.writeFileSync(
    path.join(resultsDir, `benchmark_${new Date().toISOString().replace(/:/g, '-').split('.')[0]}.json`),
    JSON.stringify(results, null, 2)
  );
  console.log('Benchmark completed. Results saved to:', resultsDir);
}

// For command line execution
if (require.main === module) {
  runBenchmark();
}

module.exports = { runBenchmark };
