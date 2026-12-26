# Inline Citations

<!-- component-status:start -->
> **Stable** component, available since 0.5.0. See the [release policy](../release-policy.md) for what each lifecycle promises.
>
> **Figma:** [library page](https://www.figma.com/design/LVAWtr5A5oEcAvsBmk6vdt/Banhaten-Design-system-3.0?node-id=6780-106383), main components [Inline citations](https://www.figma.com/design/LVAWtr5A5oEcAvsBmk6vdt/Banhaten-Design-system-3.0?node-id=6781-106625), [Citation mark](https://www.figma.com/design/LVAWtr5A5oEcAvsBmk6vdt/Banhaten-Design-system-3.0?node-id=6781-106501), [Citation source](https://www.figma.com/design/LVAWtr5A5oEcAvsBmk6vdt/Banhaten-Design-system-3.0?node-id=6781-106538).
<!-- component-status:end -->

`InlineCitations` renders prose with raised numbered chips, aligned to the text top so cited lines keep their 20px height, that link to their sources and reveal the reference name in a Tooltip on hover, followed by a compact source list showing the number, label, host, and an external-link arrow.

Compose the prose from `CitationProse` paragraphs and place a `CitationMark` wherever a claim needs support. Each mark finds its source by number, so nothing is parsed out of the text: a literal "[1]" stays text, and a mark whose number has no source renders nothing instead of a dead chip. Outside `InlineCitations`, give a mark its own `href` and `label`.

Citation URLs usually come from model output or search results, so only web addresses become links: `http:` and `https:` URLs, relative links included. A source with any other URL, such as `javascript:` or `data:`, gets no chip in the prose and a plain, unlinked row in the source list. This holds on React 18, which still renders `javascript:` links, as well as on React 19.

<!-- usage-guidance:start -->
## When to use

Generated from `recommendedFor` and `avoidWhen` in the component's registry contract.

### Use it for

- AI or research answers that cite numbered sources inline
- Prose where readers should be able to check each claim against its source

### Avoid

- A plain list of links with no prose; use Item or a list
- Footnotes in long documents that need print layout
<!-- usage-guidance:end -->

## API

```tsx
import {
  CitationMark,
  CitationProse,
  InlineCitations,
  type CitationSource,
} from "@/components/ui/inline-citations"

const sources: CitationSource[] = [
  { host: "banhaten.com", label: "Winter train timetable", url: "https://banhaten.com/banha/winter-timetable" },
]

<InlineCitations sources={sources}>
  <CitationProse>
    Express trains to Cairo take 40 minutes<CitationMark n={1} />.
  </CitationProse>
</InlineCitations>
```

Model output that attaches citations to spans of text maps straight onto marks:

```tsx
<CitationProse>
  {segments.map((segment, index) => (
    <React.Fragment key={index}>
      {segment.text}
      {segment.cite ? <CitationMark n={segment.cite} /> : null}
    </React.Fragment>
  ))}
</CitationProse>
```

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `children` | `React.ReactNode` | – | Cited prose: `CitationProse` paragraphs with `CitationMark` markers. |
| `sources` | `readonly CitationSource[]` | – | `label`, `url`, optional `host`, and optional `n` (defaults to position). Only `http:` and `https:` URLs link. |
| `showSources` | `boolean` | `true` | Renders the source list under the prose whenever there are sources to list. |
| `labels` | `Partial<InlineCitationsLabels>` | English | `citation(n, label)` accessible name and the `sources` list name. |

`CitationMark` takes the marker number `n`; its optional `href` and `label` override the matching source. `CitationList` and `CitationItem` render the reference list on their own.

## Install

```bash
npx banhaten add inline-citations
```

## Examples

Primary registry example: `examples/inline-citations-demo.tsx`.

## Token Contract

Chips are `--bh-citation-mark-size` squares (aliasing `--bh-space-2xl-14`) with `--bh-radius-sm-4`, `--bh-interactive-soft-default` fill, `--bh-content-subtle` text on the `body-3xs-semibold` scale, and `--bh-interactive-soft-hover` on hover. The list separates with `--bh-border-subtle`, uses the `body-2xs` scale, and reveals a `--bh-space-lg-10` arrow. Tooltips reuse the Tooltip primitive tokens.

Covered source files: `components/inline-citations.tsx`, `components/inline-citations.css`, and the `tooltip` registry dependency.

## RTL Rules

- Prose and list rows inherit document direction and use logical margins and gaps.
- Hosts stay LTR; the external arrow mirrors horizontally in RTL.

<!-- accessibility-status:start -->
## Accessibility status

Generated from the test suite by `npm run a11y:status`. A check reads Tested only when a test case backs it.

| Check | Status | Evidence |
| --- | --- | --- |
| Automated scan | Covered by CI | axe-core scans the component's playground page on every run in `playground/e2e/component-quality.spec.ts`. |
| Keyboard | Not tested | No component test presses keys yet. |
| Roles, names and states | Tested, 9 tests | `playground/src/test/ai/inline-citations.test.tsx` (9) |
| Right to left | Covered by CI | `playground/e2e/component-quality.spec.ts` renders the page right to left at 324px and checks the direction and overflow. |
| Screen reader | Not tested | No manual pass with NVDA, JAWS or VoiceOver is recorded yet. |
<!-- accessibility-status:end -->

## Accessibility

Every chip is a link with an accessible name that includes the number and the reference label, opening in a new tab with `rel="noreferrer"`. The source list is a `nav` landmark named by `labels.sources`. Hover-only affordances (tooltip, arrow) also appear on keyboard focus.

<!-- recent-changes:start -->
## Recent changes

Generated from CHANGELOG.md by `npm run changes:build`. No changelog entry is about this component yet; see the [changelog](../../../CHANGELOG.md) for changes across the system.
<!-- recent-changes:end -->

<!-- registry-contract:start -->
## Registry Contract

This table is generated from `registry/index.json`; edit the component-owned source under `registry/catalog/components/`, not this table or the compiled index.
`supportedExports` is the exhaustive runtime import contract grouped by source module. `parts` is an ordered, non-exhaustive anatomy list.

| Field | Values |
| --- | --- |
| `lifecycle` | `stable` |
| `since` | `0.5.0` |
| `supportedExports` | `components/inline-citations.tsx: CitationItem, CitationList, CitationMark, CitationProse, InlineCitations` |
| `parts` | `InlineCitations`, `CitationProse`, `CitationMark`, `CitationList`, `CitationItem` |
| `registryDependencies` | `tooltip` |
| `props.children` | `React.ReactNode; default null; Cited prose: CitationProse paragraphs with CitationMark markers that find their source by number.` |
| `props.sources` | `readonly CitationSource[]; default null; Cited sources with label, url, optional host, and optional marker number. Only http and https URLs become links.` |
| `props.showSources` | `boolean; default "true"; Renders the compact source list under the prose when there are sources.` |
| `props.labels` | `Partial<InlineCitationsLabels>; default "English"; Localized accessible names for markers and the source list.` |
| `tokens` | `--bh-border-focus`, `--bh-border-subtle`, `--bh-border-width-default`, `--bh-citation-mark-size`, `--bh-content-default`, `--bh-content-subtle`, `--bh-duration-default`, `--bh-duration-fast`, `--bh-duration-moderate`, `--bh-duration-state`, `--bh-easing-emphasized`, `--bh-easing-standard`, `--bh-font-family`, `--bh-interactive-soft-default`, `--bh-interactive-soft-hover`, `--bh-opacity-0`, `--bh-opacity-100`, `--bh-radius-sm-4`, `--bh-space-lg-10`, `--bh-space-sm-6`, `--bh-space-xl-12`, `--bh-space-xxs-2`, `--bh-space-xxxs-1`, `--bh-text-body-2xs-regular-font-size`, `--bh-text-body-2xs-regular-font-weight`, `--bh-text-body-2xs-regular-letter-spacing`, `--bh-text-body-2xs-regular-line-height`, `--bh-text-body-3xs-semibold-font-size`, `--bh-text-body-3xs-semibold-font-weight`, `--bh-text-body-3xs-semibold-letter-spacing`, `--bh-text-body-3xs-semibold-line-height`, `--bh-text-body-sm-regular-font-size`, `--bh-text-body-sm-regular-font-weight`, `--bh-text-body-sm-regular-letter-spacing`, `--bh-text-body-sm-regular-line-height`, `--elevation-component-focus-outline-halo` |
<!-- registry-contract:end -->
