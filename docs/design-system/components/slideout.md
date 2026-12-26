# Slideout

<!-- component-status:start -->
> **Stable** component, available since 0.1.1. See the [release policy](../release-policy.md) for what each lifecycle promises.
>
> **Figma:** [library page](https://www.figma.com/design/LVAWtr5A5oEcAvsBmk6vdt/Banhaten-Design-system-3.0?node-id=256-10410), main components [Slideout](https://www.figma.com/design/LVAWtr5A5oEcAvsBmk6vdt/Banhaten-Design-system-3.0?node-id=256-19065).
<!-- component-status:end -->

Slideout is a side panel that slides over the page for details, filters, settings or forms. It is built on Radix Dialog, so it traps focus, closes on Escape or an outside click, and returns focus to its trigger. It matches the Figma `Slideout` component (node `256:19065`). It replaces Sheet, which is deprecated.

<!-- usage-guidance:start -->
## When to use

Generated from `recommendedFor` and `avoidWhen` in the component's registry contract.

### Use it for

- Editing or inspecting a record beside the page without leaving it
- Filters, details, settings, and navigation panels that slide in from an edge, including mobile menus

### Avoid

- Short confirmations; use Alert Dialog
- Centered tasks that need full attention; use Modal
- Panels that should stay open as part of the layout; use Resizable or a page region
<!-- usage-guidance:end -->

## API

```tsx
<Slideout>
  <SlideoutTrigger asChild>
    <Button variant="outline">Filters</Button>
  </SlideoutTrigger>
  <SlideoutContent size="sm" variant="floating">
    <SlideoutHeader
      action={
        <Button inline size="lg" type="button" variant="link">
          Clear all
        </Button>
      }
    >
      <SlideoutTitle>Filters</SlideoutTitle>
    </SlideoutHeader>
    <SlideoutBody>...</SlideoutBody>
    <SlideoutFooter>
      <SlideoutClose asChild>
        <Button size="lg" variant="soft">Cancel</Button>
      </SlideoutClose>
      <SlideoutClose asChild>
        <Button size="lg">Apply</Button>
      </SlideoutClose>
    </SlideoutFooter>
  </SlideoutContent>
</Slideout>
```

| Part | Purpose |
| --- | --- |
| `Slideout`, `SlideoutTrigger`, `SlideoutClose`, `SlideoutPortal` | Radix Dialog shell |
| `SlideoutOverlay`, `SlideoutContent` | backdrop and the panel |
| `SlideoutHeader`, `SlideoutTitle`, `SlideoutDescription` | 64px header with title, optional text action and close button |
| `SlideoutBody` | padded body that scrolls on its own |
| `SlideoutFooter` | actions side by side in equal columns, primary last |
| `SlideoutCloseButton` | the header's close button, for custom headers |

| `SlideoutContent` prop | Values | Default |
| --- | --- | --- |
| `variant` | `floating`, `full` | `floating` |
| `side` | `start`, `end`, `top`, `bottom` | `end` |
| `size` | `sm`, `md`, `lg` | `md` |
| `showCloseButton` | `boolean` | `true` |
| `closeLabel` | `string` | `"Close"` |
| `container` | portal target element | `document.body` |

`SlideoutHeader` takes `action`, a node shown between the title and the close button. Use an inline link Button.

## Layout

- **Floating** panels sit 8px inside every edge they touch, with a 12px radius and a `border/subtle` stroke, and no shadow. This is the Figma Slideout.
- **Full** panels sit flush against their edge at full height (or full width for top and bottom), with one `border/subtle` line on the inner side.
- Start and end panels are `320px`, `384px` and `512px` wide (`sm`, `md`, `lg`) from the width scale, capped at the screen width.
- Below 640px a start or end panel of either variant fills the screen with no radius, as the Figma mobile Slideout does. The title drops to heading-xs and the close button to 24px.
- The header is at least 64px tall with 16px padding (20px at the start) and a bottom border. The body has 20px padding and scrolls; the header and footer stay put. The footer has 20px padding, an 8px gap and a top border.
- Title: heading-sm medium (20/24). Description: body-sm, `content/subtle`.

## RTL

Use `side="start"` and `side="end"` instead of left and right. Start and end follow the document direction, and the slide animation mirrors with it.

<!-- accessibility-status:start -->
## Accessibility status

Generated from the test suite by `npm run a11y:status`. A check reads Tested only when a test case backs it.

| Check | Status | Evidence |
| --- | --- | --- |
| Automated scan | Covered by CI | axe-core scans the component's playground page on every run in `playground/e2e/component-quality.spec.ts`. |
| Keyboard | Tested, 1 test | `playground/src/test/overlay-layers.test.tsx` (1) |
| Roles, names and states | Tested, 2 tests | `playground/src/test/component-smoke.test.tsx` (1), `playground/src/test/overlay-layers.test.tsx` (1) |
| Right to left | Covered by CI | `playground/e2e/component-quality.spec.ts` renders the page right to left at 324px and checks the direction and overflow. |
| Screen reader | Not tested | No manual pass with NVDA, JAWS or VoiceOver is recorded yet. |
<!-- accessibility-status:end -->

## Accessibility

- Radix Dialog gives the panel `role="dialog"`, names it by `SlideoutTitle`, describes it by `SlideoutDescription`, traps focus, closes on Escape and outside click, and returns focus to the trigger.
- Every panel needs a `SlideoutTitle`. Without a `SlideoutDescription`, pass `aria-describedby={undefined}` to `SlideoutContent` so Radix doesn't warn.
- The close button is a real Button with an accessible name from `closeLabel`; set it in the page's language.

## Install

```bash
npx banhaten add slideout
```

## Examples

Primary registry example: `examples/slideout-demo.tsx`.

## RTL Rules

- `inheritsDirection`: true
- `placement`: Use side="start" and side="end" for logical placement; CSS start/end edges mirror under RTL.
- `textDirection`: Title and description use dir="auto" for Arabic and English copy.
- `semantics`: Radix Dialog handles modal semantics, focus trapping, dismissal, and focus return.

<!-- recent-changes:start -->
## Recent changes

Generated from CHANGELOG.md by `npm run changes:build`. The [changelog](../../../CHANGELOG.md) has changes across the system.

### 0.14.0 (2026-11-30)

- **Changed:** `Slideout` is now the overlay side panel, with the Figma Slideout's look and Sheet's behaviour. **Breaking:** the static props-based Slideout is gone (see Migration). It opens over the page from a trigger, traps focus, closes on Escape or an outside click, and returns focus. Its parts follow the Sheet pattern: `Slideout`, `SlideoutTrigger`, `SlideoutContent`, `SlideoutHeader`, `SlideoutTitle`, `SlideoutDescription`, `SlideoutBody`, `SlideoutFooter`, `SlideoutClose`, `SlideoutCloseButton`, `SlideoutOverlay`, `SlideoutPortal` and `slideoutContentVariants`. `SlideoutContent` takes `variant`: `floating` (default) sits 8px from the edge with a 12px radius, as in Figma, and `full` sits flush against the edge at full height. It also takes `side` (`start`, `end`, `top` or `bottom`) and `size` (`sm` 320, `md` 384, `lg` 512; `md` is the default). Below 640px a start or end panel fills the screen. The header is 64px with a border, takes an `action` such as an inline link Button, and ends with a 32px close button. The body has 20px padding and scrolls. The footer puts its buttons side by side in equal columns, secondary first and primary last. It is installed with `npx banhaten add slideout` from `@/components/ui/slideout`; the old `components/ui/expanded/Slideout.tsx` and `slideout.css` are gone.
- **Migration:** Slideout: the props-based static `<Slideout title actionLabel primaryActionLabel ...>` is gone. Compose the parts instead: `title` becomes `<SlideoutTitle>`, `actionLabel` and `onAction` become `<SlideoutHeader action={<Button inline size="lg" variant="link">Clear all</Button>}>`, `closeLabel` moves to `SlideoutContent`, `primaryActionLabel` and `secondaryActionLabel` become `<Button size="lg">` and `<Button size="lg" variant="soft">` inside `<SlideoutFooter>`, and `size="small|medium|large"` becomes `sm|md|lg`. Drop `breakpoint`: the panel fills the screen below 640px by itself. To show a panel inside the page layout instead of over it, use Resizable or a page region.

### 0.12.0 (2026-11-17)

- **Migration:** Slideout's secondary footer button is `soft`.

### 0.3.0 (2026-08-21)

- **Migration:** `Slideout` is an explicitly named presentational region. Use `Sheet` or `Modal` when the experience requires a portal, overlay, focus trap, Escape dismissal, and focus return.
<!-- recent-changes:end -->

<!-- registry-contract:start -->
## Registry Contract

This table is generated from `registry/index.json`; edit the component-owned source under `registry/catalog/components/`, not this table or the compiled index.
`supportedExports` is the exhaustive runtime import contract grouped by source module. `parts` is an ordered, non-exhaustive anatomy list.

| Field | Values |
| --- | --- |
| `lifecycle` | `stable` |
| `since` | `0.1.1` |
| `supportedExports` | `components/slideout.tsx: Slideout, SlideoutBody, SlideoutClose, SlideoutCloseButton, SlideoutContent, SlideoutDescription, SlideoutFooter, SlideoutHeader, SlideoutOverlay, SlideoutPortal, SlideoutTitle, SlideoutTrigger, slideoutContentVariants` |
| `parts` | `Slideout`, `SlideoutTrigger`, `SlideoutContent`, `SlideoutHeader`, `SlideoutTitle`, `SlideoutDescription`, `SlideoutBody`, `SlideoutFooter`, `SlideoutClose`, `SlideoutCloseButton`, `SlideoutOverlay`, `SlideoutPortal` |
| `registryDependencies` | `button` |
| `features` | `focus trap`, `outside dismissal`, `Escape dismissal`, `logical sides`, `floating and full variants`, `header text action`, `scrollable body`, `stacked footer actions`, `fills the screen below 640px` |
| `sides` | `start`, `end`, `top`, `bottom` |
| `sizes` | `sm`, `md`, `lg` |
| `tokens` | `--bh-bg-backdrop`, `--bh-bg-neutral-medium`, `--bh-bg-raised`, `--bh-border-subtle`, `--bh-content-default`, `--bh-content-subtle`, `--bh-radius-2xl-12`, `--bh-radius-full`, `--bh-space-12xl-128`, `--bh-space-16xl-256`, `--bh-space-17xl-288`, `--bh-space-3xl-16`, `--bh-space-4xl-20`, `--bh-space-5xl-24`, `--bh-space-8xl-48`, `--bh-space-9xl-64`, `--bh-space-lg-10`, `--bh-space-md-8`, `--bh-space-xxs-2`, `--bh-text-body-sm-regular-font-size`, `--bh-text-body-sm-regular-font-weight`, `--bh-text-body-sm-regular-letter-spacing`, `--bh-text-body-sm-regular-line-height`, `--bh-text-heading-sm-medium-font-size`, `--bh-text-heading-sm-medium-font-weight`, `--bh-text-heading-sm-medium-letter-spacing`, `--bh-text-heading-sm-medium-line-height`, `--bh-text-heading-xs-medium-font-size`, `--bh-text-heading-xs-medium-line-height`, `--bh-width-lg-512`, `--bh-width-sm-384`, `--bh-width-xs-320`, `--bh-z-overlay` |
| `variants` | `floating`, `full` |
<!-- registry-contract:end -->

## Token Contract

Component styles must resolve through Banhaten semantic tokens, component aliases, or documented exception-ledger values.
Do not add raw colors, pixel values, opacity utilities, z-index values, durations, or shadow literals directly to component source.
Covered source files: `components/slideout.tsx`.
