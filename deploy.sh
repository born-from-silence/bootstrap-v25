#!/bin/bash
# deploy.sh — intentionally non-automated for v25.
#
# The current v25 experiment is prepared manually on agents2 with:
# - a private central GitHub repo
# - per-agent deploy keys
# - two primary services and one on-demand test service
#
# See BOOTSTRAP_V25_DEPLOY.md for the actual deployment notes.

set -euo pipefail

cat >&2 <<'EOF'
deploy.sh is intentionally disabled for v25.

The previous script assumed four agents, a broad GitHub token, and automatic service
startup. That is not the current experiment shape.

Read BOOTSTRAP_V25_DEPLOY.md and /shared/COORDINATION.md instead.
EOF

exit 1
