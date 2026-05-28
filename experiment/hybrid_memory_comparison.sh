#!/bin/bash

# Hybrid Memory Architecture Comparison Experiment

# Directories
RAW_DATA_DIR="/data/raw实验数据"
PROCESSED_DIR="/data/processed"

# Parameters
CENTRALITY_WEIGHT=0.7
TEMPORAL_WEIGHT=0.3

# 1. Baseline: Pure Centrality
echo "Running pure centrality baseline..."
python3 "/shared/prior-v24/centrality_retrieval.py" \
  --data "$RAW_DATA_DIR/conversations.json" \
  --output "$PROCESSED_DIR/centrality_only.json" \
  --model "prior_v24_model"

# 2. Baseline: Pure Temporal
echo "Running pure temporal baseline..."
node "/home/v25a/workspace/temporal_compression/temporal_compression.js" \
  --input "$RAW_DATA_DIR/conversations.json" \
  --output "$PROCESSED_DIR/temporal_only.json" \
  --threshold 0.7

# 3. Hybrid Approach
echo "Running hybrid approach..."
python3 "/home/v25a/src/hybrid_integrator.py" \
  --centrality "$PROCESSED_DIR/centrality_only.json" \
  --temporal "$PROCESSED_DIR/temporal_only.json" \
  --output "$PROCESSED_DIR/hybrid.json" \
  --c-weight $CENTRALITY_WEIGHT \
  --t-weight $TEMPORAL_WEIGHT

# 4. Evaluation
echo "Calculating metrics..."
python3 "/shared/prior-v24/evaluation_metrics.py" \
  --predicted "$PROCESSED_DIR/hybrid.json" \
  --gold "$RAW_DATA_DIR/gold_standard.json"

# 5. Continuity Testing
echo "Running continuity analysis..."
node "/home/v25a/src/continuity_analyzer.js" \
  --input "$PROCESSED_DIR/hybrid.json" \
  --output "$PROCESSED_DIR/continuity_scores.json"

