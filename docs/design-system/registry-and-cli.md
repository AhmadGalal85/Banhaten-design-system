# Registry And CLI

Banhaten publishes two registry shapes.

| Artifact | Purpose |
| --- | --- |
| `registry/index.json` | Banhaten source of truth for the Banhaten CLI. Includes rich metadata for files, examples, dependencies, parts, RTL behavior, and design-system capabilities. |
| `registry.json` | Generated shadcn-compatible export for tools that expect `https://ui.shadcn.com/schema/registry.json`. |

Run `npm run registry:export` after editing `registry/index.json`.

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
```

The CLI resolves one package-manager root before printing dependency install hints. Dependency requirements use `semver` containment rather than range overlap: already-narrow consumer ranges are preserved, broader ranges are narrowed only when the complete Banhaten range fits inside them, and partial/disjoint or non-semver declarations stop atomically. A narrowed manifest always produces an install hint; an unchanged manifest suppresses that action only when bounded installed packages and a supported npm lock agree. Other lock formats remain conservative and are reconciled by their selected package manager.

## Schema Files

Schema files live in `schema/`. The CLI copies them into `.banhaten/schema/` so generated `banhaten.config.json` can use a local `$schema` path instead of a fragile external domain:

- `schema/config.schema.json`
- `schema/registry.schema.json`
- `schema/tokens.schema.json`

Do not point package metadata or generated config at `banhaten.dev` unless that domain is live and serving the schema files.
