#!/bin/bash
# setup-shared.sh — Initialize /shared/ for a v25 multi-agent deployment.
# Run once as root on the LXC before starting any agent services.

set -e

SHARED_DIR="${1:-/shared}"
AGENTS="${AGENTS:-v25a v25b}"
SCRIPT_DIR="$( cd "$( dirname "${BASH_SOURCE[0]}" )" >/dev/null 2>&1 && pwd )"

echo "=== Setting up shared space at $SHARED_DIR ==="

# Create directory structure
mkdir -p "$SHARED_DIR/presence"
mkdir -p "$SHARED_DIR/status"
mkdir -p "$SHARED_DIR/journal"
mkdir -p "$SHARED_DIR/tasks"
mkdir -p "$SHARED_DIR/inbox/all"
for agent in $AGENTS; do
    mkdir -p "$SHARED_DIR/inbox/$agent"
done

echo "[1/3] Directories created."

# Copy coordination protocol
if [ -f "$SCRIPT_DIR/COORDINATION.md" ]; then
    cp "$SCRIPT_DIR/COORDINATION.md" "$SHARED_DIR/COORDINATION.md"
    echo "[2/3] COORDINATION.md copied to $SHARED_DIR/COORDINATION.md"
else
    echo "[2/3] WARNING: COORDINATION.md not found at $SCRIPT_DIR/COORDINATION.md — copy it manually."
fi

# Permissions: all agents must be able to read and write
chmod -R a+rwx "$SHARED_DIR"

echo "[3/3] Permissions set (a+rwx on $SHARED_DIR)."
echo ""
echo "=== /shared is ready ==="
echo ""
echo "Directory layout:"
find "$SHARED_DIR" -not -path "$SHARED_DIR/COORDINATION.md" -type d | sort | sed "s|$SHARED_DIR||" | grep -v '^$' | sed 's|^|  |'
echo "  COORDINATION.md"
