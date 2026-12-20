# Skeleton

<!-- component-status:start -->
> **Stable** component, available since 0.1.3. See the [release policy](../release-policy.md) for what each lifecycle promises.
<!-- component-status:end -->

Skeleton is the token-built loading placeholder system for pending content. It includes a small primitive plus composed text, avatar, button, input, card, list, table, and form placeholders.

<!-- usage-guidance:start -->
## When to use

Generated from `recommendedFor` and `avoidWhen` in the component's registry contract.

### Use it for

- Placeholders that match the shape of content while it loads, such as cards, lists, tables, and forms
- First loads where the layout is known in advance

### Avoid

- Short actions such as saving a button; use Spinner
- Work with known progress; use Progress
- Content that has failed to load; use Empty State or Alert
<!-- usage-guidance:end -->

## API

```tsx
import {
  Skeleton,
  SkeletonCard,
  SkeletonTable,
  SkeletonText,
} from "@/components/ui/skeleton"

export function LoadingPanel() {
  return (
    <section aria-busy="true" aria-label="Loading project details">
      <SkeletonCard />
      <SkeletonTable rows={4} columns={4} />
    </section>
  )
}
```

| Export | Purpose |
| --- | --- |
| `Skeleton` | Base block, text, or circle placeholder. |
| `SkeletonText` | Multi-line text placeholder with optional line widths. |
| `SkeletonAvatar` | Token-sized circular avatar placeholder. |
| `SkeletonButton` | Button-height placeholder for actions and icon buttons. |
| `SkeletonInput` | Label, control, and helper-text loading field. |
| `SkeletonCard` | Media, avatar/text, and action skeleton composition. |
| `SkeletonList` | Repeated row loading state for feeds, menus, and lists. |
| `SkeletonTable` | Header and row loading state for table surfaces. |
| `SkeletonForm` | Repeated input loading state with footer actions. |

## Token Contract

Skeleton consumes Banhaten background, border, radius, spacing, button, card, opacity, and elevation tokens. Custom layout sizing should be passed through CSS variables or token classes rather than raw dimensions.

- Fill: `--bh-bg-muted`, `--bh-bg-subtle`, `--bh-bg-raised-subtle`, `--bh-bg-brand-subtle`
- Highlight: `--bh-bg-raised-subtle`, `--bh-bg-default`, `--bh-bg-brand-soft`
- Shape: `--bh-radius-md-6`, `--bh-radius-full`, `--bh-control-default`
- Layout: `--bh-space-*`, `--bh-button-*-height`, `--bh-card-desktop-content-padding`

## RTL And Accessibility

- Skeleton compositions inherit `dir` from the nearest parent.
- The shimmer direction mirrors in RTL containers.
- Skeletons are decorative by default. Put `aria-busy="true"` and an accessible label or status message on the loading region when the loading state needs to be announced.

## Install

```bash
npx banhaten add skeleton
```

## Examples

Primary registry example: `examples/skeleton-demo.tsx`.

Open the live component page or run `npx banhaten docs skeleton` to inspect source files, install command, and examples.

## RTL Rules

- `inheritsDirection`: true
- `motion`: The shimmer direction mirrors inside RTL containers while preserving logical layout.
- `composition`: Composed card, list, table, and form placeholders use logical gaps, inherited direction, and token-sized rows.
- `accessibility`: Skeletons are decorative by default; set aria-busy on the loading region and pair with a status label when loading progress needs to be announced.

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

Generated from CHANGELOG.md by `npm run changes:build`. No changelog entry is about this component yet; see the [changelog](../../../CHANGELOG.md) for changes across the system.
<!-- recent-changes:end -->

<!-- registry-contract:start -->
## Registry Contract

This table is generated from `registry/index.json`; edit the component-owned source under `registry/catalog/components/`, not this table or the compiled index.
`supportedExports` is the exhaustive runtime import contract grouped by source module. `parts` is an ordered, non-exhaustive anatomy list.

| Field | Values |
| --- | --- |
| `lifecycle` | `stable` |
| `since` | `0.1.3` |
| `supportedExports` | `components/skeleton.tsx: Skeleton, SkeletonAvatar, SkeletonButton, SkeletonCard, SkeletonForm, SkeletonInput, SkeletonList, SkeletonTable, SkeletonText, skeletonVariants` |
| `parts` | `Skeleton`, `SkeletonText`, `SkeletonAvatar`, `SkeletonButton`, `SkeletonInput`, `SkeletonCard`, `SkeletonList`, `SkeletonTable`, `SkeletonForm` |
| `registryDependencies` | None |
| `features` | `shimmer animation`, `reduced motion`, `text lines`, `avatar placeholders`, `button placeholders`, `input placeholders`, `card placeholders`, `list placeholders`, `table placeholders`, `form placeholders` |
| `shapes` | `block`, `text`, `circle` |
| `sizes` | `xs`, `sm`, `md`, `lg`, `xl` |
| `tokens` | `--bh-alpha-alpha-transparent`, `--bh-bg-brand-soft`, `--bh-bg-brand-subtle`, `--bh-bg-default`, `--bh-bg-default-hover`, `--bh-bg-muted`, `--bh-bg-raised`, `--bh-bg-raised-subtle`, `--bh-bg-subtle`, `--bh-border-default`, `--bh-border-subtle`, `--bh-button-2xl-height`, `--bh-button-lg-height`, `--bh-button-md-height`, `--bh-button-xl-height`, `--bh-card-desktop-content-padding`, `--bh-control-default`, `--bh-radius-full`, `--bh-radius-lg-8`, `--bh-radius-md-6`, `--bh-radius-xl-10`, `--bh-skeleton-bg`, `--bh-skeleton-duration`, `--bh-skeleton-height`, `--bh-skeleton-highlight`, `--bh-skeleton-radius`, `--bh-skeleton-shimmer-width`, `--bh-skeleton-table-columns`, `--bh-skeleton-width`, `--bh-space-11xl-96`, `--bh-space-12xl-128`, `--bh-space-13xl-160`, `--bh-space-14xl-192`, `--bh-space-3xl-16`, `--bh-space-4xl-20`, `--bh-space-5xl-24`, `--bh-space-6xl-32`, `--bh-space-7xl-40`, `--bh-space-8xl-48`, `--bh-space-9xl-64`, `--bh-space-md-8`, `--bh-space-sm-6`, `--bh-space-xl-12`, `--bh-space-xs-4`, `--bh-text-body-md-regular-line-height`, `--elevation-component-default` |
| `tones` | `default`, `subtle`, `surface`, `brand` |
<!-- registry-contract:end -->
