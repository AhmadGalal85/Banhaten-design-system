# Sheet

<!-- component-status:start -->
> **Deprecated** component, available since 0.1.3. See the [release policy](../release-policy.md) for what each lifecycle promises.
<!-- component-status:end -->

Sheet was the overlay edge panel. It is now Slideout: every Sheet part forwards to the Slideout part of the same name.

## Deprecation

Sheet remains available in 0.15.0 for existing projects. Use Slideout for new code. The planned removal has been deferred.

Rename each part and the import:

```tsx
// Before
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet"

<Sheet>
  <SheetContent size="default">
    <SheetHeader>
      <SheetTitle>Workspace settings</SheetTitle>
    </SheetHeader>
  </SheetContent>
</Sheet>

// After
import { Slideout, SlideoutContent, SlideoutHeader, SlideoutTitle } from "@/components/ui/slideout"

<Slideout>
  <SlideoutContent size="md">
    <SlideoutHeader>
      <SlideoutTitle>Workspace settings</SlideoutTitle>
    </SlideoutHeader>
  </SlideoutContent>
</Slideout>
```

`size="default"` is `size="md"`. See [Slideout](./slideout.md) for the full API, including the `floating` and `full` variants.

<!-- usage-guidance:start -->
## When to use

Generated from `recommendedFor` and `avoidWhen` in the component's registry contract.

### Use it for

- Maintaining existing projects while migrating to Slideout

### Avoid

- Any new edge panel; use Slideout
- Short confirmations; use Alert Dialog
- Centered tasks that need full attention; use Modal
<!-- usage-guidance:end -->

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

## Install

```bash
npx banhaten add sheet
```

This installs Slideout too, since Sheet forwards to it.

<!-- recent-changes:start -->
## Recent changes

Generated from CHANGELOG.md by `npm run changes:build`. The [changelog](../../../CHANGELOG.md) has changes across the system.

### 0.15.0 (2026-12-20)

- **Migration:** `Sheet` remains a deprecated alias of Slideout in 0.15.0. Move its parts to the matching Slideout exports.

### 0.14.0 (2026-11-30)

- **Deprecated:** `Sheet` (`Sheet`, `SheetTrigger`, `SheetContent`, `SheetHeader`, `SheetTitle`, `SheetDescription`, `SheetBody`, `SheetFooter`, `SheetClose`, `SheetCloseButton`, `SheetOverlay`, `SheetPortal`, `sheetContentVariants`) is deprecated and will be removed in 0.15.0. Sheet and Slideout were two components for one panel: Sheet worked but didn't match Figma, and Slideout matched Figma but didn't open. Every Sheet part now forwards to the Slideout part of the same name, so Sheets take the Figma look: a 64px header with a divider and a 32px close button, 20px body padding, and footer buttons side by side in equal columns. `size="default"` maps to `md`. Its docs page has moved out of the Components list to the Internal group. Migration: rename `Sheet*` to `Slideout*`, import from `@/components/ui/slideout`, and rename `size="default"` to `size="md"`.

### 0.12.0 (2026-11-17)

- **Changed:** **Sheet**: `start` and `end` sheets float 8px from the edge with a 12px radius at 340, 400 and 500px wide.
<!-- recent-changes:end -->

<!-- registry-contract:start -->
## Registry Contract

This table is generated from `registry/index.json`; edit the component-owned source under `registry/catalog/components/`, not this table or the compiled index.
`supportedExports` is the exhaustive runtime import contract grouped by source module. `parts` is an ordered, non-exhaustive anatomy list.

| Field | Values |
| --- | --- |
| `lifecycle` | `deprecated` |
| `since` | `0.1.3` |
| `supportedExports` | `components/sheet.tsx: Sheet, SheetBody, SheetClose, SheetCloseButton, SheetContent, SheetDescription, SheetFooter, SheetHeader, SheetOverlay, SheetPortal, SheetTitle, SheetTrigger, sheetContentVariants` |
| `parts` | `Sheet`, `SheetTrigger`, `SheetContent`, `SheetHeader`, `SheetTitle`, `SheetDescription`, `SheetBody`, `SheetFooter`, `SheetClose`, `SheetCloseButton`, `SheetOverlay`, `SheetPortal` |
| `registryDependencies` | `slideout` |
| `features` | `focus trap`, `outside dismissal`, `Escape dismissal`, `logical sides`, `scrollable body`, `footer actions` |
| `sides` | `start`, `end`, `top`, `bottom` |
| `sizes` | `sm`, `default`, `lg` |
<!-- registry-contract:end -->

## API

Supported runtime exports: `Sheet`, `SheetBody`, `SheetClose`, `SheetCloseButton`, `SheetContent`, `SheetDescription`, `SheetFooter`, `SheetHeader`, `SheetOverlay`, `SheetPortal`, `SheetTitle`, `SheetTrigger`, `sheetContentVariants`.
Documented composition parts: `Sheet`, `SheetTrigger`, `SheetContent`, `SheetHeader`, `SheetTitle`, `SheetDescription`, `SheetBody`, `SheetFooter`, `SheetClose`, `SheetCloseButton`, `SheetOverlay`, `SheetPortal`.

| Contract | Type / values | Default | Description |
| --- | --- | --- | --- |
| `sides` | `start`, `end`, `top`, `bottom` | - | Supported values |
| `sizes` | `sm`, `default`, `lg` | - | Supported values |
| `features` | `focus trap`, `outside dismissal`, `Escape dismissal`, `logical sides`, `scrollable body`, `footer actions` | - | Supported values |

## Examples

Primary registry example: `examples/sheet-demo.tsx`.

Open the live component page or run `npx banhaten docs sheet` to inspect source files, install command, and examples.

## Token Contract

Component styles must resolve through Banhaten semantic tokens, component aliases, or documented exception-ledger values.
Do not add raw colors, pixel values, opacity utilities, z-index values, durations, or shadow literals directly to component source.
Covered source files: `components/sheet.tsx`.

## RTL Rules

- `inheritsDirection`: true
- `placement`: Use side="start" and side="end" for logical placement; CSS start/end edges mirror under RTL.
- `textDirection`: Title and description use dir="auto" for Arabic and English copy.
- `semantics`: Radix Dialog handles modal semantics, focus trapping, and dismissal.

## Accessibility

Keep native semantics, accessible names, keyboard reachability, focus-visible treatment, and status/error announcements intact when composing this component.
