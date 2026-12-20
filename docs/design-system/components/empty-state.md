# Empty State

<!-- component-status:start -->
> **Stable** pattern, available since 0.1.3. See the [release policy](../release-policy.md) for what each lifecycle promises.
>
> **Figma:** [library page](https://www.figma.com/design/LVAWtr5A5oEcAvsBmk6vdt/Banhaten-Design-system-3.0?node-id=6210-7811), main components [EmptyState](https://www.figma.com/design/LVAWtr5A5oEcAvsBmk6vdt/Banhaten-Design-system-3.0?node-id=1170-3949).
<!-- component-status:end -->

Empty State is a reusable result-state composition for no-results, first-run, or cleared workflow moments. It uses a neutral tokenized icon halo, 17px semibold title text, 15px regular supporting copy, and optional Banhaten Button actions.

<!-- usage-guidance:start -->
## When to use

Generated from `recommendedFor` and `avoidWhen` in the component's registry contract.

### Use it for

- Lists, tables, and pages with no data yet, explaining why and offering the first action
- Searches and filters that return no results

### Avoid

- Loading content; use Skeleton or Spinner
- Errors that need attention; use Alert
<!-- usage-guidance:end -->

## API

```tsx
<EmptyState
  title="No results for “NS-4821”"
  description="Check the tracking number or try another one."
  actions={[
    { label: "Clear search", variant: "secondary" },
    { label: "Contact support" },
  ]}
/>
```

| Prop | Values | Default |
| --- | --- | --- |
| `title` | `ReactNode` | required |
| `description` | `ReactNode` | none |
| `icon` | `ReactNode` | `SearchIcon` |
| `iconLabel` | `string` | decorative icon |
| `illustration` | `ReactNode`; Figma type Illustration. Replaces the icon halo with a 128px image (90px when `compact`) sitting 4px above the copy. | none |
| `actions` | `EmptyStateAction[]` | `[]` |
| `align` | `center`, `start` | `center` |
| `size` | `default`, `compact` | `default` |
| `dir` | `ltr`, `rtl`, `auto` | `ltr` |

## Token Contract

- Icon halo: `--bh-bg-neutral-subtle`, `--bh-bg-neutral-soft`, `--bh-radius-full`
- Title: `--bh-text-heading-xs-semibold-*`, `--bh-content-default`
- Description: `--bh-text-body-md-regular-*`, `--bh-content-subtle`
- Spacing and sizing: `--bh-space-*`. The root has `20px` block padding and no inline padding; the icon and copy sit `12px` apart, and the actions row sits `20px` below them.
- Actions: existing `Button` component variants and token contract. Actions default to `size="sm"` (36px) and sit `8px` apart; pass `size` on an action to override.

## RTL Rules

`EmptyState` inherits logical alignment through `dir`. Text uses `dir="auto"` so Arabic and English copy resolve naturally, while the action row preserves logical order in RTL containers.

## Install

```bash
npx banhaten add empty-state
```

## Examples

Primary registry example: `examples/expanded/empty-state-demo.tsx`.

Open the live component page or run `npx banhaten docs empty-state` to inspect source files, install command, and examples.

<!-- accessibility-status:start -->
## Accessibility status

Generated from the test suite by `npm run a11y:status`. A check reads Tested only when a test case backs it.

| Check | Status | Evidence |
| --- | --- | --- |
| Automated scan | Covered by CI | axe-core scans the component's playground page on every run in `playground/e2e/component-quality.spec.ts`. |
| Keyboard | Not tested | No component test presses keys yet. |
| Roles, names and states | Not tested | No component test checks roles, accessible names or ARIA states yet. |
| Right to left | Covered by CI | `playground/e2e/component-quality.spec.ts` renders the page right to left at 324px and checks the direction and overflow. |
| Screen reader | Not tested | No manual pass with NVDA, JAWS or VoiceOver is recorded yet. |
<!-- accessibility-status:end -->

## Accessibility

Keep native semantics, accessible names, keyboard reachability, focus-visible treatment, and status/error announcements intact when composing this component.

<!-- recent-changes:start -->
## Recent changes

Generated from CHANGELOG.md by `npm run changes:build`. The [changelog](../../../CHANGELOG.md) has changes across the system.

### 0.12.0 (2026-11-17)

- **Added:** EmptyState takes `illustration`.
- **Changed:** **Empty State**:
  - 20px block padding with a 20px gap.
  - Actions default to `size="sm"` with an 8px gap.
- **Migration:** Empty State actions are 36px. Pass `size: "default"` to keep 40px buttons.
<!-- recent-changes:end -->

<!-- registry-contract:start -->
## Registry Contract

This table is generated from `registry/index.json`; edit the component-owned source under `registry/catalog/components/`, not this table or the compiled index.
`supportedExports` is the exhaustive runtime import contract grouped by source module. `parts` is an ordered, non-exhaustive anatomy list.

| Field | Values |
| --- | --- |
| `lifecycle` | `stable` |
| `since` | `0.1.3` |
| `supportedExports` | `components/expanded/EmptyState.tsx: EmptyState` |
| `parts` | `EmptyState` |
| `registryDependencies` | `button` |
| `alignments` | `center`, `start` |
| `features` | `neutral icon halo`, `title and description copy`, `primary and secondary actions`, `custom icon`, `RTL`, `illustration type (128px, 90px compact) via the illustration prop`, `compact description at body-sm (Figma size Sm)` |
| `sizes` | `compact`, `default` |
| `tokens` | `--bh-bg-neutral-subtle`, `--bh-content-default`, `--bh-content-subtle`, `--bh-empty-state-icon-stroke-width`, `--bh-font-family`, `--bh-radius-full`, `--bh-space-10xl-80`, `--bh-space-12xl-128`, `--bh-space-13xl-160`, `--bh-space-16xl-256`, `--bh-space-19xl-384`, `--bh-space-4xl-20`, `--bh-space-5xl-24`, `--bh-space-6xl-32`, `--bh-space-9xl-64`, `--bh-space-lg-10`, `--bh-space-md-8`, `--bh-space-none`, `--bh-space-xl-12`, `--bh-space-xs-4`, `--bh-text-base-letter-spacing`, `--bh-text-body-md-regular-font-size`, `--bh-text-body-md-regular-font-weight`, `--bh-text-body-md-regular-letter-spacing`, `--bh-text-body-md-regular-line-height`, `--bh-text-body-sm-regular-font-size`, `--bh-text-body-sm-regular-font-weight`, `--bh-text-body-sm-regular-letter-spacing`, `--bh-text-body-sm-regular-line-height`, `--bh-text-heading-xs-semibold-font-size`, `--bh-text-heading-xs-semibold-font-weight`, `--bh-text-heading-xs-semibold-letter-spacing`, `--bh-text-heading-xs-semibold-line-height` |
<!-- registry-contract:end -->
