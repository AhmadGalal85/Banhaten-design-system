# Agent usage

`banhaten init` installs `.banhaten/USAGE.md` into every consumer project. Include that file in coding-agent context so generated and redesigned screens use registry defaults and recipes instead of reconstructing the visual language from memory.

The workflow is intentionally inspectable:

1. `banhaten search <need>` discovers the intended primitive.
2. `banhaten docs <component>` returns explicit defaults, fit guidance, avoid rules, and recipes.
3. `banhaten view <component>` exposes the installed source contract.
4. `banhaten doctor` reports installed-version drift, local managed-file drift, deprecated ambiguous props, raw geometry overrides, native date/select controls, and missing guidance.
5. `banhaten diff` previews registry updates without writing.

Agents that speak MCP can get steps 1 to 3 as tools: run `npx banhaten mcp` as a stdio server (see [Registry and CLI](./registry-and-cli.md#mcp-server)). Agents that read the web can start from `/llms.txt` on the playground, which links every guide and component page as markdown; `/llms-full.txt` holds them all in one file, and each playground component page links its own markdown.

For collection screens, start with the filter-bar and results-toolbar recipes in [Form Recipes](./form-recipes.md). For mixed control rows, follow [Density and Elevation](./density-and-elevation.md).
