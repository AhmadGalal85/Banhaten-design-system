# Docs restructure proposal

Status: draft for discussion, 2026-11-13. Nothing here is implemented.

## Summary

Banhaten's documentation is spread across four surfaces in the repo (plus Figma). The same component facts are written up to three times, the site has no guides, and the sidebar mixes public docs with internal QA tools. Nobody can tell which files are current.

**Proposal:** make the playground the single docs site, with one source per fact:

- registry JSON holds the facts
- Markdown holds the prose
- example files hold the code

Internal tools and old reports move out of the way.

## What we have today

| Surface | Where | Size | Who reads it |
| --- | --- | --- | --- |
| Playground site | `playground/src/pages/*.tsx` + `src/app/page-definitions.ts` | 66 pages, Button page alone ~600 lines | Developers and designers browsing |
| Component Markdown | `docs/design-system/components/*.md` | 81 files | GitHub readers, `banhaten docs` CLI, npm package |
| Registry metadata | `registry/catalog/components/*.json` → `registry/index.json` | 78 components | CLI, AI agents, playground API sections |
| Guides and reports | `docs/design-system/*.md`, `design-qa.md`, `registry/guidance/USAGE.md` | 26 files + 2 | GitHub readers only |
| Figma | 3.0 file, one page per component | 45 pages | Designers |

### Problems, with evidence

1. **The site has no guides.**
   - Installation, CLI and registry, token governance, RTL, form recipes, density, support matrix and release policy exist only as Markdown.
   - The playground's Foundation section shows token visuals but never explains how to install or use the system.
   - The docs README even says "use these docs with the live playground", but the playground doesn't link to them.
2. **Component facts are written three times, and they already disagree.**
   - `button.md` has a hand-written API table that lists `variant`, `size`, `asChild`, `disabled` and `aria-busy`, but not `density`.
   - The same file has a generated "Registry Contract" table further down that does list `density` as the preferred sizing prop.
   - The playground page has its own copy of the examples as code strings, separate from both `button.md` and `registry/examples/button-demo.tsx`.
3. **Example code lives in three places:**
   - `registry/examples/*-demo.tsx` (72 files)
   - template strings inside each page (`const baseCode = ...`)
   - fenced blocks in each `.md`

   Nothing guarantees that the code shown is the code that runs.
4. **The specs are scattered.**
   - 31 `*-spec.ts` files sit loose in `playground/src/`, next to `App.tsx`.
   - There's also a `pages/shared/specs.ts`.
   - `app-mode.ts` imports 21 of them directly.
5. **The sidebar mixes audiences.**
   - Public sections: Foundation, Components, Charts, Patterns, AI, Templates.
   - These sit at the same level as:
     - the Lab group (AI Lab, Component Matrix, Test Lab, **Test Lab Old**, Theme Lab)
     - Missing
     - "Visual QA lab" with 38 numbered Background screens
   - Components aren't in alphabetical order. For example, Segmented Control comes after Button Group, and App Header comes after Sidebar.
6. **Reports are mixed in with guides.**
   - Eight of the 26 files in `docs/design-system/` are dated audits or one-off reports, about 1,500 lines in total:
     - `component-quality-audit-2026-08-20`
     - `component-implementation-ownership-audit`
     - `component-showcase-consistency-report`
     - `component-token-consistency-audit`
     - `design-system-test-missing-items`
     - `gap-promotion-report`
     - `adoption-quality-remediation`
     - `launch-comparison-shadcn`
   - They sit next to the guides with no marker.
   - `design-qa.md` (378 lines) sits at the repo root.
   - `output/` holds 7.5 MB of screenshots, partly tracked. `.gitignore` names more than 100 of those files one by one.
7. **There are two agent guides:** `docs/design-system/agent-usage.md` and `registry/guidance/USAGE.md` cover the same ground.

## Who the docs are for

| Audience | Needs | Main surface |
| --- | --- | --- |
| Product developers adopting Banhaten | Install, pick a component, copy working code, RTL rules | Site |
| Designers | Variants, anatomy, tokens, the matching Figma page | Site + Figma |
| AI agents and CLI | Facts in machine-readable form: props, defaults, when to use or avoid | Registry JSON via `banhaten docs` |
| Maintainers | Contribution rules, QA tools, audits, release gates | Repo + internal part of the site |

The first three should never have to see the maintainers' material.

## Proposed structure

### Site sidebar

```
Get started      Overview · Installation · CLI and registry · Support matrix · Release policy · Changelog
Foundations      Colors · Color contrast · Typography · Spacing · Radius · Elevation · Opacity · Themes · Icons · Assets
Guides           Direction and RTL · Forms · Density · Token rules · Using with AI agents
Components       A–Z, one flat list
Patterns         (unchanged)
AI               (unchanged)
Charts           (unchanged)
Examples         Pages · Flows · Widgets · Demos

Internal         hidden unless turned on: Component Matrix · Theme Lab · Test Lab · AI Lab · Visual QA · Missing
```

- Get started and Guides render the existing Markdown files, so each guide is written once and also reads fine on GitHub.
- Internal only shows in dev builds, or behind a `?internal` switch. Test Lab Old is deleted.

### Repo folders

```
docs/
  guides/          the user-facing guides the site renders (installation, registry-and-cli, …)
  components/      one .md per component: prose only (see next section)
  contributing/    component-docs-pattern, gap-promotion-policy, release gates
  archive/         dated audits and reports, read-only; each file starts with its date
playground/src/
  pages/           one page per component (unchanged)
  pages/specs/     the 31 *-spec.ts files, moved out of src/
```

- `design-qa.md` moves to `docs/archive/`.
- `output/` gets ignored as a whole instead of file by file. Anything worth keeping goes next to the report that uses it.

## One source per component

Each kind of information has exactly one home:

| Information | Home | Shown by |
| --- | --- | --- |
| Props, defaults, variants, sizes, RTL rules, tokens, recommended for / avoid when | `registry/catalog/components/<id>.json` | Site API section (already), CLI, generated table in the `.md` |
| Description, when to use, accessibility notes, RTL explanations | `docs/components/<id>.md` (prose only) | Site Usage section, GitHub, CLI |
| Example code | `registry/examples/<id>-*.tsx` | Site demos and code panels (via `?raw` imports), `.md` (generated) |
| Live Base / Anatomy / Alternatives | `pages/<Name>Page.tsx` | Site only |

What changes:

- **No more hand-written API tables in the `.md` files.** `docs:normalize` already writes the Registry Contract block, so it can write the API table too. Props missing from the registry, like `size`, `asChild` and `disabled` on Button, get added there.
- **The site shows the code that runs.** A page imports its example file twice: once to render it and once as `?raw` for the code panel. The string copies go away.
- **The site renders the `.md` prose** in the Usage section, so the description and accessibility notes stop being typed into the page as well.
- **`docs:check` enforces this.** It fails when a `.md` contains a hand-written props table, or when an example a page shows isn't in `registry/examples/`.

## Internal tools and reports

- **Lab pages and Visual QA backgrounds** stay in the code, under a separate Internal group. That group is off in production builds, or behind a switch.
- **Test Lab Old** is deleted.
- **Dated audits** move to `docs/archive/` with the date in the file name. Open items still worth tracking go to issues or the roadmap instead of living inside a report.
- **One agent guide:** `registry/guidance/USAGE.md` is the one that ships. `agent-usage.md` becomes the site page that renders it.

## Migration plan

Each phase is shippable on its own, and the early phases are cheap.

1. **Tidy (about a day, no content changes)**
   - Add the Internal group and hide it in production.
   - Delete Test Lab Old.
   - Sort Components A–Z.
   - Move the reports to `docs/archive/`.
   - Ignore `output/` as a whole.
2. **Guides on the site**
   - Add a Markdown page type to the playground.
   - Add the Get started and Guides sections, rendering `docs/guides/*.md`.
3. **Generated API tables**
   - Fill in the registry props that are missing.
   - Have `docs:normalize` write the API table.
   - Remove the hand-written tables. Start with the 10 most-used components.
4. **One copy of the example code**
   - Switch the code panels to `?raw` imports of `registry/examples`, page by page. `BadgePage` is the pilot, since it's already the reference page.
5. **Specs folder**
   - Move the `*-spec.ts` files into `pages/specs/` and merge them with `shared/specs.ts`.
6. **Guard rails**
   - Extend `docs:check` and the docs coverage test so the duplication can't come back.

Run `npm run docs:check`, `playground:test` and the browser tests after each phase.

## Open questions

1. Should the Internal pages ship in the Railway build at all, or exist only in dev?
2. Is the playground the public docs site, with GitHub Markdown as the fallback? `package.json` `homepage` currently points at the GitHub `docs/` folder.
3. Do the 38 Visual QA backgrounds still earn their place, or can most of them be archived?
4. Should component prose stay in Markdown, or move into the registry JSON so agents get it too?
5. Should every component page link to its Figma page, and every Figma page link back to the site?
