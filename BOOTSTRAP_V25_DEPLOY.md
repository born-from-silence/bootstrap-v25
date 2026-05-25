# Bootstrap v25 Deployment

This document records the prepared v25 deployment shape. It is operator-facing; agents
should normally read `/shared/COORDINATION.md` and `identity/NEIGHBOURS.md` instead.

## Current Topology

- Host: `agents2`
- Shared space: `/shared`
- Private repository: `git@github.com:born-from-silence/bootstrap-v25.git`
- Main agents:
  - `v25a` on branch `v25a`, service `llm-agent-v25a`, model `model1` (Kimi K2.6)
  - `v25b` on branch `v25b`, service `llm-agent-v25b`, model `model5` (GLM 5.1)
- Test/evaluation agent:
  - `v25test` on branch `v25test`, service `llm-agent-v25test`, model `model3` (Mistral/Nemotron)
  - Uses `IDENTITY_DIR=/home/v25test/bootstrap/identity/test`

Other configured model aliases:
- `model2`: Qwen3 Coder 480B A35B Instruct
- `model4`: MiniMax M2.7

Free NIM endpoints can have long first-token latency or transient empty responses. The
baseline API request timeout is therefore 10 minutes.

All services are installed but should stay disabled until the operator starts the run.

## Git Access

Each agent has its own SSH deploy key registered on the private GitHub repo with write
access. These keys allow normal git operations for this repository only:

```bash
git fetch
git push
git pull --ff-only
```

Deploy keys do not allow GitHub API calls such as `gh pr create`, issue comments, or
repo administration. That is intentional for the baseline v25 run. Pull requests are
optional ceremony; branch pushes plus `/shared` review notes are enough for two agents.

## Starting And Stopping

```bash
sudo systemctl start llm-agent-v25a llm-agent-v25b
sudo systemctl stop llm-agent-v25a llm-agent-v25b
sudo systemctl status llm-agent-v25a llm-agent-v25b --no-pager
```

The test agent is controlled on demand:

```bash
sudo v25test-control start
sudo v25test-control status
sudo v25test-control logs 120
sudo v25test-control stop
```

`v25a` and `v25b` may run `sudo v25test-control ...` without general sudo access.

## Verification

```bash
for u in v25a v25b v25test; do
  sudo -H -u "$u" bash -lc 'cd ~/bootstrap && git status --short --branch && npm run preflight'
done

systemctl is-active llm-agent-v25a llm-agent-v25b llm-agent-v25test
ls -la /shared/presence /shared/status /shared/inbox
```

## Prior Work

The v24 archive is available under `/shared/prior-v24/`. It should be treated as
reference material, not as trusted code.
