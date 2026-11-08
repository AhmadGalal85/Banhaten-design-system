# Tabs

Tabs is a Radix-backed local navigation primitive with underline, segmented, and rounded treatments across size, full-width behavior, controlled state, LTR, and RTL.

## API

```tsx
<Tabs
  ariaLabel="Project sections"
  items={["Overview", "Activity", "Settings"]}
  variant="underline"
/>
```

| Prop | Values |
| --- | --- |
| `variant` | `underline`, `segment`, `rounded` |
| `size` | `md`, `sm`, `xs`, `comfortable` |
| `fullWidth` | `boolean`; default `false`. Equal shares while labels fit; content-safe scrolling under pressure. |
| `activeIndex`, `defaultActiveIndex` | controlled or uncontrolled index |
| `onActiveIndexChange` | selected-index callback |

### Comfortable size

`size="comfortable"` is the view navigation in an app page: the `View navigation` row in the ATS360 product frames.

- Underline tabs are `48px` tall with a `36px` content row and `2px` label padding.
- Tabs sit `8px` apart, with no divider under the row.
- The active tab's `2px` brand indicator is an inset shadow, so the label stays centred in the full tab height.
- Active labels are body-sm medium in `content/default`; the others are body-sm regular in `content/subtle`.

The library `Tabs` frame keeps `16px` gaps and a `1px` divider; the other sizes still follow it. Segment and rounded tabs render `comfortable` like `md`.

```tsx
<Tabs ariaLabel="Requisition views" items={["All requests", "Needs my approval", "Drafts"]} size="comfortable" />
```

## Token Contract

Tabs uses Banhaten tab CSS variables for sizes, spacing, border, radius, active indicators, surfaces, and content states.

## RTL

Tabs accepts `dir="rtl"` and mirrors layout through inherited direction. Trigger labels stay complete in both directions: content-hug tabs keep their intrinsic width, while full-width tabs keep equal shares until a label's intrinsic width requires horizontal overflow.

## Overflow

Tab labels stay on one line and are never painted outside their trigger. When all triggers cannot fit, the tab list owns horizontal scrolling. `fullWidth` changes how spare inline space is distributed; it does not enable truncation or unsafe shrinking.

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

<!-- registry-contract:start -->
## Registry Contract

This table is generated from `registry/index.json`; edit the component-owned source under `registry/catalog/components/`, not this table or the compiled index.
`supportedExports` is the exhaustive runtime import contract grouped by source module. `parts` is an ordered, non-exhaustive anatomy list.

| Field | Values |
| --- | --- |
| `supportedExports` | `components/tabs.tsx: Tabs, TabsContent, TabsList, TabsRoot, TabsTrigger` |
| `parts` | `Tabs`, `TabsRoot`, `TabsList`, `TabsTrigger`, `TabsContent` |
| `registryDependencies` | None |
| `features` | `Radix keyboard behavior`, `controlled active index`, `controlled value`, `optional panels`, `content-hug tabs`, `content-safe full-width tabs`, `horizontal overflow without label overlap`, `comfortable view-navigation size: 48px underline tabs 8px apart, inset indicator, no divider` |
| `sizes` | `md`, `sm`, `xs`, `comfortable` |
| `tokens` | `--bh-bg-default`, `--bh-bg-neutral-subtle`, `--bh-border-default`, `--bh-content-brand-default`, `--bh-content-default`, `--bh-content-subtle`, `--bh-font-family`, `--bh-font-weight-medium`, `--bh-opacity-60`, `--bh-radius-full`, `--bh-radius-lg-8`, `--bh-radius-md-6`, `--bh-space-3xl-16`, `--bh-space-6xl-32`, `--bh-space-7xl-40`, `--bh-space-8xl-48`, `--bh-space-lg-10`, `--bh-space-md-8`, `--bh-space-sm-6`, `--bh-space-xl-12`, `--bh-space-xs-4`, `--bh-space-xxs-2`, `--bh-space-xxxs-1`, `--bh-text-body-sm-regular-font-size`, `--bh-text-body-sm-regular-font-weight`, `--bh-text-body-sm-regular-letter-spacing`, `--bh-text-body-sm-regular-line-height`, `--elevation-button-soft` |
| `variants` | `underline`, `segment`, `rounded` |
<!-- registry-contract:end -->
