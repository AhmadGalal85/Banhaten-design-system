# Registry Catalog Sources

This directory owns the authored Banhaten registry contract.

- `base.json` owns the shared dependencies and files.
- `components/<id>.json` owns one component contract, including its generated token inventory and supported runtime exports.
- `manifest.json` owns registry metadata and the intentional publication order.

`registry/index.json` is the compiled public artifact consumed by the CLI. After
editing a catalog source, run:

```bash
node scripts/generate-registry-index.mjs --write
```

Use `--check` in validation to reject aggregate drift. Token metadata and runtime
export synchronization update the component source files before recompiling the
aggregate.
