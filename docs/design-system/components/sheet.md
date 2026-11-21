# Sheet

<!-- component-status:start -->
> **Stable** component, available since 0.1.3. See the [release policy](../release-policy.md) for what each lifecycle promises.
<!-- component-status:end -->

Sheet is a Radix Dialog-based side or edge panel for contextual workflows that need more room than a popover but less interruption than a full modal. It supports logical `start` and `end` sides for RTL, plus top and bottom placements.

<!-- usage-guidance:start -->
## When to use

Generated from `recommendedFor` and `avoidWhen` in the component's registry contract.

### Use it for

- Editing or inspecting a record beside the page without leaving it
- Filters, settings, and navigation panels that slide in from an edge, including mobile menus

### Avoid

- Short confirmations; use Alert Dialog
- Centered tasks that need full attention; use Modal
- Panels that should stay open as part of the layout; use Resizable or a page region
<!-- usage-guidance:end -->

## API

```tsx
<Sheet>
  <SheetTrigger asChild>
    <Button>Open settings</Button>
  </SheetTrigger>
  <SheetContent side="end">
    <SheetHeader>
      <SheetTitle>Workspace settings</SheetTitle>
      <SheetDescription>Update billing and access for Atrib Labs.</SheetDescription>
    </SheetHeader>
    <SheetBody>...</SheetBody>
    <SheetFooter>...</SheetFooter>
  </SheetContent>
</Sheet>
```

| Part | Purpose |
| --- | --- |
| `Sheet`, `SheetTrigger`, `SheetClose`, `SheetPortal` | Radix Dialog shell |
| `SheetOverlay`, `SheetContent` | overlay and trapped panel |
| `SheetHeader`, `SheetTitle`, `SheetDescription` | accessible heading area |
| `SheetBody`, `SheetFooter` | scrollable content and actions |

| Prop | Values |
| --- | --- |
| `side` | `start`, `end`, `top`, `bottom` |
| `size` | `sm`, `default`, `lg` |
| `showCloseButton` | `boolean` |

## Token Contract

Sheet uses Banhaten overlay, raised surface, border, radius, shadow, spacing, typography, focus, and content tokens.

Start and end sheets follow the Figma Slideout panel: they float `8px` inside the viewport edge with a `12px` radius and a `border/subtle` stroke, and no shadow. Widths are `320px` (`sm`), `384px` (`default`), and `512px` (`lg`) from the width scale, capped at the viewport minus `16px`. The title is heading-sm medium (20/24). Top and bottom sheets stay edge-attached with a shadow.

## RTL

Use `side="start"` and `side="end"` instead of physical left/right placement. CSS logical edges place the panel on the right edge in LTR for `end`, and on the left edge in RTL.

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

Radix Dialog provides focus trap, Escape dismissal, outside dismissal, title/description wiring, and modal dialog semantics. Use Alert Dialog for destructive confirmations.

## Install

```bash
npx banhaten add sheet
```

## Examples

Primary registry example: `examples/sheet-demo.tsx`.

Open the live component page or run `npx banhaten docs sheet` to inspect source files, install command, and examples.

## RTL Rules

- `inheritsDirection`: true
- `placement`: Use side="start" and side="end" for logical placement; CSS start/end edges mirror under RTL.
- `textDirection`: Title and description use dir="auto" for Arabic and English copy.
- `semantics`: Radix Dialog handles modal semantics, focus trapping, and dismissal.

<!-- recent-changes:start -->
## Recent changes

Generated from CHANGELOG.md by `npm run changes:build`. The [changelog](../../../CHANGELOG.md) has changes across the system.

### 0.12.0 (2026-11-17)

- **Changed:** **Sheet**: `start` and `end` sheets float 8px from the edge with a 12px radius at 340, 400 and 500px wide.
<!-- recent-changes:end -->

<!-- registry-contract:start -->
## Registry Contract

This table is generated from `registry/index.json`; edit the component-owned source under `registry/catalog/components/`, not this table or the compiled index.
`supportedExports` is the exhaustive runtime import contract grouped by source module. `parts` is an ordered, non-exhaustive anatomy list.

| Field | Values |
| --- | --- |
| `lifecycle` | `stable` |
| `since` | `0.1.3` |
| `supportedExports` | `components/sheet.tsx: Sheet, SheetBody, SheetClose, SheetCloseButton, SheetContent, SheetDescription, SheetFooter, SheetHeader, SheetOverlay, SheetPortal, SheetTitle, SheetTrigger, sheetContentVariants` |
| `parts` | `Sheet`, `SheetTrigger`, `SheetContent`, `SheetHeader`, `SheetTitle`, `SheetDescription`, `SheetBody`, `SheetFooter`, `SheetClose`, `SheetCloseButton`, `SheetOverlay`, `SheetPortal` |
| `registryDependencies` | None |
| `features` | `focus trap`, `outside dismissal`, `Escape dismissal`, `logical sides`, `scrollable body`, `footer actions` |
| `sides` | `start`, `end`, `top`, `bottom` |
| `sizes` | `sm`, `default`, `lg` |
| `tokens` | `--bh-bg-backdrop`, `--bh-bg-raised`, `--bh-border-subtle`, `--bh-content-default`, `--bh-content-subtle`, `--bh-icon-stroke-200`, `--bh-interactive-ghost-hover`, `--bh-radius-2xl-12`, `--bh-radius-full`, `--bh-space-12xl-128`, `--bh-space-16xl-256`, `--bh-space-17xl-288`, `--bh-space-3xl-16`, `--bh-space-4xl-20`, `--bh-space-5xl-24`, `--bh-space-6xl-32`, `--bh-space-8xl-48`, `--bh-space-9xl-64`, `--bh-space-lg-10`, `--bh-space-md-8`, `--bh-space-xs-4`, `--bh-text-body-sm-regular-font-size`, `--bh-text-body-sm-regular-font-weight`, `--bh-text-body-sm-regular-letter-spacing`, `--bh-text-body-sm-regular-line-height`, `--bh-text-heading-sm-medium-font-size`, `--bh-text-heading-sm-medium-font-weight`, `--bh-text-heading-sm-medium-letter-spacing`, `--bh-text-heading-sm-medium-line-height`, `--bh-width-lg-512`, `--bh-width-sm-384`, `--bh-width-xs-320`, `--bh-z-overlay`, `--elevation-component-default`, `--elevation-component-focus-ring-sm` |
<!-- registry-contract:end -->
