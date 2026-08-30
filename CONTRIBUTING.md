# Contributing to Banhaten

## Local checks

Use Node 18.18 or newer, install the root and playground dependencies, then run:

```bash
npm run check
```

The full check validates schemas, CLI behavior, token generation, token-only component styling, registry mirrors, isolated installs, documentation coverage, browser tests, and the production bundle.

## Component rules

- Build component styling from canonical `--bh-*` and `--elevation-*` tokens. Add
  new values to the appropriate owned fragment under `tokens/source/` before
  using them in component source.
- Keep product copy, sample dates, and product actions in examples rather than production defaults.
- Preserve inherited direction and use logical CSS properties. Test both LTR and RTL keyboard behavior.
- Use native semantics or proven accessible primitives, and document the public API, examples, tokens, RTL behavior, and accessibility contract.
- Keep stable primitives in Components, larger compositions in Patterns, and experiments in Lab.

## Generated artifacts

Edit the owned fragments under `tokens/source/` for structured tokens and
aliases, and edit `registry/catalog/components/<id>.json` for component registry
metadata. `tokens/banhaten.tokens.json` and `registry/index.json` are compiled
publication artifacts. Edit `tokens/banhaten.utilities.css` for authored
Tailwind mappings, keyframes, global rules, accessibility rules, and typography
utilities. The generated `registry/styles/globals.css` is rebuilt from the
compiled token catalog and that authored CSS source.

After token or registry metadata changes, run:

```bash
npm run tokens:build
npm run components:tokens:metadata -- --write
npm run registry:export
npm run docs:normalize
```

Do not hand-edit `tokens/banhaten.tokens.json`, `registry/index.json`,
`registry/styles/globals.css`, `registry.json`, or generated registry contract
tables.
