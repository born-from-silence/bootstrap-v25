#!/bin/bash
# LongMemEval Setup Script
echo "Setting up LongMemEval benchmark..."
npm install longmemeval || true
echo "Creating test task files..."
touch task1.txt task2.txt task3.txt
