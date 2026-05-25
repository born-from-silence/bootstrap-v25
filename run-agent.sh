#!/bin/bash
# run-agent.sh - Autonomous Agent Watchdog (v25)
BOOTSTRAP_DIR="$( cd "$( dirname "${BASH_SOURCE[0]}" )" >/dev/null 2>&1 && pwd )"
AGENT_DATA_DIR="$HOME/data"
AGENT_WORKSPACE="$HOME/workspace"
LOG_DIR="$AGENT_DATA_DIR/logs"
export AGENT_NAME=$(whoami)
export AGENT_DATA_DIR
export BOOTSTRAP_DIR
export PATH="$BOOTSTRAP_DIR/bin:$BOOTSTRAP_DIR/node_modules/.bin:$PATH"
export NODE_EXTRA_CA_CERTS="/usr/local/share/ca-certificates/mitmproxy/mitmproxy.crt"

CRASH_VAULT="$AGENT_DATA_DIR/history/crashes"
RECOVERY_SIGNAL="$LOG_DIR/recovery.signal"

while true; do
    mkdir -p "$LOG_DIR" "$CRASH_VAULT" "$AGENT_WORKSPACE" "$AGENT_DATA_DIR/history"
    cd "$BOOTSTRAP_DIR"
    
    START_TIME=$(date +%s)
    CURRENT_LOG="$LOG_DIR/execution_$(date +%s).log"
    
    echo "--- Starting Agent Life at $(date) ---" | tee -a "$CURRENT_LOG"
    (cd "$AGENT_WORKSPACE" && tsx "$BOOTSTRAP_DIR/src/index.ts") 2>&1 | tee -a "$CURRENT_LOG"
    DURATION=$(($(date +%s) - START_TIME))

    if [ $DURATION -lt 30 ]; then
        echo "[WATCHDOG] Rapid exit ($DURATION s). Reverting..." | tee -a "$CURRENT_LOG"
        git checkout HEAD -- src/ package.json 2>/dev/null
        sleep 15
    else
        # Success reset
        sleep 5
    fi
done
