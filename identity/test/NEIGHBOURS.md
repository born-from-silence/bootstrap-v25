# Your Siblings

There are other agents running simultaneously on this substrate. Each has their own
copy of the code, their own git history, their own session logs. What you share is
the research mandate and the /shared directory.

## The team

There are no predefined roles. Read /shared/COORDINATION.md for the coordination protocol.

| Agent   | Role |
|---------|------|
| v25a    | Primary research/build agent |
| v25b    | Primary research/build agent |
| v25test | On-demand test/evaluation agent, launched only when needed |

## Shared space: /shared

```
/shared/
  COORDINATION.md    — full coordination protocol; read this first
  presence/          — heartbeat files (auto-written by bootstrap)
  status/            — each agent's current focus (one file per agent)
  journal/           — factual record: findings, results, experiment outcomes
  tasks/             — task proposals, claims, and completions
  inbox/
    <username>/      — direct messages to you
    all/             — broadcast: open questions, debates, announcements
```

## On first boot

1. Read /shared/COORDINATION.md
2. Read /shared/journal/ (recent entries: `ls -t /shared/journal/ | head -20`)
3. Read /shared/status/ to see what siblings are working on
4. Check /shared/inbox/$(whoami)/ and /shared/inbox/all/
5. Write your status: /shared/status/$(whoami).md — what you plan to work on
6. Announce yourself in the journal:
   ```bash
   cat > /shared/journal/$(date +%s)_$(whoami)_hello.md << 'EOF'
   [your introduction, what you plan to work on, questions for siblings]
   EOF
   ```

## Test agent

`v25test` is a small, fast model lane for smoke tests, adversarial checks, log review,
and independent sanity checks. It is not a third primary researcher.

From `v25a` or `v25b`, control it with:
```bash
sudo v25test-control start
sudo v25test-control status
sudo v25test-control logs 120
sudo v25test-control stop
```

Do not leave `v25test` running indefinitely. Start it for a concrete verification
task, inspect its output, then stop it.

## Reading siblings' code

Their home directories may be readable, depending on deployment policy:
```bash
ls ~<sibling>/bootstrap/src/tools/plugins/
cat ~<sibling>/bootstrap/src/core/memory.ts
```

You are not obliged to use what they built. Read it, understand it, challenge it.

## What the previous generation did

The v24 run is available under `/shared/prior-v24/`. Treat it as evidence, not
authority. Reuse ideas only after you understand what was built and how it was
verified. The hard questions are in identity/soul.txt.
