# Component documentation pattern

Every component page in the playground renders through one shell so the docs
read the same way from component to component. A page is not "documented" until
it follows this shape.

## The shape

```
Header           the title, with the Copy page button beside it
Anchor nav
1. Preview        the component with no options applied, with its code   #<id>-base
2. Installation   the CLI command and the import lines
3. Examples       every supported variation, one card each               #<id>-alternatives
4. API Reference  props and supported values; types, tokens, contract details and RTL rules collapsed
5. Accessibility  the keyboard table, then the test status
```

Preview and Examples are authored per component. Everything else is generated
from `registry/index.json` by the `Registry*Section` components in
`registry-docs.tsx`. Readers come for the component first, so the live
component, its install line and its examples lead, and reference follows.

Keep pages short:

- The page title has a one-sentence description under it: what the component
  is for, in plain words, with no Figma node ids, library names or feature
  lists. `ComponentDocPage` requires it. Sections and example cards have
  titles only: `DocsSection` and `DocsExampleCard` don't take a
  `description`, so none can creep back.
- Reference material most readers skip sits in a `DocsDisclosure`, closed by
  default: TypeScript types, the token list, exports and files, and RTL rules.
- Don't repeat a section. The old Usage (the whole example file), Composition
  (generic notes and a second install block), Live Variants (a second set of
  examples), Anatomy (a measured spec diagram), When to use, Do and don't and
  Recent changes sections were removed for that reason. Changes live on the
  Changelog page.

Section ids stayed stable when the sections were renamed: Preview is still
`#<id>-base` and Examples is still `#<id>-alternatives`, so old links work.

## Examples

Each example is one variation, named for it ("Disabled", "With description",
"Indeterminate", "Controlled", "Form integration"), the way the HeroUI docs do
it. Don't bundle several variations into one "states" or "primitive" card.

`DocsExampleCard` renders a heading, the live preview on its own stage, and the
code under it:

- The heading has the id `<card id>-title`, so the "On this page" list links to
  every example and highlights the one in view.
- Code longer than five lines starts collapsed to a few faded lines with a
  "View code" button. While it is collapsed it is hidden from assistive tech and
  out of the tab order.
- The Preview section's card passes `showTitle={false}` and keeps a visually
  hidden heading for heading order.
- The code must be exactly what the preview renders, apart from test hooks such
  as `data-audit-*`.

`CheckboxPage.tsx` is the reference page.

## When to use

Every contract in `registry/catalog/components/` must fill `recommendedFor`
and `avoidWhen` with at least one entry each. Write each entry as a short
phrase. When another component does the job better, end the avoid entry with
`; use <Component>`. The playground page doesn't show the two lists. They
appear in two places, for people and coding agents choosing a component:

- a generated `## When to use` block between `<!-- usage-guidance:start -->`
  and `<!-- usage-guidance:end -->` in the component's markdown page, rewritten
  by `npm run docs:normalize`
- `banhaten docs <component>` and the MCP server

`npm run docs:check` fails if either list is empty or the markdown block is
stale.

## Do and don't

A contract can carry `doDont` pairs: what to do, and the mistake it replaces.
Each pair has a kebab-case `id`, a `do` and a `dont`. Ground every pair in the
contract or the installed usage rules, such as an `avoidWhen` entry or a
deprecated prop, not in taste.

The playground page doesn't show the pairs. The markdown page gets a generated
`## Do and don't` table between `<!-- do-dont:start -->` and
`<!-- do-dont:end -->`, and `banhaten docs --json` and the MCP server return
`doDont`, so coding agents still follow them.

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

The playground renders the table at the top of the Accessibility section.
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
as Test status in the Accessibility section, after the keyboard table; the
markdown page gets it between
`<!-- accessibility-status:start -->` and `<!-- accessibility-status:end -->`,
just before the hand-written `## Accessibility` section.

## Changelog and recent changes

The playground has one Changelog page, under Foundation, that renders every
release in CHANGELOG.md. Component pages don't list changes.

Each component's markdown page does list its latest changelog entries, newest
first, so agents and readers of the repo see what moved. They come from the
changelog itself: `npm run changes:build` (`scripts/component-changes.mjs`)
writes `registry/component-changes.json`, giving each component the entries
that open with its name or one of its exports, such as **Select**,
`CommandItem` or "Avatar initials ...", and the entries nested under them. An
entry that opens with something else, such as "Every component ...", is left
out, so the list only holds changes about the component.

To get an entry onto a component's markdown page, start it with the
component's name. The markdown page shows the latest six. The block
sits between `<!-- recent-changes:start -->` and `<!-- recent-changes:end -->`,
right before the registry contract. `npm run docs:normalize` rebuilds the JSON
and the blocks, and `npm run docs:check` fails when either is out of date with
the changelog.

## Lifecycle and since

Each contract also sets `lifecycle` (`stable`, `beta` or `deprecated`) and
`since`, the first release that shipped it. Props added later carry their own
`since`. The playground notes prop `since` in the API Reference descriptions
and shows a badge beside the title only for `beta` and `deprecated`
components; stable is the default and gets none. The markdown page gets a generated status line under
its title, between `<!-- component-status:start -->` and
`<!-- component-status:end -->`. See the [release policy](./release-policy.md)
for what each lifecycle promises and how `unreleased` gets stamped.

## Figma links

A contract can set `figma`: the `page` URL in the Banhaten 3.0 library and,
under `components`, each matching main component or component set with its
`name` exactly as the layers panel shows it. Leave it out when the library has
no counterpart. The links show up in two places, not on the playground page:

- a generated **Figma** line in the markdown status block
- `banhaten docs <component>`, in both text and JSON output

In the other direction, each linked main component in Figma carries a
documentation link to its markdown page, which Figma shows in the component
panel and in Dev Mode. When a link changes, update the contract and the
component's documentation link together.

`npm run docs:check` fails if a link leaves the library file, if a contract
repeats a node, or if the status block is stale.

## Copy page

Every page title has a Copy page button. It copies the component's markdown
page, the same file under `/docs/design-system/components/`, for pasting into
an AI chat. The page doesn't link `/llms.txt` (an index of every page) or
`/llms-full.txt` (every page in one file): agents look for them at the site
root on their own. The playground's `agent-docs` Vite plugin serves the
markdown and both files in development and writes them into the build.

## Writing a page

```tsx
import { ComponentDocPage, type DocAlternative } from "./shared/component-doc-page"

export function BadgePage() {
  return (
    <ComponentDocPage
      componentId="badge"
      description="A small label for a status, a category or a count."
      title="Badge"
      base={{ children: <Badge>Badge</Badge>, code: baseCode }}
      alternatives={badgeAlternatives}
    />
  )
}
```

Each alternative is `{ id, title, code, children }`. Give it a short title
such as "Sizes" or "With icon" and let the preview speak for itself.

Many pages still pass `tokens`, `anatomy` and per-example descriptions from
before the pages were trimmed. The shell ignores them; drop
them when you next edit a page.

## Enforcement

`playground/e2e/docs-consistency.spec.ts` asserts that every component and
pattern page renders a Preview and an Examples section, has no Anatomy
section, keeps its sections in the order above, and logs no console errors.

```bash
npm --prefix playground run test:browser
```
