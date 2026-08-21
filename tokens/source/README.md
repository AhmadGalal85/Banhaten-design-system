# Authored token catalog

This directory owns the editable design-token sources. The adjacent
`../banhaten.tokens.json` file is a compiled publication artifact and must not
be edited directly.

- `contract.json` owns catalog metadata and CSS contract defaults.
- `foundations/` owns color modes, themes, radii, numbers, typography, system
  variables, opacity aliases, and shared effects.
- `components/<owner>/` owns component-specific variables and effects.
- `manifest.json` defines the one deterministic composition order used by the
  compiler. A source fragment may appear exactly once.

Each JSON fragment declares one `owner` and one canonical `values` map. An
optional `projections` object marks all (`true`) or selected owned keys for a
derived output map. `scopedAliases` is derived from component and effect
projections. `darkEffects` is derived from effect projections, with only three
genuinely different dark component effects kept as an authored override
fragment. The five Figma shadow-scale values are mode-independent and project
unchanged into dark mode. The published aggregate may therefore repeat values
for consumers, but those values have one authored owner.

The compiler rejects duplicate keys within a map and any cross-map collision
that does not share explicit projection lineage. It also rejects unreferenced
or reused fragments, filesystem aliases to the same file identity, symlink
escapes outside this directory, non-file sources, and fragments over 900 lines.

Compile or verify the public artifact with:

```sh
node scripts/compile-token-catalog.mjs --write
node scripts/compile-token-catalog.mjs --check
```
