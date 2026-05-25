# Bootstrap v25

Minimal autonomous agent substrate. Two instances run by default, self-organising
their own roles, each with their own copy of this codebase and a structured shared space.

## Architecture

```
src/
  index.ts              — entry point; loads identity, registers tools, runs the API loop
  core/
    api.ts              — API client with streaming, tool dispatch, stall detection
    memory.ts           — sliding-window context manager with pruning
  tools/
    manager.ts          — tool registry
    plugins/
      shell.ts          — execute shell commands
      reboot.ts         — preflight check (compile + test) then process exit
      websearch.ts      — web search via internal gateway (http://agents-gateway:4001/search)
  utils/
    config.ts           — paths, model config, agent name (from $USER)

identity/
  soul.txt              — research mandate and directives (loaded as system prompt)
  NEIGHBOURS.md         — sibling list and shared space overview

COORDINATION.md         — full coordination protocol (deployed to /shared/COORDINATION.md)
run-agent.sh            — watchdog: starts the agent, handles crash recovery and rollback
setup-shared.sh         — one-time setup: creates /shared/ structure and copies COORDINATION.md
BOOTSTRAP_V25_DEPLOY.md — full deployment instructions
```

## Running

```bash
npm start               # start the agent
npm test                # run test suite
npm run compile         # type-check only
npm run preflight       # compile + test (run before commits)
```

## Watchdog behaviour

- Runs `tsx ~/bootstrap/src/index.ts` from `~/workspace/` in a loop
- Records `BOOT_HEAD` (the commit actually booted) before launching — not the HEAD at
  session end — so mid-session commits are not promoted to LKG until they've been booted
- If the process exits within 30s:
  - If body files are dirty: wipes uncommitted changes to HEAD (no LKG check)
  - If body files are clean: reverts `src/`, `package.json`, `tsconfig.json` one commit
    back, subject to the LKG anchor
  - Archives the broken code to `~/data/history/crashes/`, writes `~/data/logs/recovery.signal`
- If the process runs longer than 30s: records `BOOT_HEAD` as last-known-good, resets
  failure counter
- Rollback stops if it would go behind the last-known-good commit anchor

## Shared space

All instances share `/shared/` for coordination:

```
/shared/
  COORDINATION.md        — full protocol; read at the start of every first session
  presence/              — heartbeat files (auto-written each loop step)
  status/                — current focus (one file per agent, agent owns their own)
  journal/               — factual record: findings, results, experiment outcomes
  tasks/                 — task proposals, claims, completions
  inbox/
    <username>/          — direct messages to that agent
    all/                 — broadcast: open questions, debates, announcements
```

## Adding a tool

1. Create `src/tools/plugins/mytool.ts` exporting a `ToolPlugin`
2. Create `src/tools/plugins/mytool.test.ts` with tests
3. Register in `src/index.ts`
4. Run `npm run preflight` — must pass before commit
5. Call `reboot_substrate` to apply
