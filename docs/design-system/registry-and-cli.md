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
npx banhaten list --json
npx banhaten search input
npx banhaten docs button
npx banhaten view button
npx banhaten doctor
```

`doctor` is read-only. It reports installed-version drift, missing or modified
managed files, missing agent guidance, deprecated ambiguous props, local raw
control geometry, and native date/select controls that bypass the registry.

The CLI resolves one unambiguous package-manager root before printing dependency install hints. Dependency requirements use `semver` containment rather than range overlap: already-narrow consumer ranges are preserved, broader ranges are narrowed only when the complete Banhaten range fits inside them, and partial/disjoint or non-semver declarations stop atomically. A narrowed manifest always produces an install hint; an unchanged manifest suppresses that action only when bounded installed packages and a supported npm lock agree. Other lock formats remain conservative and are reconciled by their selected package manager.

## Schema Files

Schema files live in `schema/`. The CLI copies them into `.banhaten/schema/` so generated `banhaten.config.json` can use a local `$schema` path instead of a fragile external domain:

- `schema/config.schema.json`
- `schema/registry.schema.json`
- `schema/tokens.schema.json`

Do not point package metadata or generated config at `banhaten.dev` unless that domain is live and serving the schema files.
