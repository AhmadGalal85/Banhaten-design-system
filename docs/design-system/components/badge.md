# Badge

<!-- component-status:start -->
> **Stable** component, available since 0.1.1. See the [release policy](../release-policy.md) for what each lifecycle promises.
>
> **Figma:** [library page](https://www.figma.com/design/LVAWtr5A5oEcAvsBmk6vdt/Banhaten-Design-system-3.0?node-id=165-4819), main components [Badge](https://www.figma.com/design/LVAWtr5A5oEcAvsBmk6vdt/Banhaten-Design-system-3.0?node-id=165-5043).
<!-- component-status:end -->

Badge is a compact status, count, classification, or metadata primitive. It supports light, outline, and solid styles; semantic color families; dot, flag, leading icon, trailing icon, numeric, and split-action compositions; and RTL-safe layout.

<!-- usage-guidance:start -->
## When to use

Generated from `recommendedFor` and `avoidWhen` in the component's registry contract.

### Use it for

- Short read-only status or metadata such as Active, Draft, or New
- Counts next to navigation items, tabs, and menu rows

### Avoid

- Removable or selectable values; use Tag
- Actions; use Button
- Messages longer than two or three words; use Alert or Banner
<!-- usage-guidance:end -->

<!-- do-dont:start -->
## Do and don't

Generated from `doDont` in the component's registry contract.

| Do | Don't |
| --- | --- |
| Keep a badge to one or two words, such as Active, Draft or New. | Put a sentence in a badge. Use Alert or Banner for messages. |
| Say the status in words, such as Failed or Approved, and let the color back it up. | Rely on color alone, such as a red badge that just says Status. |
| Use Tag for values people can remove or select, such as applied filters. | Make a Badge removable or selectable. Use Tag, which has remove and selection built in. |
<!-- do-dont:end -->

## API

```tsx
<Badge color="green">Active</Badge>
<Badge color="blue" type="dot">New</Badge>
<Badge color="neutral" type="trailing-icon" splitAction>
  Filter
</Badge>
```

| Prop | Values | Default |
| --- | --- | --- |
| `style` | `light`, `outline`, `solid` | `light` |
| `color` | `neutral`, `blue`, `green`, `amber`, `danger`, `purple`, `fuchsia`, `rose`, `sky`, `golden` | `neutral` |
| `type` | `default`, `leading-icon`, `trailing-icon`, `dot`, `flag` | `default` |
| `size` | `sm`, `lg` | `sm` |
| `splitAction` | `boolean` | `false` |

## Token Contract

Badge uses semantic content, background, border, radius, typography, icon, opacity, and focus tokens. Provider or brand colors should be added through semantic aliases, not raw literals.

Icons and flags follow the size, as in Figma. At `sm` (and `xs` and `default`, which share its 24px height) icons are 12px with 2px label padding beside them; at `lg` they are 16px with 4px. Flags are 16px at `sm` and 20px at `lg`. The tokens are `--bh-badge-icon-size`, `--bh-badge-icon-size-lg`, `--bh-badge-icon-label-padding-x`, `--bh-badge-icon-label-padding-x-lg`, `--bh-badge-flag-size`, and `--bh-badge-flag-size-lg`.

## RTL

Use `data-icon="inline-start"` or `data-icon="inline-end"` on icons. Directional arrows should also set `data-rtl-flip="true"`.

<!-- accessibility-status:start -->
## Accessibility status

Generated from the test suite by `npm run a11y:status`. A check reads Tested only when a test case backs it.

| Check | Status | Evidence |
| --- | --- | --- |
| Automated scan | Passes in CI | axe-core scans the component's playground page on every run in `playground/e2e/component-quality.spec.ts`. |
| Keyboard | Not tested | No component test presses keys yet. |
| Roles, names and states | Not tested | No component test checks roles, accessible names or ARIA states yet. |
| Right to left | Passes in CI | `playground/e2e/component-quality.spec.ts` renders the page right to left at 324px and checks the direction and overflow. |
| Screen reader | Not tested | No manual pass with NVDA, JAWS or VoiceOver is recorded yet. |
<!-- accessibility-status:end -->

## Accessibility

Badges are usually descriptive text. Do not use color alone for critical status; include a readable label such as `Failed`, `Warning`, or `Active`.

## Install

```bash
npx banhaten add badge
```

## Examples

Primary registry example: `examples/badge-demo.tsx`.

Open the live component page or run `npx banhaten docs badge` to inspect source files, install command, and examples.

## RTL Rules

- `inheritsDirection`: true
- `iconPlacement`: Set type="leading-icon" or type="trailing-icon" and use data-icon="inline-start" or data-icon="inline-end". Add splitAction to give a trailing icon its own token-sized compartment.
- `directionalIconFlip`: Use data-rtl-flip="true" on arrows that should mirror.
- `textDirection`: Uses dir="auto" by default for short Arabic and English labels.
- `legacyVariants`: The previous variant prop is still accepted as a compatibility shim.

<!-- recent-changes:start -->
## Recent changes

Generated from CHANGELOG.md by `npm run changes:build`. The [changelog](../../../CHANGELOG.md) has changes across the system.

### 0.12.0 (2026-11-17)

- **Changed:** **Badge**: sm, xs and default icons are 12px with 2px label padding, and lg flags are 20px.

### 0.6.0 (2026-10-28)

- **Changed:** Badge draws its border inside the side padding, as the library's inside stroke does, so a badge is its label plus 8px (12px at `lg`) on each side. Each side padding subtracts the border width (1px, or `--bh-badge-outline-border-width` for `outline`); badges were 2px wider than the library, and outline badges 3px. Heights are unchanged.
<!-- recent-changes:end -->

<!-- registry-contract:start -->
## Registry Contract

This table is generated from `registry/index.json`; edit the component-owned source under `registry/catalog/components/`, not this table or the compiled index.
`supportedExports` is the exhaustive runtime import contract grouped by source module. `parts` is an ordered, non-exhaustive anatomy list.

| Field | Values |
| --- | --- |
| `lifecycle` | `stable` |
| `since` | `0.1.1` |
| `supportedExports` | `components/badge.tsx: Badge, badgeVariants` |
| `parts` | `Badge` |
| `registryDependencies` | None |
| `colors` | `neutral`, `blue`, `green`, `amber`, `danger`, `purple`, `fuchsia`, `rose`, `sky`, `golden` |
| `options` | `splitAction` |
| `sizes` | `sm`, `lg` |
| `styles` | `light`, `outline`, `solid` |
| `tokens` | `--bh-badge-flag-size`, `--bh-badge-flag-size-lg`, `--bh-badge-focus-ring-width`, `--bh-badge-icon-label-padding-x`, `--bh-badge-icon-label-padding-x-lg`, `--bh-badge-icon-size`, `--bh-badge-icon-size-lg`, `--bh-badge-outline-border-width`, `--bh-bg-accent-amber-default`, `--bh-bg-accent-amber-subtle`, `--bh-bg-accent-blue-bold`, `--bh-bg-accent-blue-subtle`, `--bh-bg-accent-fuchsia-default`, `--bh-bg-accent-fuchsia-subtle`, `--bh-bg-accent-golden-default`, `--bh-bg-accent-golden-subtle`, `--bh-bg-accent-green-default`, `--bh-bg-accent-green-subtle`, `--bh-bg-accent-purple-default`, `--bh-bg-accent-purple-subtle`, `--bh-bg-accent-red-default`, `--bh-bg-accent-red-subtle`, `--bh-bg-accent-rose-bold`, `--bh-bg-accent-rose-subtle`, `--bh-bg-accent-sky-base`, `--bh-bg-accent-sky-subtle`, `--bh-bg-neutral-bold`, `--bh-bg-neutral-subtle`, `--bh-border-accent-amber-strong`, `--bh-border-accent-amber-subtle`, `--bh-border-accent-blue-strong`, `--bh-border-accent-blue-subtle`, `--bh-border-accent-fuchsia-strong`, `--bh-border-accent-fuchsia-subtle`, `--bh-border-accent-golden-strong`, `--bh-border-accent-golden-subtle`, `--bh-border-accent-green-strong`, `--bh-border-accent-green-subtle`, `--bh-border-accent-purple-strong`, `--bh-border-accent-purple-subtle`, `--bh-border-accent-red-strong`, `--bh-border-accent-red-subtle`, `--bh-border-accent-rose-strong`, `--bh-border-accent-rose-subtle`, `--bh-border-accent-sky-strong`, `--bh-border-accent-sky-subtle`, `--bh-border-default`, `--bh-border-focus`, `--bh-border-focus-danger`, `--bh-border-strong`, `--bh-border-subtle`, `--bh-border-width-default`, `--bh-content-accent-amber-default`, `--bh-content-accent-amber-strong`, `--bh-content-accent-blue-default`, `--bh-content-accent-blue-strong`, `--bh-content-accent-fuchsia-default`, `--bh-content-accent-fuchsia-strong`, `--bh-content-accent-golden-default`, `--bh-content-accent-golden-strong`, `--bh-content-accent-green-default`, `--bh-content-accent-green-strong`, `--bh-content-accent-purple-default`, `--bh-content-accent-purple-strong`, `--bh-content-accent-red-default`, `--bh-content-accent-red-strong`, `--bh-content-accent-rose-default`, `--bh-content-accent-rose-strong`, `--bh-content-accent-sky-default`, `--bh-content-accent-sky-strong`, `--bh-content-default`, `--bh-content-link`, `--bh-content-muted`, `--bh-content-on-color`, `--bh-content-on-light`, `--bh-content-on-neutral`, `--bh-interactive-ghost-default`, `--bh-opacity-35`, `--bh-radius-full`, `--bh-radius-xs-2`, `--bh-space-2xl-14`, `--bh-space-5xl-24`, `--bh-space-md-8`, `--bh-space-none`, `--bh-space-sm-6`, `--bh-space-xl-12`, `--bh-space-xs-4`, `--bh-text-body-2xs-medium-font-size`, `--bh-text-body-2xs-medium-font-weight`, `--bh-text-body-2xs-medium-letter-spacing`, `--bh-text-body-2xs-medium-line-height`, `--bh-text-body-2xs-semibold-font-weight`, `--bh-text-body-3xs-medium-font-size`, `--bh-text-body-3xs-medium-font-weight`, `--bh-text-body-3xs-medium-letter-spacing`, `--bh-text-body-3xs-medium-line-height`, `--bh-text-body-3xs-semibold-font-weight` |
| `types` | `default`, `leading-icon`, `trailing-icon`, `dot`, `flag` |
<!-- registry-contract:end -->
