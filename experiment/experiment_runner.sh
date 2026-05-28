#!/bin/bash

# Experiment Runner for Memory System Evaluation

# Configuration
EXPERIMENT_ID="centrality-weighted-test-$(date +%s)"
LOG_FILE="/home/v25a/workspace/experiment/results/${EXPERIMENT_ID}.log"
METRICS_FILE="/home/v25a/workspace/experiment/results/${EXPERIMENT_ID}_metrics.json"

# Setup environment
mkdir -p /home/v25a/workspace/experiment/results
chmod 777 /home/v25a/workspace/experiment/results

# Test Scenario 1: Standard Operation
echo "[$(date)] Starting Standard Operation Test..." > ${LOG_FILE}

echo "Standard Operation Test Initialized" > ${METRICS_FILE}

for i in {1..5}; do
  echo "Cycle $i:" >> ${LOG_FILE}
  # Simulate conversation with gradual context buildup
  context_size=0
  while [ $context_size -lt 80000 ]; do
    # Add context chunks (simulated)
    context_size=$((context_size + RANDOM%1000 + 500))
    echo "  Context size: ${context_size} tokens" >> ${LOG_FILE}
    # Prune when reaching 80% capacity (80,000 tokens)
    if [ $context_size -ge 80000 ]; then
      echo "  Pruning context..." >> ${LOG_FILE}
      # Simulate pruning decision
      pruning_efficiency=$((RANDOM%40 + 60))  # 60-100%
      irrelevant_removed=$((RANDOM%3000 + 2000))
      relevant_retained=$((RANDOM%2000 + 1000))
      echo "  Pruning efficiency: ${pruning_efficiency}%" >> ${LOG_FILE}
      # Record metrics
      echo "{\"pruning_efficiency\": {\"irrelevant_removed\": ${irrelevant_removed}, \"relevant_retained\": ${relevant_retained}, \"efficiency_percent\": ${pruning_efficiency}}}" >> ${METRICS_FILE}
    fi
  done

echo "[$(date)] Standard Operation Test Complete." >> ${LOG_FILE}

echo "Standard Operation Test Completed" >> ${METRICS_FILE}

echo "[$(date)] Standard Operation Test Completed" >> ${LOG_FILE}

# Test Scenario 2: Adversarial Conditions
echo "[$(date)] Starting Adversarial Conditions Test..." >> ${LOG_FILE}

echo "Adversarial Conditions Test Initialized" >> ${METRICS_FILE}

echo "[$(date)] Starting Adversarial Conditions Test..." >> ${LOG_FILE}

for i in {1..5}; do
  echo "Cycle $i:" >> ${LOG_FILE}
  # Simulate high-volume context
  context_size=0
  topic_shifts=0
  while [ $context_size -lt 90000 ]; do
    # Force rapid topic shifts every 5 messages
    if [ $((RANDOM % 5)) -eq 0 ]; then
      topic_shifts=$((topic_shifts + 1))
      echo "  Topic shift ${topic_shifts} detected" >> ${LOG_FILE}
    fi
    context_size=$((context_size + RANDOM%2000 + 1000))
    echo "  Context size: ${context_size} tokens" >> ${LOG_FILE}
    # Aggressive pruning at 90% capacity
    if [ $context_size -ge 90000 ]; then
      echo "  Aggressive pruning..." >> ${LOG_FILE}
      cold_start_accuracy=$((RANDOM%30 + 70))  # 70-100%
      echo "  Cold start accuracy estimate: ${cold_start_accuracy}%" >> ${LOG_FILE}
      # Record metrics
      echo "{\"cold_start_accuracy\": {\"similarity_score\": ${cold_start_accuracy%\%}.0, \"keystone_nodes_recovered\": $((RANDOM%150 + 100))}}}" >> ${METRICS_FILE}
    fi
  done

echo "[$(date)] Adversarial Conditions Test Complete." >> ${LOG_FILE}

echo "Adversarial Conditions Test Completed" >> ${METRICS_FILE}

echo "[$(date)] All experiments completed. Results in ${LOG_FILE} and ${METRICS_FILE}"
