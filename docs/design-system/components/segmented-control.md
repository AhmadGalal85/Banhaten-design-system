# Segmented Control

<!-- component-status:start -->
> **Stable** component, available since 0.2.0. See the [release policy](../release-policy.md) for what each lifecycle promises.
<!-- component-status:end -->

Segmented Control presents a small set of related choices on one connected, content-width surface. It is the preferred primitive for view, density, period, and numeric display choices such as “Cards per row”.

Use Select or Radio Group when labels are long or the option set is large. Use Button Group when the items are actions rather than values.

<!-- usage-guidance:start -->
## When to use

Generated from `recommendedFor` and `avoidWhen` in the component's registry contract.

### Use it for

- Small mutually exclusive view, density, period, or display choices
- Compact numeric choices with an optional visible label segment

### Avoid

- Long option labels or large option sets; use Select or Radio Group
- Unrelated actions that do not represent one value
<!-- usage-guidance:end -->

<!-- do-dont:start -->
## Do and don't

Generated from `doDont` in the component's registry contract.

| Do | Don't |
| --- | --- |
| Offer a few short options, such as Day, Week and Month. | Squeeze in long labels or many options. Use Select or Radio Group. |
| Use it for one value, such as the view or the density. | Mix unrelated actions, such as Export and Share, into it. Use Button Group. |
| Give the group an aria-label that names the choice, such as View, and keep the density of the controls around it. | Leave the group unnamed, so screen readers announce a set of buttons without saying what they choose. |
<!-- do-dont:end -->

## API

Give the group an accessible name, give every item a stable value, and use `SegmentedControlLabel` only for non-interactive context.

In 0.15.0, add `data-slot="toggle-group-item"` to each item so the underlying Toggle Group can find the options for arrow keys, Home and End. Set `tabIndex={-1}` on the group to avoid an extra stop before the buttons. Space activates the focused option.

```tsx
<SegmentedControl
  aria-label="Cards per row"
  tabIndex={-1}
  density="default"
  defaultValue="4"
>
  <SegmentedControlLabel>Cards / row</SegmentedControlLabel>
  <SegmentedControlItem data-slot="toggle-group-item" value="3">3</SegmentedControlItem>
  <SegmentedControlItem data-slot="toggle-group-item" value="4">4</SegmentedControlItem>
  <SegmentedControlItem data-slot="toggle-group-item" value="5">5</SegmentedControlItem>
  <SegmentedControlItem data-slot="toggle-group-item" value="6">6</SegmentedControlItem>
</SegmentedControl>
```

The default density is `default` (36px). Use `compact` for 32px control rows and `comfortable` for 40px controls. Keep adjacent controls on the same density contract.

## Install

```bash
npx banhaten add segmented-control
```

## Examples

Primary registry example: `examples/segmented-control-demo.tsx`.

The results-toolbar recipe demonstrates the labeled cards-per-row composition alongside a Select action.

## Token Contract

Segmented Control reuses Button Group surface, divider, interaction, typography, and density tokens. Do not replace its height, padding, radius, color, or shadow with local literal values.

Covered source files: `components/segmented-control.tsx` and its `button-group` registry dependency.

## RTL Rules

- The group inherits document direction.
- Content-width items and logical dividers follow inherited direction without alternate markup.
- With the item attribute shown above, horizontal arrows follow the computed direction of the underlying Toggle Group.

<!-- accessibility-status:start -->
## Accessibility status

Generated from the test suite by `npm run a11y:status`. A check reads Tested only when a test case backs it.

| Check | Status | Evidence |
| --- | --- | --- |
| Automated scan | Covered by CI | axe-core scans the component's playground page on every run in `playground/e2e/component-quality.spec.ts`. |
| Keyboard | Not tested | No component test presses keys yet. |
| Roles, names and states | Tested, 1 test | `playground/src/test/segmented-control.test.tsx` (1) |
| Right to left | Covered by CI | `playground/e2e/component-quality.spec.ts` renders the page right to left at 324px and checks the direction and overflow. |
| Screen reader | Not tested | No manual pass with NVDA, JAWS or VoiceOver is recorded yet. |
<!-- accessibility-status:end -->

## Accessibility

Provide `aria-label` on every Segmented Control. Items expose pressed state through the underlying Toggle Group, support single or multiple selection, and retain Home, End, and direction-aware arrow-key navigation. The label segment is descriptive and never focusable.

<!-- recent-changes:start -->
## Recent changes

Generated from CHANGELOG.md by `npm run changes:build`. The [changelog](../../../CHANGELOG.md) has changes across the system.

### Next release

- **Changed:** **Segmented Control**: the selected background slides to the new item.

### 0.2.0 (2026-08-08)

- **Added:** `SegmentedControl` and `KbdShortcut` primitives with accessibility, RTL, registry metadata, examples, and tests.
<!-- recent-changes:end -->

<!-- registry-contract:start -->
## Registry Contract

This table is generated from `registry/index.json`; edit the component-owned source under `registry/catalog/components/`, not this table or the compiled index.
`supportedExports` is the exhaustive runtime import contract grouped by source module. `parts` is an ordered, non-exhaustive anatomy list.

| Field | Values |
| --- | --- |
| `lifecycle` | `stable` |
| `since` | `0.2.0` |
| `supportedExports` | `components/segmented-control.tsx: SegmentedControl, SegmentedControlItem, SegmentedControlLabel` |
| `parts` | `SegmentedControl`, `SegmentedControlItem`, `SegmentedControlLabel` |
| `registryDependencies` | `button-group` |
| `props.density` | `"compact" \| "default" \| "comfortable"; default "default"; Uses the shared 32px, 36px, or 40px control height contract.` |
| `props.type` | `"single" \| "multiple"; default "single"; Controls whether one or multiple item values may be active.` |
| `props.aria-label` | `string; default null; Required accessible name for the complete selection group.` |
| `densities` | `compact`, `default`, `comfortable` |
| `selectionTypes` | `single`, `multiple` |
<!-- registry-contract:end -->
