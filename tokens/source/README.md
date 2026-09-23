# Authored token catalog

This directory owns the editable design-token sources. The adjacent
`../banhaten.tokens.json` file is a compiled publication artifact and must not
be edited directly.

- `contract.json` owns catalog metadata and CSS contract defaults.
- `foundations/` owns color modes, themes, radii, numbers, typography, system
  variables, opacity aliases, and shared effects.
- `components/<owner>/` owns one component's variables and effects, named by
  its registry id. Only the playground's icon explorer and expanded component
  pages own tokens without being registry components. Values that several
  components share belong in `foundations/`.
- `manifest.json` defines the one deterministic composition order used by the
  compiler. A source fragment may appear exactly once.

Each JSON fragment declares one `owner` and one canonical `values` map. An
optional `projections` object marks all (`true`) or selected owned keys for a
derived output map. `scopedAliases` is derived from component and effect
projections. `darkEffects` is derived from effect projections, with only three
genuinely different dark component effects and seven mode-aware Figma elevation
recipes kept as authored override fragments. The `--elevation-01` through
`--elevation-07` scale mirrors Figma `elevation/01` through `elevation/07`; its
geometry is shared while its bound drop, ring, and highlight colors differ by
mode. The published aggregate may therefore repeat projected values for
consumers, but those values have one authored owner.

Elevation is the only public depth namespace. Components use semantic
`--elevation-*` aliases; the underlying token primitive remains `shadow`
because CSS renders elevation with `box-shadow`.

The public naming rule is defined once in
`schema/tokens.schema.json#/$defs/cssVariableName`. The compiler validates the
complete catalog against that schema before returning or publishing it. CSS
generation validates its input against the same schema, and metadata and CSS
reference scanners reuse its naming rule through `scripts/token-schema.mjs`.

The compiler rejects duplicate keys within a map and any cross-map collision
that does not share explicit projection lineage. It also rejects unreferenced
or reused fragments, filesystem aliases to the same file identity, symlink
escapes outside this directory, non-file sources, and fragments over 900 lines.

Compile or verify the public artifact with:

```sh
node scripts/compile-token-catalog.mjs --write
node scripts/compile-token-catalog.mjs --check
```
