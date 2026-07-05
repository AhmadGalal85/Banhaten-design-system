# Registry And CLI

Banhaten publishes two registry shapes.

| Artifact | Purpose |
| --- | --- |
| `registry/index.json` | Banhaten source of truth for the Banhaten CLI. Includes rich metadata for files, examples, dependencies, parts, RTL behavior, and design-system capabilities. |
| `registry.json` | Generated shadcn-compatible export for tools that expect `https://ui.shadcn.com/schema/registry.json`. |

Run `npm run registry:export` after editing `registry/index.json`.

## Generated Files

Installed files are generated source. `banhaten add` and `banhaten update` compare installed files to registry files and replace stale generated files by default. Use `banhaten diff` before updating when a project has local edits inside generated components.

The token stylesheet is generated-owned too. `init`, `add`, and `update` refresh the managed Banhaten token block while preserving CSS outside the block.

## CLI Commands

```bash
npx banhaten init
npx banhaten add button input select
npx banhaten diff
npx banhaten update button
npx banhaten list --json
npx banhaten search input
npx banhaten docs button
npx banhaten view button
```

The CLI detects `packageManager` and common lockfiles before printing dependency install hints.

## Schema Files

Schema files live in `schema/`. The CLI copies them into `.banhaten/schema/` so generated `banhaten.config.json` can use a local `$schema` path instead of a fragile external domain:

- `schema/config.schema.json`
- `schema/registry.schema.json`
- `schema/tokens.schema.json`

Do not point package metadata or generated config at `banhaten.dev` unless that domain is live and serving the schema files.
