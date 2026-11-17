# Registry And CLI

Banhaten maintains one authored registry catalog and publishes two compiled
registry shapes.

| Artifact | Purpose |
| --- | --- |
| `registry/catalog/` | Authored base and component-owned contracts plus the intentional publication order. |
| `registry/index.json` | Compiled artifact consumed by the Banhaten CLI. Includes exhaustive module-aware runtime exports, non-exhaustive composition parts, files, examples, dependencies, RTL behavior, and design-system capabilities. |
| `registry.json` | Generated shadcn-compatible export for tools that expect `https://ui.shadcn.com/schema/registry.json`. |

Edit `registry/catalog/components/<id>.json` for a component or
`registry/catalog/base.json` for shared installation metadata, then run
`npm run registry:export` to compile `registry/index.json` and `registry.json`.

`npm run package:check` verifies the actual npm tarball rather than the
worktree: it extracts the archive, derives every required registry source and
example from the packed index, checks byte-for-byte closure, then runs the
packed CLI and installs the full component catalog into a clean project.

Each component groups its exhaustive runtime value API under
`supportedExports`, keyed by the exact registry source module that owns the
installed import path. The release gate resolves those modules with TypeScript
and rejects missing, stale, moved, type-only, or newly unlisted runtime values.
Run `npm run registry:exports` only after reviewing an intentional runtime API
change. The separate `parts` list is ordered component anatomy for examples and
composition; it is deliberately non-exhaustive and every part must resolve to a
supported runtime export.

## Generated Files

Installed files are generated source with receipt-backed ownership hashes. `banhaten add` and `banhaten update` replace a stale file automatically only when its current hash still matches the version Banhaten installed. A locally modified file stops the transaction and remains untouched unless the caller reviews `banhaten diff` and explicitly passes `--force`.

The token stylesheet is generated-owned too. `init`, `add`, and `update` refresh the marked Banhaten token block while preserving CSS outside the block. Local edits inside the marked block receive the same drift protection; place product overrides after the block.

## CLI Commands

```bash
npx banhaten init
npx banhaten add button input select
npx banhaten diff
npx banhaten update button --force
npx banhaten migrate sizes
npx banhaten list --json
npx banhaten search input
npx banhaten docs button
npx banhaten view button
npx banhaten mcp
npx banhaten doctor
```

`doctor` is read-only. It reports installed-version drift, missing or modified
managed files, missing agent guidance, deprecated ambiguous props, local raw
control geometry, and native date/select controls that bypass the registry.

### Migrating control sizes

`banhaten migrate sizes` renames old control `size` values in your source to the
shared size scale (`xs` 28, `sm` 32, `md` 36, `lg` 40, `xl` 48, `2xl` 52). The
old and new names overlap, so an old `size="sm"` still type-checks after
`banhaten update` but renders one step smaller. The command previews by
default; `--write` applies the changes. It takes `--cwd` and `--json` like the
other project commands.

```bash
npx banhaten update
npx banhaten migrate sizes
npx banhaten migrate sizes --write
```

Each value is renamed once, straight from the old name to the new one:

| Component | Old → new |
| --- | --- |
| Button, InputGroupButton, ToolbarButton, ToolbarIconButton, `buttonVariants()`, `toolbarButtonVariants()` | `xs` → `sm`, `sm` → `md`, `lg` → `xl`, `xl` → `2xl`, `icon-2xs` → `icon-xs`, `icon-xs` → `icon-sm`, `icon-sm` → `icon-md`, `icon-lg` → `icon-xl`, `icon-xl` → `icon-2xl`; `default` and `icon` are unchanged |
| ButtonGroup, ButtonGroupItem, ToggleGroup, ToggleGroupItem | `xs` → `sm`, `sm` → `md`, `md` → `lg` |
| Input, Select, SelectTrigger, InputOTP, Autocomplete | `md` → `sm`, `lg` → `md`, `comfortable` → `lg` |
| NativeSelect, InputGroup | `md` → `sm`, `lg` → `md` |
| SkeletonButton | `sm` → `md`, `lg` → `xl`, `xl` → `2xl` |
| Tabs, TabsList | `md` → `lg`, `sm` → `md`, `xs` → `sm`; `comfortable` is unchanged |

What it changes:

- `size="sm"`, `size={"sm"}` and `` size={`sm`} `` on these components, and
  `size: "sm"` inside `buttonVariants({ ... })` and
  `toolbarButtonVariants({ ... })` calls. Only identifiers imported from your
  `aliases.ui` path in `banhaten.config.json` (or a relative import into that
  folder) count, so another library's `Button` is left alone. Renamed and
  namespace imports (`Button as Action`, `UI.Button`) are followed.
- Overridden size tokens in your CSS files: `--bh-button-{2xs,xs,sm,md,lg,xl}-(height|padding-x|padding-y)`
  move one step up, `--bh-button-gap-xs` becomes `--bh-button-gap-sm`,
  `--bh-button-group-{xs,sm,md}-*` become `{sm,md,lg}`, and
  `--bh-input-{md,lg,comfortable}-(height|padding-x)`,
  `--bh-select-trigger-(height|padding-y)-{md,lg,comfortable}` and
  `--bh-input-otp-slot-{md,lg,comfortable}-width` become `{sm,md,lg}`.

What it leaves alone:

- The installed component files in your ui folder (`banhaten update` owns
  them) and the generated token block that `init` and `update` write. If an
  installed component still has the old names, the command says to run
  `banhaten update`.
- Values it cannot read safely. `size={variable}`, conditional sizes, spread
  props that set `size`, `buttonVariants(options)`, the same tokens used in
  class strings in source files, and `data-size="..."` selectors in tests and
  CSS are listed as manual follow-ups with their file and line.

It runs once. After `--write` it records `migrations.sizes` in
`.banhaten/installed.json`, which later `add` and `update` runs keep, and a
second run changes nothing. It also changes nothing when it finds names that
only exist on the new scale (such as Button `md` or `2xl`, Input `sm`, or
`--bh-button-2xl-height`) and none that only exist on the old one, because the
project was migrated by hand. When a project has both, it stops without
writing and lists both, since it cannot tell which overlapping names are
already new.

The CLI resolves one unambiguous package-manager root before printing dependency install hints. Dependency requirements use `semver` containment rather than range overlap: already-narrow consumer ranges are preserved, broader ranges are narrowed only when the complete Banhaten range fits inside them, and partial/disjoint or non-semver declarations stop atomically. A narrowed manifest always produces an install hint; an unchanged manifest suppresses that action only when bounded installed packages and a supported npm lock agree. Other lock formats remain conservative and are reconciled by their selected package manager.

## MCP Server

`banhaten mcp` starts a Model Context Protocol server on stdio, so a coding
agent can look components up as tools instead of running the CLI. It reads the
same installed registry and markdown docs as the commands above and has four
read-only tools:

| Tool | Same as | Returns |
| --- | --- | --- |
| `list_components` | `banhaten list --json` | Every component with its lifecycle, since and description |
| `search_components` | `banhaten search <query> --json` | Components whose name, description, parts, exports or props match |
| `get_component_docs` | `banhaten docs <component> --json` | The markdown page, install command, props, Figma links and files |
| `get_component_source` | `banhaten view <component> --json` | A registry source file |

Register it with an MCP client. For Claude Code:

```bash
claude mcp add banhaten -- npx banhaten mcp
```

For clients configured with JSON, such as Cursor or VS Code:

```json
{
  "mcpServers": {
    "banhaten": { "command": "npx", "args": ["banhaten", "mcp"] }
  }
}
```

The server writes only JSON-RPC messages to stdout and never changes files.
`scripts/cli-mcp-test.mjs` runs it in `npm run cli:test`.

## Schema Files

Schema files live in `schema/`. The CLI copies them into `.banhaten/schema/` so generated `banhaten.config.json` can use a local `$schema` path instead of a fragile external domain:

- `schema/config.schema.json`
- `schema/registry.schema.json`
- `schema/tokens.schema.json`

Do not point package metadata or generated config at `banhaten.dev` unless that domain is live and serving the schema files.
