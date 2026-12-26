# Button Group

<!-- component-status:start -->
> **Stable** component, available since 0.1.1. See the [release policy](../release-policy.md) for what each lifecycle promises.
>
> **Figma:** [library page](https://www.figma.com/design/LVAWtr5A5oEcAvsBmk6vdt/Banhaten-Design-system-3.0?node-id=165-14113), main components [Button Group 1.2](https://www.figma.com/design/LVAWtr5A5oEcAvsBmk6vdt/Banhaten-Design-system-3.0?node-id=390-12616).
<!-- component-status:end -->

Button Group is a connected set of related button actions. It supports text buttons and icon-only buttons, three sizes, inherited LTR/RTL direction, logical dividers, and tokenized interaction states.

The implementation follows the Figma component at `Design system 3.0 Copy / Button Group Item 1.2` (`390:12399`).

<!-- usage-guidance:start -->
## When to use

Generated from `recommendedFor` and `avoidWhen` in the component's registry contract.

### Use it for

- Connected actions with a shared visual surface
- Toggle groups whose items hug their labels

### Avoid

- Compact numeric or text choices that require a label segment; use Segmented Control
- Unrelated actions that do not form one interaction set
<!-- usage-guidance:end -->

## API

Use `ButtonGroup` as the connected container and `ButtonGroupItem` for each action.

```tsx
<ButtonGroup aria-label="View options" size="lg">
  <ButtonGroupItem>
    <PlusIcon data-icon="inline-start" />
    Day
    <PlusIcon data-icon="inline-end" />
  </ButtonGroupItem>
  <ButtonGroupItem aria-pressed>
    <PlusIcon data-icon="inline-start" />
    Week
    <PlusIcon data-icon="inline-end" />
  </ButtonGroupItem>
</ButtonGroup>
```

Use `ToggleGroup` when the connected controls own a single or multiple pressed-value model. It includes controlled and uncontrolled state plus Home, End, and direction-aware arrow-key focus movement.

```tsx
<ToggleGroup aria-label="Text alignment" defaultValue="start">
  <ToggleGroupItem value="start">Start</ToggleGroupItem>
  <ToggleGroupItem value="center">Center</ToggleGroupItem>
  <ToggleGroupItem value="end">End</ToggleGroupItem>
</ToggleGroup>
```

## Variants

| Prop | Values |
| --- | --- |
| `size` | `sm`, `md`, `lg`; default `md` |
| `mode` | `default`, `iconOnly` |
| `ButtonGroupItem aria-pressed` | `true`, `false` |
| `ButtonGroupItem disabled` | `boolean` |
| `ToggleGroup type` | `single`, `multiple` |
| `ToggleGroup value`, `defaultValue` | `string`, `string[]` |
| `ToggleGroupItem value` | `string` |

Interaction styling is applied through native CSS pseudo states: `:hover`, `:active`, `:focus-visible`, `:disabled`, and `aria-pressed="true"`.

## States

| State | Background | Content |
| --- | --- | --- |
| Default | `--bh-button-group-item-bg` | `--bh-button-group-content-default` |
| Hover | `--bh-button-group-item-hover-bg` | `--bh-button-group-content-default` |
| Pressed | `--bh-button-group-item-pressed-bg` | `--bh-button-group-content-default` |
| Active | `--bh-button-group-item-active-bg` | `--bh-button-group-content-active` |
| Disabled | `--bh-button-group-item-disabled-bg` | `--bh-button-group-content-disabled` |

## Dimensions

Text items hug their content by default (`itemWidth="content"`), like Figma's Button Group Item: 14/10/8px side padding plus the label and any icons. Set `itemWidth="fixed"` to keep the older fixed matrix widths below.

| Size | Height | Fixed LTR text item | Fixed RTL text item | Icon-only item |
| --- | ---: | ---: | ---: | ---: |
| `lg` | 40px | 128px | 124px | 40px |
| `md` | 36px | 120px | 116px | 36px |
| `sm` | 32px | 112px | 108px | 32px |

The group surface uses `--bh-button-group-bg`, which resolves to `--bh-interactive-secondary-default` like the Figma container fill. Text buttons use the design-system button typography tokens. Default glyphs are 20px, filling their 20px slots. Icon-only buttons require an accessible label.

## Install

```bash
npx banhaten add button-group
```

## Examples

Primary registry example: `examples/button-group-demo.tsx`.

Open the live component page or run `npx banhaten docs button-group` to inspect source files, install command, and examples.

## Token Contract

Component styles must resolve through Banhaten semantic tokens, component aliases, or documented exception-ledger values.
Do not add raw colors, pixel values, opacity utilities, z-index values, durations, or shadow literals directly to component source.
Covered source files: `components/button-group.tsx`.

## RTL Rules

- `inheritsDirection`: true
- `itemSizing`: Default items hug their content in LTR and RTL; itemWidth="fixed" keeps the matrix widths. Icon-only groups keep the same square dimensions.
- `spacing`: Uses logical dividers and inherited flex direction so item order, icon order, padding, and separators follow LTR or RTL.

<!-- accessibility-status:start -->
## Accessibility status

Generated from the test suite by `npm run a11y:status`. A check reads Tested only when a test case backs it.

| Check | Status | Evidence |
| --- | --- | --- |
| Automated scan | Covered by CI | axe-core scans the component's playground page on every run in `playground/e2e/component-quality.spec.ts`. |
| Keyboard | Not tested | No component test presses keys yet. |
| Roles, names and states | Not tested | No component test checks roles, accessible names or ARIA states yet. |
| Right to left | Covered by CI | `playground/e2e/component-quality.spec.ts` renders the page right to left at 324px and checks the direction and overflow. |
| Screen reader | Not tested | No manual pass with NVDA, JAWS or VoiceOver is recorded yet. |
<!-- accessibility-status:end -->

## Accessibility

This component relies on `@radix-ui/react-slot` for its base accessibility behavior. Keep required labels, titles, descriptions, and focusable trigger/content relationships intact when composing it.

<!-- recent-changes:start -->
## Recent changes

Generated from CHANGELOG.md by `npm run changes:build`. Showing the latest 6 of 7; the [changelog](../../../CHANGELOG.md) has the rest.

### Next release

- **Changed:** **Button Group**: the selected background slides to the new item.

### 0.14.0 (2026-11-30)

- **Changed:** Button Group items, App Header nav items, Sidebar menu and tree items, Breadcrumbs icons, Task list "more" row: muted beside the subtle resting label, subtle beside the default active or current one. The collapsed Sidebar rail keeps the label color.
- **Fixed:** `ButtonGroup` (and `ToggleGroup` and `SegmentedControl`) dividers now look the same on both sides of a pressed or hovered item. Each divider was a translucent 1px line inside the item after it, so the one before the pressed item was drawn over its grey fill and came out darker, while the one after it sat on white. At 125–175% screen scaling it also spread over two pixels. Dividers are now a start border with the item fill clipped inside it, so every divider sits on the group fill and snaps to one device pixel, like the outer outline. Content-width items are 1px wider.

### 0.12.0 (2026-11-17)

- **Changed:** **Button Group**: items fit their content (`itemWidth` now defaults to `"content"`), and the fill is `--bh-interactive-secondary-default`.
- **Fixed:** Button Group keeps the dividers on both sides of the selected item, as the Figma Button Group Item 1.2 does. The 0.8.0 change that hid them is reverted for ButtonGroup, ToggleGroup and SegmentedControl.
- **Migration:** Button Group items and Social Buttons get narrower. Pass `itemWidth="fixed"` or a width class to keep the old widths.
<!-- recent-changes:end -->

<!-- registry-contract:start -->
## Registry Contract

This table is generated from `registry/index.json`; edit the component-owned source under `registry/catalog/components/`, not this table or the compiled index.
`supportedExports` is the exhaustive runtime import contract grouped by source module. `parts` is an ordered, non-exhaustive anatomy list.

| Field | Values |
| --- | --- |
| `lifecycle` | `stable` |
| `since` | `0.1.1` |
| `supportedExports` | `components/button-group.tsx: ButtonGroup, ButtonGroupItem, ButtonGroupLabel, ToggleGroup, ToggleGroupItem, buttonGroupItemVariants, buttonGroupLabelVariants, buttonGroupVariants` |
| `parts` | `ButtonGroup`, `ButtonGroupItem`, `ButtonGroupLabel`, `ToggleGroup`, `ToggleGroupItem` |
| `registryDependencies` | None |
| `props.density` | `"compact" \| "default" \| "comfortable"; default "default"; Preferred cross-component sizing contract. Maps to sm (32px), md (36px) or lg (40px).` |
| `props.itemWidth` | `"fixed" \| "content"; default "content"; Text items hug their content by default, like Figma's Button Group Item. fixed keeps the older 128/120/112px matrix widths (124/116/108px in RTL).` |
| `densities` | `compact`, `default`, `comfortable` |
| `features` | `contained horizontal scrolling for narrow containers`, `connected dividers remain intact while scrolling` |
| `modes` | `default`, `iconOnly` |
| `selectionTypes` | `single`, `multiple` |
| `sizes` | `sm`, `md`, `lg` |
| `tokens` | `--bh-border-width-default`, `--bh-button-group-bg`, `--bh-button-group-border`, `--bh-button-group-content`, `--bh-button-group-content-active`, `--bh-button-group-content-disabled`, `--bh-button-group-divider`, `--bh-button-group-icon-size`, `--bh-button-group-icon-slot-size`, `--bh-button-group-item-active-bg`, `--bh-button-group-item-bg`, `--bh-button-group-item-disabled-bg`, `--bh-button-group-item-hover-bg`, `--bh-button-group-item-pressed-bg`, `--bh-button-group-label-padding-x`, `--bh-button-group-lg-gap`, `--bh-button-group-lg-height`, `--bh-button-group-lg-icon-padding-x`, `--bh-button-group-lg-item-rtl-width`, `--bh-button-group-lg-item-width`, `--bh-button-group-lg-padding-x`, `--bh-button-group-md-gap`, `--bh-button-group-md-height`, `--bh-button-group-md-icon-padding-x`, `--bh-button-group-md-item-rtl-width`, `--bh-button-group-md-item-width`, `--bh-button-group-md-padding-x`, `--bh-button-group-radius`, `--bh-button-group-sm-gap`, `--bh-button-group-sm-height`, `--bh-button-group-sm-icon-padding-x`, `--bh-button-group-sm-item-rtl-width`, `--bh-button-group-sm-item-width`, `--bh-button-group-sm-padding-x`, `--bh-content-muted`, `--bh-content-subtle`, `--bh-text-button-font-size`, `--bh-text-button-font-weight`, `--bh-text-button-letter-spacing`, `--bh-text-button-line-height`, `--bh-text-button-sm-font-size`, `--bh-text-button-sm-letter-spacing`, `--bh-text-button-sm-line-height`, `--bh-z-raised`, `--elevation-button-group`, `--elevation-button-group-focus`, `--elevation-component-default`, `--elevation-component-focus-ring` |
| `widths` | `content`, `fixed` |
<!-- registry-contract:end -->
