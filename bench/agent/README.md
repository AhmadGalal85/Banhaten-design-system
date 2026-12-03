# Agent benchmark

Measures whether a coding agent builds better screens with Banhaten's agent
layer than without it. Claude Code gets the same ten screen requests in two
setups. Each run is scored the same way.

| Setup | What the agent has |
|---|---|
| `aided` | Every component in `src/components/ui`, `.banhaten/USAGE.md` pulled in by the `AGENTS.md` and `CLAUDE.md` pointers `banhaten init` writes, the `banhaten` package (search, docs, view, doctor), and the MCP server |
| `bare` | The same component files and styles, with no usage rules, CLI, MCP or docs |

Comparing the same components with and without the agent layer shows what the
layer itself adds. A comparison against shadcn or plain Tailwind can be added
later as a third setup.

## Tasks

`tasks.json` holds ten product requests: settings, invoices (English and
Arabic), sign-in, analytics dashboard, room booking, an Arabic employee
profile, team members with a destructive confirm, an AI chat, and an app shell
with an empty state. No request names a component, so picking the right parts
is part of the test. Each task lists the traps it sets.

## Scoring

`score.mjs` checks each run in its own copy of the app:

- **Lint** (`lib/lint.mjs`) parses the screen files with the TypeScript compiler
  and counts `raw-color`, `raw-length`, `rtl-unsafe`, `native-element`,
  `lookalike`, `mixed-control-size` and `missing-label`. Token references like
  `gap-[var(--bh-space-md-8)]` and width utilities are allowed.
- **Doctor**: `banhaten doctor` source rules on `src/screens` (geometry
  overrides on controls, removed variants, deprecated props). Setup rules are
  ignored, so the bare setup isn't penalised for having no USAGE.md.
- **Typecheck**: `tsc --noEmit`. **Build**: `vite build`.
- **Render**: headless Chromium at 1440 × 900 takes a full-page screenshot and
  records page errors, blank screens, horizontal overflow and, for Arabic
  tasks, the share of Arabic text laid out right to left.
- **Scope**: files changed outside `src/screens`.
- **Agent**: cost, turns, time, and whether it used the MCP server, the CLI and
  `doctor`.

`report.mjs` writes `report.md` (tables by setup and by task, plus the most
common findings), `report.json`, and `contact.html` (screenshots side by side).

## Running it

You need Claude Code signed in (`claude auth login`) or `ANTHROPIC_API_KEY`
set. Runs live in `../banhaten-agent-bench` next to this repository (override
with `BANHATEN_BENCH_DIR`), so the agent never sees this repository.

```powershell
node bench/agent/setup.mjs
```

```powershell
node bench/agent/run.mjs --batch pilot --tasks sign-in,invoices-list-ar --repeats 1
```

```powershell
node bench/agent/score.mjs --batch pilot
```

```powershell
node bench/agent/report.mjs --batch pilot
```

`setup.mjs` packs this working tree with `npm pack`, so the aided setup tests
exactly what would ship. Re-run it with `--fresh` after changing components,
USAGE.md, doctor or the MCP server.

`run.mjs` options: `--tasks`, `--conditions`, `--repeats`, `--concurrency`,
`--model`, `--effort`, `--budget` (USD per run, default 5), `--timeout`
(minutes, default 25), `--claude <path>`, `--force`, `--dry-run`. Finished runs
are skipped, so an interrupted batch can be resumed.

The agent runs headless with `acceptEdits`, user settings and other MCP servers
switched off, web tools denied, and only `npx tsc` (plus `npx banhaten` in the
aided setup) allowed in the shell. Anything else that would ask for permission
is denied.

A full batch (10 tasks × 2 setups × 3 repeats = 60 runs) is the smallest that
gives a number worth quoting. Start with a pilot of a few tasks to check cost
and time per run.
