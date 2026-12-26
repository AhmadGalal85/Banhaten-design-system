# Breadcrumbs

<!-- component-status:start -->
> **Stable** pattern, available since 0.1.1. See the [release policy](../release-policy.md) for what each lifecycle promises.
>
> **Figma:** [library page](https://www.figma.com/design/LVAWtr5A5oEcAvsBmk6vdt/Banhaten-Design-system-3.0?node-id=238-7891), main components [Breadcrumbs](https://www.figma.com/design/LVAWtr5A5oEcAvsBmk6vdt/Banhaten-Design-system-3.0?node-id=238-7987), [BreadcrumbItem](https://www.figma.com/design/LVAWtr5A5oEcAvsBmk6vdt/Banhaten-Design-system-3.0?node-id=238-7930).
<!-- component-status:end -->

Breadcrumbs show a user's location in a hierarchy and provide a quick path back to parent pages. Use `Breadcrumbs` for page-level navigation, not for step progress, tabs, or filters.

Figma reference: `Breadcrumbs`, node `238:7987`.

<!-- usage-guidance:start -->
## When to use

Generated from `recommendedFor` and `avoidWhen` in the component's registry contract.

### Use it for

- Showing where a page sits in a hierarchy of two or more levels and linking back up
- Record detail pages reached from a list

### Avoid

- Flat apps with one level of pages
- Progress through a flow; use Steps
- The only navigation on a page
<!-- usage-guidance:end -->

## Variants

The Figma component defines these variants:

| Type | Style | Separator type | Direction |
| --- | --- | --- | --- |
| `Default` | `Default` | `Slash` | LTR and RTL |
| `Default` | `Default` | `Chevron` | LTR and RTL |
| `Default` | `Raised` | `Slash` | LTR and RTL |
| `Default` | `Raised` | `Chevron` | LTR and RTL |
| `Only Icon` | `Default` | `Slash` | LTR and RTL |
| `Only Icon` | `Default` | `Chevron` | LTR and RTL |
| `Only Icon` | `Raised` | `Slash` | LTR and RTL |
| `Only Icon` | `Raised` | `Chevron` | LTR and RTL |

The Figma source supports up to six visible breadcrumb items. Code should model this as an `items` collection instead of positional booleans such as `showBreadcrumb01`.

## API

Use semantic names in code even if the Figma variant labels are title-cased.

```ts
type BreadcrumbSeparator = "slash" | "chevron";
type BreadcrumbStyle = "default" | "raised";
type BreadcrumbSize = "md" | "sm";

type BreadcrumbItem = {
  label: string;
  href?: string;
  icon?: React.ReactNode;
  current?: boolean;
};

type BreadcrumbsProps = {
  items: BreadcrumbItem[];
  separator?: BreadcrumbSeparator;
  style?: BreadcrumbStyle;
  size?: BreadcrumbSize;
  iconOnly?: boolean;
  dir?: "ltr" | "rtl" | "auto";
  maxItems?: number;
  "aria-label"?: string;
};
```

Each item can set `avatar` to show a round 20px avatar before its label (Figma Avatar item). With `maxItems`, the collapsed middle renders as the Figma Overflow item: a 24x20 `...` chip with 4px inline padding and a 4px radius. `overflowLabel` is kept for screen readers only.

`items` should be ordered from root to current page in logical reading order. RTL rendering should mirror the visual order through layout direction, not by reversing the source data.

## Layout

- The root is a horizontal flex row with centered alignment.
- The default style has no container background and uses a compact inline gap.
- The raised style adds a surface fill, a 1px border, 12px padding, and an 8px radius in the Figma source. The border sits inside the 12px, so a raised trail is 44px tall. Items and separators sit 4px apart, the same gap as the default style.
- Links use `content/subtle` at rest and ease to `content/muted` on hover, as in the Figma BreadcrumbItem hover state. The current page stays `content/default`.
- Text items use `Body/body-sm` with a 14px size and 20px line height.
- `size="sm"` uses `Body/body-sm/medium` with a 14px size, a 20px line height, and a 12px separator, so labels sit 20px apart, as in a 14px trail written with two spaces on each side of the slash.
- Item glyphs are 20px square inside 20px slots.
- Slash and chevron separators are 16px square and should be decorative.
- LTR chevrons point right; RTL chevrons point left.
- Each label resolves its own content direction, so an opposing script truncates at its actual end while the trail keeps the inherited layout direction.
- The icon-only type keeps the same item and separator rhythm but hides visible labels. Each icon item is a 20px slot with no background, on hover or otherwise.
- Do not allow wrapping inside individual breadcrumb labels unless the component has a deliberate collapsed or overflow mode.

## Tokens

Breadcrumbs should consume existing semantic tokens:

```ts
export const breadcrumbsTokens = {
  itemColor: "content.subtle",
  currentItemColor: "content.default", // --bh-breadcrumbs-current-content
  iconColor: "content.subtle",
  separatorColor: "content.subtle",
  raisedBackground: "background.card",
  raisedBorder: "border.subtle",
  raisedRadius: "shape.control",
  inlineGap: "space.xs-4",
  raisedGap: "space.xs-4",
  raisedPadding: "space.xl-12",
};
```

Do not hard-code Figma fallback values in component code. The current Figma fallbacks include `content/subtle` as `#4e596e`, `bg/raised` as white, `border/subtle` as `rgba(55, 83, 122, 0.13)`, and `radius/lg-8` as 8px. Implementations should resolve those through semantic tokens.

If the design system later adds a dedicated `background.raised` token, the raised style can map to it. Until then, use the closest raised surface token such as `background.card`.

<!-- accessibility-status:start -->
## Accessibility status

Generated from the test suite by `npm run a11y:status`. A check reads Tested only when a test case backs it.

| Check | Status | Evidence |
| --- | --- | --- |
| Automated scan | Covered by CI | axe-core scans the component's playground page on every run in `playground/e2e/component-quality.spec.ts`. |
| Keyboard | Not tested | No component test presses keys yet. |
| Roles, names and states | Tested, 4 tests | `playground/e2e/breadcrumbs-direction.spec.ts` (1), `playground/e2e/page-header-breadcrumb-icons.spec.ts` (1), `playground/src/test/breadcrumbs-direction.test.tsx` (1), `playground/src/test/page-header-breadcrumb-icons.test.tsx` (1) |
| Right to left | Covered by CI | `playground/e2e/component-quality.spec.ts` renders the page right to left at 324px and checks the direction and overflow. Plus `playground/e2e/breadcrumbs-direction.spec.ts` (1), `playground/e2e/page-header-breadcrumb-icons.spec.ts` (1), `playground/src/test/breadcrumbs-direction.test.tsx` (1). |
| Screen reader | Not tested | No manual pass with NVDA, JAWS or VoiceOver is recorded yet. |
<!-- accessibility-status:end -->

## Accessibility

- Render the component as navigation, usually `<nav aria-label="Breadcrumb">`.
- Use an ordered list so the hierarchy is exposed to assistive technology.
- Render linked ancestors as anchors.
- Mark the current page with `aria-current="page"` and do not require it to be a link.
- Hide separators from assistive technology with `aria-hidden="true"`.
- Icon-only breadcrumbs must provide an accessible label for every item, even when visible text is hidden.
- Preserve logical item order for screen readers in RTL contexts.
- Provide keyboard focus treatment through the link or action primitive, not on decorative separators.

## Usage

```tsx
<Breadcrumbs
  items={[
    { label: "Home", href: "/", icon: <HomeIcon /> },
    { label: "Projects", href: "/projects" },
    { label: "Clinic booking app", current: true },
  ]}
/>

<Breadcrumbs
  separator="chevron"
  style="raised"
  items={[
    { label: "Home", href: "/", icon: <HomeIcon /> },
    { label: "Payroll", href: "/payroll" },
    { label: "November payroll", current: true },
  ]}
/>

<Breadcrumbs
  iconOnly
  aria-label="Breadcrumb"
  items={[
    { label: "Home", href: "/", icon: <HomeIcon /> },
    { label: "Settings", href: "/settings", icon: <SettingsIcon /> },
    { label: "Profile", current: true, icon: <UserIcon /> },
  ]}
/>

<Breadcrumbs
  dir="rtl"
  separator="chevron"
  items={[
    { label: "الرئيسية", href: "/", icon: <HomeIcon /> },
    { label: "المشاريع", href: "/projects" },
    { label: "تطبيق حجز العيادة", current: true },
  ]}
/>
```

## Preset Impact

- `default`: inline breadcrumbs remain quiet, and raised breadcrumbs use a modest surface radius with subtle border separation.
- `rounded`: raised breadcrumbs can use the softer control radius and slightly more relaxed spacing.
- `sharp`: raised breadcrumbs should use square or near-square corners and tighter horizontal rhythm.

## Implementation Notes

- Use the design system's icon primitive for home and chevron icons. The Figma source uses Remix Icon `home-5-line`, `arrow-right-s-line`, and `arrow-left-s-line`.
- Generate separators between items instead of requiring callers to include separator items.
- Keep overflow behavior explicit. If the trail is too long, collapse middle items behind an overflow control instead of silently hiding the current page.
- Prefer `dir` or logical CSS properties for RTL behavior rather than maintaining separate RTL item arrays.
- The raised style is a navigation surface, not a card. Keep elevation at `elevation.none` unless a consuming product places it inside an overlay.

## Install

```bash
npx banhaten add breadcrumbs
```

## Examples

Primary registry example: `examples/expanded/breadcrumbs-demo.tsx`.

Open the live component page or run `npx banhaten docs breadcrumbs` to inspect source files, install command, and examples.

## Token Contract

Component styles must resolve through Banhaten semantic tokens, component aliases, or documented exception-ledger values.
Do not add raw colors, pixel values, opacity utilities, z-index values, durations, or shadow literals directly to component source.
Covered source files: `components/expanded/breadcrumbs.css`, `components/expanded/Breadcrumbs.tsx`.

## RTL Rules

The ordered trail inherits document direction and uses logical spacing. Each independently truncated label uses `dir="auto"`, preserving the identifying start of Latin content in an RTL trail (and Arabic content in an LTR trail) without changing item order, icon placement, or separator mirroring.

<!-- recent-changes:start -->
## Recent changes

Generated from CHANGELOG.md by `npm run changes:build`. The [changelog](../../../CHANGELOG.md) has changes across the system.

### 0.12.0 (2026-11-17)

- **Changed:** **Breadcrumbs**: icon-only items are 20px with no hover fill, and raised trails are 44px tall.
- **Changed:** **Breadcrumbs**: raised trails use a 4px gap, and links hover to `content/muted`.
- **Migration:** Breadcrumbs `overflowLabel` is now for screen readers only.

### 0.6.0 (2026-10-28)

- **Added:** Breadcrumbs `size="sm"` for a 14/20 trail with a 12px separator, and the `--bh-breadcrumbs-current-content` token for the current item color. App Header sets it to its subtle location color.

### 0.5.0 (2026-10-16)

- **Fixed:** Breadcrumbs, keyboard shortcuts, Page Header, Tabs, and Table improve content direction, overflow handling, and pagination sizing.
<!-- recent-changes:end -->

<!-- registry-contract:start -->
## Registry Contract

This table is generated from `registry/index.json`; edit the component-owned source under `registry/catalog/components/`, not this table or the compiled index.
`supportedExports` is the exhaustive runtime import contract grouped by source module. `parts` is an ordered, non-exhaustive anatomy list.

| Field | Values |
| --- | --- |
| `lifecycle` | `stable` |
| `since` | `0.1.1` |
| `supportedExports` | `components/expanded/Breadcrumbs.tsx: BreadcrumbFolderIcon, BreadcrumbHomeIcon, Breadcrumbs` |
| `parts` | `Breadcrumbs` |
| `registryDependencies` | None |
| `features` | `overflow item: a 24x20 "..." chip with the overflow label kept for screen readers`, `avatar item: BreadcrumbItem.avatar renders a round 20px avatar before the label` |
| `modes` | `text`, `icon-only`, `slash`, `chevron`, `avatar` |
| `sizes` | `sm`, `md` |
| `states` | `link`, `current`, `overflow` |
| `tokens` | `--bh-bg-raised`, `--bh-border-focus`, `--bh-border-subtle`, `--bh-border-width-default`, `--bh-breadcrumbs-current-content`, `--bh-breadcrumbs-current-icon`, `--bh-content-muted`, `--bh-content-subtle`, `--bh-duration-default`, `--bh-duration-state`, `--bh-easing-standard`, `--bh-focus-ring-width`, `--bh-font-family`, `--bh-font-weight-medium`, `--bh-icon-size-default`, `--bh-icon-slot-size-default`, `--bh-radius-full`, `--bh-radius-lg-8`, `--bh-radius-sm-4`, `--bh-space-3xl-16`, `--bh-space-5xl-24`, `--bh-space-xl-12`, `--bh-space-xs-4`, `--bh-space-xxs-2`, `--bh-space-xxxs-1`, `--bh-text-base-letter-spacing`, `--bh-text-body-2xs-regular-line-height`, `--bh-text-body-sm-medium-font-size`, `--bh-text-body-sm-medium-font-weight`, `--bh-text-body-sm-medium-letter-spacing`, `--bh-text-body-sm-medium-line-height`, `--bh-text-body-sm-regular-font-size`, `--bh-text-body-sm-regular-line-height`, `--elevation-component-focus-outline-halo` |
| `variants` | `default`, `raised` |
<!-- registry-contract:end -->
