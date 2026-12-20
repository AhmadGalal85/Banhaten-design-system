# Tabs

<!-- component-status:start -->
> **Stable** component, available since 0.1.1. See the [release policy](../release-policy.md) for what each lifecycle promises.
>
> **Figma:** [library page](https://www.figma.com/design/LVAWtr5A5oEcAvsBmk6vdt/Banhaten-Design-system-3.0?node-id=225-6958), main components [Tabs](https://www.figma.com/design/LVAWtr5A5oEcAvsBmk6vdt/Banhaten-Design-system-3.0?node-id=225-9832), [Tab Item](https://www.figma.com/design/LVAWtr5A5oEcAvsBmk6vdt/Banhaten-Design-system-3.0?node-id=225-9711).
<!-- component-status:end -->

Tabs is a Radix-backed local navigation primitive with underline, segmented, and rounded treatments across size, full-width behavior, controlled state, LTR, and RTL.

<!-- usage-guidance:start -->
## When to use

Generated from `recommendedFor` and `avoidWhen` in the component's registry contract.

### Use it for

- Switching between peer views of the same object, such as Overview, Activity, and Settings
- Local navigation under a Page Header

### Avoid

- Sequential steps; use Steps
- Filtering one list by a small set of options; use Segmented Control
- Content readers need to compare side by side
<!-- usage-guidance:end -->

## API

```tsx
<Tabs
  ariaLabel="Station sections"
  items={["Departures", "Arrivals", "Tickets"]}
  variant="underline"
/>
```

| Prop | Values |
| --- | --- |
| `variant` | `underline`, `segment`, `rounded`, `pill`. The pill style is the Figma Tab Item Grey bill: no track, radius-8 tabs that fill with `--bh-interactive-ghost-hover` on hover; the active tab gets a 1px inside outline in `--bh-border-default`. On hover, every style darkens the label to `--bh-content-default`; segment and rounded tabs also take the ghost hover fill, and underline tabs show a 2px `--bh-border-default` line. |
| `size` | `sm`, `md`, `lg`, `comfortable`; default `md` |
| `fullWidth` | `boolean`; default `false`. Equal shares while labels fit; content-safe scrolling under pressure. |
| `activeIndex`, `defaultActiveIndex` | controlled or uncontrolled index |
| `onActiveIndexChange` | selected-index callback |

### Comfortable size

`size="comfortable"` is the view navigation in an app page: the `View navigation` row in the ATS360 product frames.

- Underline tabs are `48px` tall with a `36px` content row and `2px` label padding.
- Tabs sit `8px` apart, with no divider under the row.
- The active tab's `2px` brand indicator is an inset shadow, so the label stays centred in the full tab height.
- Active labels are body-sm medium in `content/default`; the others are body-sm regular in `content/subtle`.

The library `Tabs` frame keeps `16px` gaps and a `1px` divider; the other sizes still follow it. Segment and rounded tabs render `comfortable` like `lg`.

### Sizes

- Underline `lg` rows are `56px` tall and `md`/`sm` rows `48px`. The `1px` divider is drawn inside that height, as Figma's inside stroke, and the active indicator paints over it.
- Segment and rounded `lg` tabs are `40px` inside a `44px` list, `md` tabs `32px` inside `36px`, and `sm` tabs `28px` inside `32px`, so `md` and `sm` lists line up with `md` and `sm` controls.

```tsx
<Tabs ariaLabel="Leave request views" items={["All requests", "Needs my approval", "Drafts"]} size="comfortable" />
```

## Token Contract

Tabs uses Banhaten tab CSS variables for sizes, spacing, border, radius, active indicators, surfaces, and content states.

## RTL

Tabs accepts `dir="rtl"` and mirrors layout through inherited direction. Trigger labels stay complete in both directions: content-hug tabs keep their intrinsic width, while full-width tabs keep equal shares until a label's intrinsic width requires horizontal overflow.

## Overflow

Tab labels stay on one line and are never painted outside their trigger. When all triggers cannot fit, the tab list owns horizontal scrolling. `fullWidth` changes how spare inline space is distributed; it does not enable truncation or unsafe shrinking.

<!-- keyboard:start -->
## Keyboard

Generated from `keyboard` in the component's registry contract. Key names follow `KeyboardEvent.key`; `A-Z` means typing letters.

| Keys | Action |
| --- | --- |
| `Tab` | Moves focus onto the active tab, then on into its panel. |
| `ArrowRight` or `ArrowLeft` | Moves to the next or previous tab and shows it. In RTL, ArrowLeft moves to the next tab. Focus wraps at either end. |
| `Home` or `End` | Moves to the first or last tab and shows it. |
<!-- keyboard:end -->

<!-- accessibility-status:start -->
## Accessibility status

Generated from the test suite by `npm run a11y:status`. A check reads Tested only when a test case backs it.

| Check | Status | Evidence |
| --- | --- | --- |
| Automated scan | Covered by CI | axe-core scans the component's playground page on every run in `playground/e2e/component-quality.spec.ts`. |
| Keyboard | Not tested | No component test presses keys yet. |
| Roles, names and states | Tested, 3 tests | `playground/src/test/component-smoke.test.tsx` (1), `playground/src/test/overlays-nav-parts.test.tsx` (1), `playground/src/test/tabs-comfortable.test.tsx` (1) |
| Right to left | Covered by CI | `playground/e2e/component-quality.spec.ts` renders the page right to left at 324px and checks the direction and overflow. |
| Screen reader | Not tested | No manual pass with NVDA, JAWS or VoiceOver is recorded yet. |
<!-- accessibility-status:end -->

## Accessibility

Tabs uses Radix Tabs so keyboard behavior, roving focus, activation mode, trigger state, and panel relationships come from the primitive.

## Install

```bash
npx banhaten add tabs
```

## Examples

Primary registry example: `examples/tabs-demo.tsx`.

Open the live component page or run `npx banhaten docs tabs` to inspect source files, install command, and examples.

## RTL Rules

- `inheritsDirection`: true
- `keyboard`: Radix receives dir so arrow-key navigation follows the document direction.
- `textDirection`: Trigger labels use dir="auto" by default for Arabic and English tab labels.
- `spacing`: Uses inherited direction and logical inline spacing so underline, segmented, and rounded treatments mirror naturally.

<!-- recent-changes:start -->
## Recent changes

Generated from CHANGELOG.md by `npm run changes:build`. The [changelog](../../../CHANGELOG.md) has changes across the system.

### 0.15.0 (2026-12-20)

- **Fixed:** `TabsTrigger` puts an icon on the label line (20px, 4px from the text, like the Figma Tab Item) instead of stacking it above the text.

### 0.14.0 (2026-11-30)

- **Changed:** Tabs (every style): muted at rest, subtle when selected or hovered, only when the tab holds an icon and text (`data-icon-label`).
- **Fixed:** Tabs show a hover state on every style. Underline, segment and rounded tabs had none in code, and in the Figma library segment and rounded Hover matched Default while underline Hover drew a 1px line lighter than the divider. Now the label darkens to `--bh-content-default` on hover; segment and rounded tabs also take the `--bh-interactive-ghost-hover` fill that pills use, and underline tabs show a 2px `--bh-border-default` line. Selected and disabled tabs are unchanged. The Figma Tab Item Hover variants match.

### 0.12.0 (2026-11-17)

- **Added:** Tabs `variant="pill"` and `"brand-pill"`.
- **Changed:** **Tabs**:
  - Segment and rounded tabs are 4px shorter at sm (36/32) and xs (32/28).
  - The underline divider sits inside the 56/48px row.

### 0.6.0 (2026-10-28)

- **Added:** Tabs `size="comfortable"` for view navigation in an app page: underline tabs 48px tall and 8px apart, the active indicator drawn inside the tab, and no divider under the row. Segment and rounded tabs render it like `md`.
<!-- recent-changes:end -->

<!-- registry-contract:start -->
## Registry Contract

This table is generated from `registry/index.json`; edit the component-owned source under `registry/catalog/components/`, not this table or the compiled index.
`supportedExports` is the exhaustive runtime import contract grouped by source module. `parts` is an ordered, non-exhaustive anatomy list.

| Field | Values |
| --- | --- |
| `lifecycle` | `stable` |
| `since` | `0.1.1` |
| `supportedExports` | `components/tabs.tsx: Tabs, TabsContent, TabsList, TabsRoot, TabsTrigger` |
| `parts` | `Tabs`, `TabsRoot`, `TabsList`, `TabsTrigger`, `TabsContent` |
| `registryDependencies` | None |
| `features` | `Radix keyboard behavior`, `controlled active index`, `controlled value`, `optional panels`, `content-hug tabs`, `content-safe full-width tabs`, `horizontal overflow without label overlap`, `comfortable view-navigation size: 48px underline tabs 8px apart, inset indicator, no divider`, `pill style (Figma Tab Item Grey bill): trackless radius-8 chips with a 1px inside outline when active` |
| `sizes` | `sm`, `md`, `lg`, `comfortable` |
| `tokens` | `--bh-bg-default`, `--bh-bg-neutral-subtle`, `--bh-border-default`, `--bh-border-focus`, `--bh-border-strong`, `--bh-border-width-default`, `--bh-content-brand-default`, `--bh-content-default`, `--bh-content-muted`, `--bh-content-subtle`, `--bh-duration-fast`, `--bh-easing-standard`, `--bh-focus-ring-width`, `--bh-font-family`, `--bh-font-weight-medium`, `--bh-interactive-ghost-hover`, `--bh-opacity-60`, `--bh-radius-full`, `--bh-radius-lg-8`, `--bh-radius-md-6`, `--bh-space-3xl-16`, `--bh-space-4xl-20`, `--bh-space-5xl-24`, `--bh-space-6xl-32`, `--bh-space-7xl-40`, `--bh-space-8xl-48`, `--bh-space-lg-10`, `--bh-space-md-8`, `--bh-space-sm-6`, `--bh-space-xl-12`, `--bh-space-xs-4`, `--bh-space-xxs-2`, `--bh-space-xxxs-1`, `--bh-surface-bg`, `--bh-text-body-sm-regular-font-size`, `--bh-text-body-sm-regular-font-weight`, `--bh-text-body-sm-regular-letter-spacing`, `--bh-text-body-sm-regular-line-height`, `--elevation-button-soft`, `--elevation-component-focus-outline-halo`, `--elevation-component-focus-ring-inset` |
| `variants` | `underline`, `segment`, `rounded`, `pill` |
<!-- registry-contract:end -->
