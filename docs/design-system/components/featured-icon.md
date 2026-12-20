# Featured Icon

<!-- component-status:start -->
> **Beta** component, not released yet. See the [release policy](../release-policy.md) for what each lifecycle promises.
>
> **Figma:** [library page](https://www.figma.com/design/LVAWtr5A5oEcAvsBmk6vdt/Banhaten-Design-system-3.0?node-id=165-9550), main components [Featured Icon](https://www.figma.com/design/LVAWtr5A5oEcAvsBmk6vdt/Banhaten-Design-system-3.0?node-id=210-53948).
<!-- component-status:end -->

`FeaturedIcon` puts one icon on a tinted tile to mark the subject of a card, settings row, onboarding step, notice or empty state. It matches the Featured Icon component on the Assets page of the Figma library.

<!-- usage-guidance:start -->
## When to use

Generated from `recommendedFor` and `avoidWhen` in the component's registry contract.

### Use it for

- Marking the subject of a card, settings row, onboarding step, or empty state with one icon
- The icon at the top of a Modal or Alert Dialog, colored by its intent

### Avoid

- A clickable icon; use an icon Button
- A person or a company; use Avatar or Company Logo
- Status beside a label; use Badge or Status Dot
<!-- usage-guidance:end -->

## API

```tsx
import { FeaturedIcon } from "@/components/ui/featured-icon"

<FeaturedIcon color="brand" size="lg" variant="circle-light">
  <RocketLaunchIcon />
</FeaturedIcon>
```

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `"circle-light" \| "square-white" \| "solid-circle" \| "solid-square"` | `"circle-light"` | Tinted circle, raised tile with a 1px line, or a filled circle or square with the icon on color. |
| `color` | `"default" \| "brand" \| "success" \| "info" \| "warning" \| "danger"` | `"default"` | Tint and icon color. |
| `size` | `"sm" \| "lg" \| "xl"` | `"sm"` | 32, 48 or 60px tiles with 20, 24 or 32px icons. |
| `aria-label` | `string` | – | Names the icon and gives it `role="img"`. |

The child is the icon. The tile sizes it, so the icon needs no size class.

## Install

Preview only. Installation will be available after the first npm release.

## Examples

Primary registry example: `examples/featured-icon-demo.tsx`.

## Token Contract

Tints use `--bh-bg-{status}-subtle` with `--bh-content-{status}-default` icons; solid tiles use `--bh-bg-{status}-default` with `--bh-content-on-color` (`--bh-content-on-brand` for brand). `default` is `--bh-bg-neutral-soft` with `--bh-content-subtle`. The square-white tile is `--bh-bg-raised` with a `--bh-border-subtle` outline drawn inside its edge. Square corners are `--bh-radius-lg-8`, `--bh-radius-2xl-12` and `--bh-radius-3xl-16` by size.

Covered source files: `components/featured-icon.tsx`.

## RTL Rules

- The tile is symmetric and needs no mirroring.
- Mark a directional icon inside it with `data-rtl-flip="true"`.

<!-- accessibility-status:start -->
## Accessibility status

Generated from the test suite by `npm run a11y:status`. A check reads Tested only when a test case backs it.

| Check | Status | Evidence |
| --- | --- | --- |
| Automated scan | Covered by CI | axe-core scans the component's playground page on every run in `playground/e2e/component-quality.spec.ts`. |
| Keyboard | Not tested | No component test presses keys yet. |
| Roles, names and states | Tested, 2 tests | `playground/src/test/featured-icon.test.tsx` (2) |
| Right to left | Covered by CI | `playground/e2e/component-quality.spec.ts` renders the page right to left at 324px and checks the direction and overflow. |
| Screen reader | Not tested | No manual pass with NVDA, JAWS or VoiceOver is recorded yet. |
<!-- accessibility-status:end -->

## Accessibility

The tile is `aria-hidden` by default, because text beside it says the same thing. When it stands alone and carries meaning, pass `aria-label`: it then renders as `role="img"` with that name. Colors are decoration; never let a tint be the only sign of a status.

<!-- recent-changes:start -->
## Recent changes

Generated from CHANGELOG.md by `npm run changes:build`. The [changelog](../../../CHANGELOG.md) has changes across the system.

### Next release

- **Added:** `FeaturedIcon` (beta): an icon on a tinted tile for cards, steps, notices and empty states, from the Featured Icon component on the Figma Assets page. `variant` is `circle-light` (the default), `square-white`, `solid-circle` or `solid-square`; `color` is `default`, `brand`, `success`, `info`, `warning` or `danger`; `size` is `sm` (32), `lg` (48) or `xl` (60). It is decorative unless it gets an `aria-label`.
<!-- recent-changes:end -->

<!-- registry-contract:start -->
## Registry Contract

This table is generated from `registry/index.json`; edit the component-owned source under `registry/catalog/components/`, not this table or the compiled index.
`supportedExports` is the exhaustive runtime import contract grouped by source module. `parts` is an ordered, non-exhaustive anatomy list.

| Field | Values |
| --- | --- |
| `lifecycle` | `beta` |
| `since` | `unreleased` |
| `supportedExports` | `components/featured-icon.tsx: FeaturedIcon, featuredIconVariants` |
| `parts` | `FeaturedIcon` |
| `registryDependencies` | None |
| `props.variant` | `"circle-light" \| "square-white" \| "solid-circle" \| "solid-square"; default "circle-light"; circle-light is a tinted circle; square-white a raised tile with a 1px subtle line; solid-circle and solid-square fill the tile and put the icon on color.` |
| `props.color` | `"default" \| "brand" \| "success" \| "info" \| "warning" \| "danger"; default "default"; Sets the tint and icon color. default is neutral.` |
| `props.size` | `"sm" \| "lg" \| "xl"; default "sm"; 32, 48, or 60px tiles with 20, 24, or 32px icons. Square corners scale with the tile: 8, 12, or 16px.` |
| `props.aria-label` | `string; default null; Names the icon and gives it role="img". Without it the tile is aria-hidden, as a decoration beside text that says the same thing.` |
| `colors` | `default`, `brand`, `success`, `info`, `warning`, `danger` |
| `sizes` | `sm`, `lg`, `xl` |
| `tokens` | `--bh-bg-brand-default`, `--bh-bg-brand-subtle`, `--bh-bg-danger-default`, `--bh-bg-danger-subtle`, `--bh-bg-info-default`, `--bh-bg-info-subtle`, `--bh-bg-neutral-default`, `--bh-bg-neutral-soft`, `--bh-bg-raised`, `--bh-bg-success-default`, `--bh-bg-success-subtle`, `--bh-bg-warning-default`, `--bh-bg-warning-subtle`, `--bh-border-subtle`, `--bh-border-width-default`, `--bh-content-brand-default`, `--bh-content-danger-default`, `--bh-content-information-default`, `--bh-content-on-brand`, `--bh-content-on-color`, `--bh-content-subtle`, `--bh-content-success-default`, `--bh-content-warning-default`, `--bh-radius-2xl-12`, `--bh-radius-3xl-16`, `--bh-radius-full`, `--bh-radius-lg-8`, `--bh-space-4xl-20`, `--bh-space-5xl-24`, `--bh-space-6xl-32`, `--bh-space-8xl-48`, `--bh-space-xl-12` |
| `variants` | `circle-light`, `square-white`, `solid-circle`, `solid-square` |
<!-- registry-contract:end -->
