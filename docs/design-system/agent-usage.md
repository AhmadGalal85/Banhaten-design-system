# Agent usage

`banhaten init` installs `.banhaten/USAGE.md` into every consumer project. Include that file in coding-agent context so generated and redesigned screens use registry defaults and recipes instead of reconstructing the visual language from memory.

The workflow is intentionally inspectable:

1. `banhaten search <need>` discovers the intended primitive.
2. `banhaten docs <component>` returns explicit defaults, fit guidance, avoid rules, and recipes.
3. `banhaten view <component>` exposes the installed source contract.
4. `banhaten doctor` reports installed-version drift, local managed-file drift, deprecated ambiguous props, raw geometry overrides, native date/select controls, and missing guidance.
5. `banhaten diff` previews registry updates without writing.

For collection screens, start with the filter-bar and results-toolbar recipes in [Form Recipes](./form-recipes.md). For mixed control rows, follow [Density and Elevation](./density-and-elevation.md).
