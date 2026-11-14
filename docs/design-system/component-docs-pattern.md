# Component documentation pattern

Every component page in the playground renders through one shell so the docs
read the same way from component to component. A page is not "documented" until
it follows this shape.

## The shape

```
Header           lifecycle, tier and since badges, then Figma links, above the title
Anchor nav
0. When to use    recommendedFor and avoidWhen from the registry contract
   Do and don't   doDont pairs from the contract, with live previews
1. Base           the component with no options applied
2. Anatomy        live-measured specs, mapped back to tokens
3. Alternatives   every supported variation, one card each
4. Installation / Usage / Composition / Keyboard / Accessibility status / Recent changes / API / RTL / Live Variants
```

Section 0 and sections 4 and below are generated from `registry/index.json` by
`RegistryUsageGuidance` and `RegistryComponentDocs`. Sections 1 to 3 are
authored per component.

## When to use

Every contract in `registry/catalog/components/` must fill `recommendedFor`
and `avoidWhen` with at least one entry each. Write each entry as a short
phrase. When another component does the job better, end the avoid entry with
`; use <Component>`. The same two lists appear in three places:

- the When to use section at the top of the playground page
- a generated `## When to use` block between `<!-- usage-guidance:start -->`
  and `<!-- usage-guidance:end -->` in the component's markdown page, rewritten
  by `npm run docs:normalize`
- `banhaten docs <component>`, for people and coding agents

`npm run docs:check` fails if either list is empty or the markdown block is
stale. The docs-consistency e2e fails if a page doesn't render both lists.

## Do and don't

A contract can carry `doDont` pairs: what to do, and the mistake it replaces.
Each pair has a kebab-case `id`, a `do` and a `dont`. Ground every pair in the
contract or the installed usage rules, such as an `avoidWhen` entry or a
deprecated prop, not in taste.

The playground shows the pairs side by side right after When to use. A pair
whose `"<component id>/<pair id>"` key is in
`playground/src/pages/shared/do-dont-previews.tsx` also shows both sides live.
A don't preview shows a design mistake, never an accessibility failure, because
the axe sweep scans every page. The markdown page gets a generated
`## Do and don't` table between `<!-- do-dont:start -->` and
`<!-- do-dont:end -->`, and `banhaten docs --json` and the MCP server return
`doDont`.

Button, Badge, Card, Input, Avatar, Select, Progress, Toggle, Segmented Control
and Checkbox have pairs so far: the ten components the playground's templates
and backgrounds import most.

## Keyboard

A contract can carry a `keyboard` table. Each row lists equivalent keys, what
they do, and optionally a `context` naming where focus is (Trigger, Open list).
Key names follow `KeyboardEvent.key`, such as `ArrowDown`, `Escape` and
`PageUp`. `Space` is the space bar, combinations join with `+` as in
`Shift+Tab`, and `A-Z` means typing letters. When left and right swap in RTL,
the action says so. Write a row only after checking it against the
component's source, or by pressing the key in the playground.

The playground renders the table as a Keyboard section before API Reference.
The markdown page gets a generated `## Keyboard` block before
`## Accessibility`, between `<!-- keyboard:start -->` and
`<!-- keyboard:end -->`. `npm run docs:check` fails when that block is stale,
and the docs-consistency e2e fails if a page drops a row. Menu, Select, Tabs,
Modal, Command, Date Picker and Slider have tables so far.

## Accessibility status

Every component page gets an Accessibility status table, modeled on Carbon's
testing-status table. It is generated from the test suite, not written by hand,
so a check reads Tested only when a test case backs it.

| Check | Where the status comes from |
| --- | --- |
| Automated scan | The axe-core sweep in `playground/e2e/component-quality.spec.ts` scans every component page in CI |
| Keyboard | Component tests that press keys |
| Roles, names and states | Component tests that query by role or assert accessible names or ARIA states |
| Right to left | The same sweep renders every page right to left at 324px, plus component tests that render RTL |
| Screen reader | Manual testing; none is recorded yet |

`npm run a11y:status` (`scripts/accessibility-status.mjs`) reads the unit tests
in `playground/src/test` and the browser tests in `playground/e2e`, and writes
`registry/accessibility-status.json`. A test case counts for a component only
when the component is its subject: the file is named after the component, or
the test or its describe block names it, and the case renders the component
(unit tests) or opens its page (browser tests). A test that only uses a Button
inside something else does not count for Button.

`npm run docs:check` fails when the JSON no longer matches the tests or a
markdown block is stale, so run `npm run a11y:status` and
`npm run docs:normalize` after adding tests. The playground shows the table
before API Reference; the markdown page gets it between
`<!-- accessibility-status:start -->` and `<!-- accessibility-status:end -->`,
just before the hand-written `## Accessibility` section.

## Recent changes

Every component page lists its latest changelog entries, newest first, so
readers see what moved without reading the whole CHANGELOG.md. They come from
the changelog itself: `npm run changes:build` (`scripts/component-changes.mjs`)
writes `registry/component-changes.json`, giving each component the entries
that open with its name or one of its exports, such as **Select**,
`CommandItem` or "Avatar initials ...", and the entries nested under them. An
entry that opens with something else, such as "Every component ...", is left
out, so the list only holds changes about the component.

To get an entry onto a component's page, start it with the component's name.
The playground and the markdown page show the latest six; the markdown block
sits between `<!-- recent-changes:start -->` and `<!-- recent-changes:end -->`,
right before the registry contract. `npm run docs:normalize` rebuilds the JSON
and the blocks, and `npm run docs:check` fails when either is out of date with
the changelog.

## Lifecycle and since

Each contract also sets `lifecycle` (`stable`, `beta` or `deprecated`) and
`since`, the first release that shipped it. Props added later carry their own
`since`. The playground shows them as badges above the title and in the API
Reference descriptions. The markdown page gets a generated status line under
its title, between `<!-- component-status:start -->` and
`<!-- component-status:end -->`. See the [release policy](./release-policy.md)
for what each lifecycle promises and how `unreleased` gets stamped.

## Figma links

A contract can set `figma`: the `page` URL in the Banhaten 3.0 library and,
under `components`, each matching main component or component set with its
`name` exactly as the layers panel shows it. Leave it out when the library has
no counterpart. The links show up in three places:

- a Figma row under the lifecycle badges on the playground page
- a generated **Figma** line in the markdown status block
- `banhaten docs <component>`, in both text and JSON output

In the other direction, each linked main component in Figma carries a
documentation link to its markdown page, which Figma shows in the component
panel and in Dev Mode. When a link changes, update the contract and the
component's documentation link together.

`npm run docs:check` fails if a link leaves the library file, if a contract
repeats a node, or if the status block is stale. The docs-consistency e2e checks
that every link renders.

## Writing a page

```tsx
import { ComponentDocPage, type DocAlternative } from "./shared/component-doc-page"

export function BadgePage({ tokens }: { tokens: Record<string, string> }) {
  return (
    <ComponentDocPage
      componentId="badge"
      title="Badge"
      description="…"
      tokens={tokens}
      base={{ children: <Badge>Badge</Badge>, code: baseCode }}
      anatomy={{
        options: [
          { id: "size", label: "Size", values: [{ id: "sm", label: "sm" }, { id: "lg", label: "lg" }] },
          { id: "type", label: "Type", values: […] },
        ],
        render: (selection) => <Badge size={selection.size as "sm" | "lg"}>Badge</Badge>,
      }}
      alternatives={badgeAlternatives}
    />
  )
}
```

`playground/src/pages/BadgePage.tsx` is the reference implementation.

## Anatomy

The inspector in `playground/src/pages/shared/anatomy/` measures the rendered
DOM rather than reading hand-written numbers, so a spec can never drift from the
component that ships.

- The **first** option group becomes the rows of the spec matrix. Every value in
  it is rendered off-screen and measured, so the matrix shows all sizes at once.
- Remaining groups become scrub toggles.
- Hovering a spec value highlights the matching segment on the diagram; hovering
  a row switches the diagram to that variant.
- Each measured value is reverse-mapped to the `--bh-*` token that produced it.
  A value with no matching token renders in the warning color with a `!` — that
  is a real finding, not a display bug: it means the component hard-codes a
  length instead of using the scale.
- Rulers and offsets are logical, so the whole diagram mirrors correctly in RTL
  while the measurements stay identical.

Pass `measureSelector` when the rendered root is a wrapper rather than the
component itself.

Omit `anatomy` only for components with no inline measurable root: portal-only
overlays and canvas-style components.

## Enforcement

`playground/e2e/docs-consistency.spec.ts` asserts that every component and
pattern page renders a Base section, an Alternatives section, and an Anatomy
inspector with at least one measured row, and logs no console errors.

```bash
npm --prefix playground run test:browser
```
