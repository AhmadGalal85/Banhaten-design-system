# Tooltip

<!-- component-status:start -->
> **Stable** component, available since 0.1.1. See the [release policy](../release-policy.md) for what each lifecycle promises.
>
> **Figma:** [library page](https://www.figma.com/design/LVAWtr5A5oEcAvsBmk6vdt/Banhaten-Design-system-3.0?node-id=180-9939), main components [Tooltip](https://www.figma.com/design/LVAWtr5A5oEcAvsBmk6vdt/Banhaten-Design-system-3.0?node-id=180-9941).
<!-- component-status:end -->

Tooltip is a Radix Tooltip-backed help surface matched to the Figma tooltip matrix. It supports dark and default surfaces, small and large sizes, shortcut and close slots, logical pointer positions, tokenized elevation, and RTL-safe layout.

<!-- usage-guidance:start -->
## When to use

Generated from `recommendedFor` and `avoidWhen` in the component's registry contract.

### Use it for

- Naming icon-only buttons and showing their keyboard shortcut
- A short hint about a truncated label or an unfamiliar control
- Reading values along a wide target, such as a timeline bar or a progress bar, with trackCursor

### Avoid

- Content with links, buttons, or more than a sentence; use Popover or Hover Card
- Information users need before they act, such as errors or requirements; show it inline
- Touch-first surfaces where hover does not exist
<!-- usage-guidance:end -->

## Install

```bash
npx banhaten add tooltip
```

## Anatomy

- `TooltipProvider`: shared Radix provider for delay timing.
- `Tooltip`: root tooltip wrapper.
- `TooltipTrigger`: trigger element.
- `TooltipContent`: positioned surface with pointer, title, support text, shortcut, and close affordance.
- `TooltipShortcut`: direction-isolated physical shortcut slot.
- `TooltipCloseButton`: optional close affordance.

## Example

```tsx
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { Button } from "@/components/ui/button"

export function Example() {
  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button variant="secondary">Details</Button>
        </TooltipTrigger>
        <TooltipContent pointerPosition="top-center" size="lg">
          More information
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  )
}
```

## Variants

| Prop | Values |
| --- | --- |
| `variant` | `dark`, `default` |
| `size` | `sm`, `lg` |
| `pointerPosition` | `top-left`, `top-center`, `top-right`, `bottom-left`, `bottom-center`, `bottom-right`, `center-left`, `center-right`, `none` |
| `showPointer` | `boolean` |
| `trackCursor` | `none` (default), `both`, `x`, `y`, set on `Tooltip` |
| `icon` | `ReactNode`, large size only: a decorative 16px icon before the title |

The small size wraps after 240px (`--bh-tooltip-sm-max-width`), so a sentence breaks over lines instead of running out as one long line. Short labels still hug their text. Wrapped labels and support text use `text-wrap: pretty`, so the last line never holds a single word.

The large size takes an `icon` beside the title, on `content/on-color` (dark) or `content/subtle` (default). Give the icon a status color class for a warning or a lock. Keep buttons and links out of tooltips; use a Popover for message + actions, checklists, progress or usage.

## Follow the cursor

On a wide target, a fixed tooltip can open far from the cursor. Set `trackCursor` on `Tooltip` to keep it close:

```tsx
<Tooltip trackCursor="x">
  <TooltipTrigger asChild>{bar}</TooltipTrigger>
  <TooltipContent showShortcut={false}>Parcel out for delivery</TooltipContent>
</Tooltip>
```

- `x` slides along the target and stays above it. Use it for timeline bars, progress bars and table rows.
- `y` moves up and down beside or over the target. Use it for tall targets.
- `both` stays next to the cursor. Use it for large areas such as a map or an image.
- Leave it off for buttons and icons, where the fixed tooltip is already close.

A tooltip that follows the cursor sits above it without a pointer. Pass `pointerPosition` to add one; its tip lines up with the cursor. Near the edge of the screen the tooltip flips to the other side or stops at the edge. Opened with the keyboard, it appears at the trigger as usual.

With `both` and `y` the tooltip closes as soon as the cursor leaves the trigger, because the cursor cannot reach it. Keep anything people may want to select or read slowly in a fixed tooltip.

## RTL

Tooltip content uses inherited direction and `dir="auto"` text. `TooltipShortcut` defaults to `dir="ltr"` so physical modifiers and keys do not reorder inside RTL tooltips. Top and bottom left/right positions map to logical start/end in RTL, while center-left and center-right remain physical sides to match the Figma matrix.

## API

Supported runtime exports: `Tooltip`, `TooltipCloseButton`, `TooltipContent`, `TooltipPortal`, `TooltipProvider`, `TooltipRoot`, `TooltipShortcut`, `TooltipTrigger`, `tooltipContentVariants`.

| Contract | Values |
| --- | --- |
| `variants` | `dark`, `default` |
| `sizes` | `sm`, `lg` |

## Examples

Primary registry example: `examples/tooltip-demo.tsx`.

Open the live component page or run `npx banhaten docs tooltip` to inspect source files, install command, and examples.

## Token Contract

Component styles must resolve through Banhaten semantic tokens, component aliases, or documented exception-ledger values.
Do not add raw colors, pixel values, opacity utilities, z-index values, durations, or shadow literals directly to component source.
Covered source files: `components/tooltip.tsx`.

## RTL Rules

- `inheritsDirection`: true
- `spacing`: Uses inherited direction with flex layout so label/shortcut and text/close order mirror naturally.
- `pointerPlacement`: Top and bottom left/right positions map to logical start/end in RTL. Center-left and center-right remain physical sides to match the Figma matrix.
- `textDirection`: Labels and support text use dir="auto" for Arabic and English copy.
- `shortcutDirection`: TooltipShortcut defaults to dir="ltr" so physical key order remains stable inside RTL content.

<!-- accessibility-status:start -->
## Accessibility status

Generated from the test suite by `npm run a11y:status`. A check reads Tested only when a test case backs it.

| Check | Status | Evidence |
| --- | --- | --- |
| Automated scan | Covered by CI | axe-core scans the component's playground page on every run in `playground/e2e/component-quality.spec.ts`. |
| Keyboard | Tested, 1 test | `playground/e2e/tooltip-track-cursor.spec.ts` (1) |
| Roles, names and states | Tested, 7 tests | `playground/e2e/tooltip-shortcut-direction.spec.ts` (1), `playground/e2e/tooltip-track-cursor.spec.ts` (4), `playground/src/test/tooltip-popover-parts.test.tsx` (1), `playground/src/test/tooltip-press.test.tsx` (1) |
| Right to left | Covered by CI | `playground/e2e/component-quality.spec.ts` renders the page right to left at 324px and checks the direction and overflow. Plus `playground/e2e/tooltip-shortcut-direction.spec.ts` (1), `playground/src/test/tooltip-direction.test.tsx` (1). |
| Screen reader | Not tested | No manual pass with NVDA, JAWS or VoiceOver is recorded yet. |
<!-- accessibility-status:end -->

## Accessibility

This component relies on `@radix-ui/react-tooltip` for its base accessibility behavior. Keep required labels, titles, descriptions, and focusable trigger/content relationships intact when composing it.

<!-- recent-changes:start -->
## Recent changes

Generated from CHANGELOG.md by `npm run changes:build`. The [changelog](../../../CHANGELOG.md) has changes across the system.

### Next release

- **Added:** **Tooltip**: `trackCursor` on `Tooltip` keeps the tooltip beside the cursor on wide targets: `both`, sideways only (`x`) or up and down only (`y`). The default, `none`, keeps it at the trigger. Opened with the keyboard, it always appears at the trigger.
- **Changed:** **Tooltip**: opens in 150ms and closes in 80ms. Moving along a row of triggers shows the next one at once.

### 0.15.0 (2026-12-20)

- **Added:** `TooltipContent` takes an `icon` for the large size: a decorative 16px icon before the title (`--bh-tooltip-icon-size`), on-color in the dark style and subtle in the default style. Pass a status color class on the icon for a warning or a lock.

### 0.14.0 (2026-11-30)

- **Added:** `TooltipContent` takes a `container`, the element the tooltip is portalled into (default `document.body`), as Radix's portal does. Use it to keep a tooltip inside a scrolling panel or a shadow root.
<!-- recent-changes:end -->

<!-- registry-contract:start -->
## Registry Contract

This table is generated from `registry/index.json`; edit the component-owned source under `registry/catalog/components/`, not this table or the compiled index.
`supportedExports` is the exhaustive runtime import contract grouped by source module. `parts` is an ordered, non-exhaustive anatomy list.

| Field | Values |
| --- | --- |
| `lifecycle` | `stable` |
| `since` | `0.1.1` |
| `supportedExports` | `components/tooltip.tsx: Tooltip, TooltipCloseButton, TooltipContent, TooltipPortal, TooltipProvider, TooltipRoot, TooltipShortcut, TooltipTrigger, tooltipContentVariants` |
| `parts` | `Tooltip`, `TooltipRoot`, `TooltipTrigger`, `TooltipContent`, `TooltipProvider`, `TooltipPortal`, `TooltipShortcut`, `TooltipCloseButton` |
| `registryDependencies` | `kbd` |
| `props.trackCursor` | `"none" \| "both" \| "x" \| "y"; default "none"; Tooltip only: keeps the tooltip beside the cursor while it moves over the trigger, in both directions, sideways only (x) or up and down only (y). It then sits above the cursor without a pointer unless pointerPosition is set. Keyboard focus still places it at the trigger.` |
| `props.dir` | `"ltr" \| "rtl" \| "auto"; default "ltr"; TooltipShortcut only: keeps key glyphs in physical order inside RTL tooltips. Override only for localized non-shortcut text.` |
| `pointerPositions` | `top-left`, `top-center`, `top-right`, `bottom-left`, `bottom-center`, `bottom-right`, `center-right`, `center-left`, `none` |
| `sizes` | `sm`, `lg` |
| `tokens` | `--bh-bg-always-dark`, `--bh-bg-neutral-soft`, `--bh-bg-neutral-subtle`, `--bh-bg-raised`, `--bh-border-inverse-subtle`, `--bh-border-subtle`, `--bh-border-width-default`, `--bh-content-default`, `--bh-content-on-color`, `--bh-content-subtle`, `--bh-font-family`, `--bh-interactive-ghost-hover`, `--bh-press-scale-current`, `--bh-radius-full`, `--bh-radius-sm-4`, `--bh-scale-press-icon`, `--bh-shadow-behind`, `--bh-space-md-8`, `--bh-space-none`, `--bh-space-xl-12`, `--bh-space-xs-4`, `--bh-surface-ring`, `--bh-text-base-letter-spacing`, `--bh-text-body-2xs-medium-font-size`, `--bh-text-body-2xs-medium-font-weight`, `--bh-text-body-2xs-medium-letter-spacing`, `--bh-text-body-2xs-medium-line-height`, `--bh-text-body-2xs-regular-font-size`, `--bh-text-body-2xs-regular-font-weight`, `--bh-text-body-2xs-regular-letter-spacing`, `--bh-text-body-2xs-regular-line-height`, `--bh-text-body-sm-medium-font-size`, `--bh-text-body-sm-medium-font-weight`, `--bh-text-body-sm-medium-letter-spacing`, `--bh-text-body-sm-medium-line-height`, `--bh-tooltip-bg`, `--bh-tooltip-close-fg`, `--bh-tooltip-close-icon-size`, `--bh-tooltip-close-size`, `--bh-tooltip-elevation`, `--bh-tooltip-elevation-shadow`, `--bh-tooltip-fg`, `--bh-tooltip-icon-fg`, `--bh-tooltip-icon-size`, `--bh-tooltip-lg-padding`, `--bh-tooltip-lg-radius`, `--bh-tooltip-lg-width`, `--bh-tooltip-max-width`, `--bh-tooltip-pointer-inline-offset`, `--bh-tooltip-pointer-width`, `--bh-tooltip-ring`, `--bh-tooltip-shortcut-bg`, `--bh-tooltip-shortcut-border`, `--bh-tooltip-shortcut-height`, `--bh-tooltip-shortcut-min-width`, `--bh-tooltip-sm-max-width`, `--bh-tooltip-sm-padding-x`, `--bh-tooltip-sm-padding-y`, `--bh-tooltip-sm-radius`, `--bh-z-overlay`, `--bh-z-raised`, `--elevation-04`, `--elevation-04-ring`, `--elevation-04-shadow`, `--elevation-button-focus` |
| `variants` | `dark`, `default` |
<!-- registry-contract:end -->
