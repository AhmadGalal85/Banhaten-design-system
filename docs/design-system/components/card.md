# Card

<!-- component-status:start -->
> **Stable** component, available since 0.1.1. See the [release policy](../release-policy.md) for what each lifecycle promises.
>
> **Figma:** [library page](https://www.figma.com/design/LVAWtr5A5oEcAvsBmk6vdt/Banhaten-Design-system-3.0?node-id=242-4991), main components [Card Vertical](https://www.figma.com/design/LVAWtr5A5oEcAvsBmk6vdt/Banhaten-Design-system-3.0?node-id=242-5507), [Card Horizontal](https://www.figma.com/design/LVAWtr5A5oEcAvsBmk6vdt/Banhaten-Design-system-3.0?node-id=242-5608), [Card profile](https://www.figma.com/design/LVAWtr5A5oEcAvsBmk6vdt/Banhaten-Design-system-3.0?node-id=242-5384).
<!-- component-status:end -->

Card is a token-built surface primitive for product summaries, media tiles, and action panels. It supports vertical and horizontal layouts, leading and trailing image treatments, full-image cards, desktop/mobile spacing, footer actions, and RTL-safe text.

Use `CardSurface` when a product-specific composition needs the owned Banhaten card surface while supplying its own internal layout.

```tsx
<CardSurface>
  <h3>Custom metric content</h3>
</CardSurface>
```

<!-- usage-guidance:start -->
## When to use

Generated from `recommendedFor` and `avoidWhen` in the component's registry contract.

### Use it for

- One self-contained item, such as an article, product, or plan, with media, copy, and actions
- Grids and carousels of comparable items

### Avoid

- Dense rows of records; use Table or Item
- Wrapping a whole page section just for a border; use layout and Divider
- Nesting cards inside cards
<!-- usage-guidance:end -->

<!-- do-dont:start -->
## Do and don't

Generated from `doDont` in the component's registry contract.

| Do | Don't |
| --- | --- |
| Use a Card for one self-contained item, such as an article, product or plan, with its media, copy and actions. | Lay out dense lists of records as cards. Use Table or Item so rows can be scanned and compared. |
| Separate page sections with spacing and Divider. | Wrap a whole page section in a Card just to get a border. |
| Keep cards one level deep, and use layout inside a card to group its content. | Nest cards inside cards. |
<!-- do-dont:end -->

## Install

```bash
npx banhaten add card
```

## Anatomy

- `Card`: root surface with title, subtitle, description, media, and optional footer composition.
- `CardMedia`: image/media slot with leading, trailing, or full-image treatment.
- `CardFooter`: supporting metadata or action area.
- `CardActions`: Button-composed primary and secondary actions.

## Example

```tsx
import { Card } from "@/components/ui/card"

export function Example() {
  return (
    <Card
      title="Weekend art class"
      subtitle="Saturday · 2 hours"
      description="A relaxed painting class for beginners. All materials are included."
      orientation="horizontal"
      type="leading-image"
    />
  )
}
```

## Variants

| Prop | Values |
| --- | --- |
| `orientation` | `vertical`, `horizontal` |
| `type` | `leading-image`, `trailing-image`, `full-image` |
| `breakpoint` | `desktop`, `mobile` |
| `size` | `default`, `comfortable` |
| `dir` | inherited, `ltr`, `rtl` |

## Comfortable size

`size="comfortable"` is the panel inside an app shell. It keeps the card surface, background and 1px inset edge, and uses a `12px` radius (`--bh-card-comfortable-radius`) where the library cards use `16px`. `Card` and `CardSurface` both take it, and both render `data-size`.

```tsx
<CardSurface size="comfortable" className="p-[var(--bh-space-5xl-24)]">
  <h2>Position details</h2>
</CardSurface>
```

## RTL

Card uses logical spacing, inherited direction, and `dir="auto"` copy wrappers so title, subtitle, description, footer actions, and menu affordances mirror naturally.

## API

Supported runtime exports: `Card`, `CardActions`, `CardFooter`, `CardMedia`, `CardSurface`, `cardVariants`.

| Contract | Values |
| --- | --- |
| `types` | `leading-image`, `trailing-image`, `full-image` |
| `orientations` | `vertical`, `horizontal` |

## Examples

Primary registry example: `examples/card-demo.tsx`.

Open the live component page or run `npx banhaten docs card` to inspect source files, install command, and examples.

## Token Contract

Component styles must resolve through Banhaten semantic tokens, component aliases, or documented exception-ledger values.
Do not add raw colors, pixel values, opacity utilities, z-index values, durations, or shadow literals directly to component source.
Covered source files: `components/card.tsx`, `assets/images/art-01.jpg`.

## RTL Rules

- `inheritsDirection`: true
- `spacing`: Uses logical direction, text-start behavior, and dir="auto" copy so title, subtitle, description, footer actions, and menu affordance mirror naturally.
- `actions`: The default footer composes the existing Button primitive and keeps action order logical in LTR and RTL.

<!-- accessibility-status:start -->
## Accessibility status

Generated from the test suite by `npm run a11y:status`. A check reads Tested only when a test case backs it.

| Check | Status | Evidence |
| --- | --- | --- |
| Automated scan | Covered by CI | axe-core scans the component's playground page on every run in `playground/e2e/component-quality.spec.ts`. |
| Keyboard | Not tested | No component test presses keys yet. |
| Roles, names and states | Tested, 1 test | `playground/src/test/component-smoke.test.tsx` (1) |
| Right to left | Covered by CI | `playground/e2e/component-quality.spec.ts` renders the page right to left at 324px and checks the direction and overflow. |
| Screen reader | Not tested | No manual pass with NVDA, JAWS or VoiceOver is recorded yet. |
<!-- accessibility-status:end -->

## Accessibility

Keep native semantics, accessible names, keyboard reachability, focus-visible treatment, and status/error announcements intact when composing this component.

<!-- recent-changes:start -->
## Recent changes

Generated from CHANGELOG.md by `npm run changes:build`. The [changelog](../../../CHANGELOG.md) has changes across the system.

### 0.14.0 (2026-11-30)

- **Fixed:** Card actions span the full content width in vertical and mobile cards, in both directions, as in Figma. They were capped at 360px, which left a gap beside the buttons (on the left in right-to-left cards). Only horizontal desktop cards keep the compact 360px action row.

### 0.6.0 (2026-10-28)

- **Added:** Card and CardSurface `size="comfortable"` for panels in an app shell: the same surface and 1px inset edge with a 12px radius (`--bh-card-comfortable-radius`) instead of the library card's 16px. Both render `data-size`.
<!-- recent-changes:end -->

<!-- registry-contract:start -->
## Registry Contract

This table is generated from `registry/index.json`; edit the component-owned source under `registry/catalog/components/`, not this table or the compiled index.
`supportedExports` is the exhaustive runtime import contract grouped by source module. `parts` is an ordered, non-exhaustive anatomy list.

| Field | Values |
| --- | --- |
| `lifecycle` | `stable` |
| `since` | `0.1.1` |
| `supportedExports` | `components/card.tsx: Card, CardActions, CardFooter, CardMedia, CardSurface, cardVariants` |
| `parts` | `Card`, `CardSurface`, `CardMedia`, `CardFooter`, `CardActions` |
| `registryDependencies` | `button` |
| `props.Card.size` | `"default" \| "comfortable"; default "default"; comfortable is the panel inside an app shell: the same surface and 1px inset edge with a 12px radius instead of the library card's 16px.` |
| `props.CardSurface.size` | `"default" \| "comfortable"; default "default"; The same sizes as Card, for compositions that bring their own layout.` |
| `breakpoints` | `desktop`, `mobile` |
| `orientations` | `vertical`, `horizontal` |
| `sizes` | `default`, `comfortable` |
| `tokens` | `--bh-bg-accent-green-subtle`, `--bh-bg-accent-sky-subtle`, `--bh-bg-neutral-subtle`, `--bh-bg-raised`, `--bh-border-subtle`, `--bh-border-width-default`, `--bh-card-actions-max-width`, `--bh-card-bg`, `--bh-card-border`, `--bh-card-comfortable-radius`, `--bh-card-content-padding`, `--bh-card-desktop-content-padding`, `--bh-card-desktop-full-height`, `--bh-card-desktop-horizontal-padding`, `--bh-card-desktop-media-height`, `--bh-card-full-height`, `--bh-card-horizontal-media-width`, `--bh-card-horizontal-min-height`, `--bh-card-horizontal-padding`, `--bh-card-horizontal-width`, `--bh-card-media-height`, `--bh-card-media-overlay`, `--bh-card-mobile-content-padding`, `--bh-card-mobile-full-height`, `--bh-card-mobile-horizontal-padding`, `--bh-card-mobile-media-height`, `--bh-card-more-icon-size`, `--bh-card-more-size`, `--bh-card-radius`, `--bh-card-vertical-width`, `--bh-content-default`, `--bh-content-on-color`, `--bh-content-subtle`, `--bh-control-default`, `--bh-interactive-ghost-hover`, `--bh-press-scale-current`, `--bh-radius-3xl-16`, `--bh-scale-press-icon`, `--bh-space-3xl-16`, `--bh-space-5xl-24`, `--bh-space-6xl-32`, `--bh-space-md-8`, `--bh-space-xl-12`, `--bh-space-xxs-2`, `--bh-text-body-lg-regular-font-size`, `--bh-text-body-lg-regular-font-weight`, `--bh-text-body-lg-regular-letter-spacing`, `--bh-text-body-lg-regular-line-height`, `--bh-text-body-md-regular-font-size`, `--bh-text-body-md-regular-font-weight`, `--bh-text-body-md-regular-letter-spacing`, `--bh-text-body-md-regular-line-height`, `--bh-text-heading-sm-semibold-font-size`, `--bh-text-heading-sm-semibold-font-weight`, `--bh-text-heading-sm-semibold-letter-spacing`, `--bh-text-heading-sm-semibold-line-height`, `--elevation-button-focus` |
| `types` | `leading-image`, `trailing-image`, `full-image` |
<!-- registry-contract:end -->
