# Item

<!-- component-status:start -->
> **Stable** component, available since 0.2.0. See the [release policy](../release-policy.md) for what each lifecycle promises.
<!-- component-status:end -->

Item is Banhaten’s composable row primitive for lists, settings, search results, files, and compact summaries. It keeps media, copy, and actions on one logical layout contract without embedding product behavior or placeholder content.

<!-- usage-guidance:start -->
## When to use

Generated from `recommendedFor` and `avoidWhen` in the component's registry contract.

### Use it for

- Rows in lists, settings pages, and pickers with media, title, description, and actions
- Grouped lists with separators inside cards or panels

### Avoid

- Records compared across many columns; use Table
- Action lists behind a trigger; use Menu
- Navigation in the app shell; use Sidebar
<!-- usage-guidance:end -->

## API

```tsx
<ItemGroup aria-label="Recent documents">
  <Item role="listitem" variant="outline">
    <ItemMedia><FileTextIcon aria-hidden="true" /></ItemMedia>
    <ItemContent>
      <ItemTitle>Launch checklist</ItemTitle>
      <ItemDescription>Updated five minutes ago</ItemDescription>
    </ItemContent>
    <ItemActions>{/* real controls */}</ItemActions>
  </Item>
</ItemGroup>
```

Use `asChild` when the whole row should be a native link or button. Interactive controls inside `ItemActions` must retain their own accessible names.

## Variants

| Prop | Values |
| --- | --- |
| `variant` | `default`, `muted`, `outline` |
| `size` | `sm`, `md`, `lg` |
| `disabled` | `boolean` |
| `ItemMedia variant` | `icon`, `avatar`, `image` |

Default `ItemMedia` glyphs are 18px while their 20px layout footprint remains stable inside the media container.

## Install

```bash
npx banhaten add item
```

<!-- accessibility-status:start -->
## Accessibility status

Generated from the test suite by `npm run a11y:status`. A check reads Tested only when a test case backs it.

| Check | Status | Evidence |
| --- | --- | --- |
| Automated scan | Passes in CI | axe-core scans the component's playground page on every run in `playground/e2e/component-quality.spec.ts`. |
| Keyboard | Not tested | No component test presses keys yet. |
| Roles, names and states | Tested, 1 test | `playground/src/test/component-smoke.test.tsx` (1) |
| Right to left | Passes in CI | `playground/e2e/component-quality.spec.ts` renders the page right to left at 324px and checks the direction and overflow. |
| Screen reader | Not tested | No manual pass with NVDA, JAWS or VoiceOver is recorded yet. |
<!-- accessibility-status:end -->

## Accessibility

`ItemGroup` defaults to `role="list"`; give rows `role="listitem"` when using the default non-semantic `div`. Prefer native anchors or buttons through `asChild` for interactive rows. Disabled styling maps to `aria-disabled` and does not invent click behavior.

## RTL Rules

- `inheritsDirection`: true
- `layout`: media, content, and actions follow logical flex order.
- `textDirection`: title and description use `dir="auto"`.

## Token Contract

Every dimension, surface, color, radius, type style, focus treatment, and transition resolves through Banhaten tokens. Covered source file: `components/item.tsx`.

## Examples

Primary registry example: `examples/item-demo.tsx`.

Open the live component page or run `npx banhaten docs item` to inspect source files, install command, and examples.

<!-- recent-changes:start -->
## Recent changes

Generated from CHANGELOG.md by `npm run changes:build`. The [changelog](../../../CHANGELOG.md) has changes across the system.

### 0.2.0 (2026-08-08)

- **Added:** Item and Toggle Group primitives, inherited direction context, Arabic font installation, and named categorical chart tokens.
<!-- recent-changes:end -->

<!-- registry-contract:start -->
## Registry Contract

This table is generated from `registry/index.json`; edit the component-owned source under `registry/catalog/components/`, not this table or the compiled index.
`supportedExports` is the exhaustive runtime import contract grouped by source module. `parts` is an ordered, non-exhaustive anatomy list.

| Field | Values |
| --- | --- |
| `lifecycle` | `stable` |
| `since` | `0.2.0` |
| `supportedExports` | `components/item.tsx: Item, ItemActions, ItemContent, ItemDescription, ItemGroup, ItemMedia, ItemSeparator, ItemTitle, itemVariants` |
| `parts` | `Item`, `ItemGroup`, `ItemMedia`, `ItemContent`, `ItemTitle`, `ItemDescription`, `ItemActions`, `ItemSeparator` |
| `registryDependencies` | None |
| `features` | `media slot`, `content slots`, `action slot`, `asChild composition`, `disabled semantics` |
| `sizes` | `sm`, `md`, `lg` |
| `tokens` | `--bh-bg-default`, `--bh-bg-neutral-default`, `--bh-bg-neutral-soft`, `--bh-bg-neutral-subtle`, `--bh-bg-raised`, `--bh-bg-raised-hover`, `--bh-border-subtle`, `--bh-border-width-default`, `--bh-content-default`, `--bh-content-disabled`, `--bh-content-on-color`, `--bh-content-subtle`, `--bh-interactive-ghost-hover`, `--bh-item-actions-gap`, `--bh-item-content-gap`, `--bh-item-gap`, `--bh-item-group-gap`, `--bh-item-icon-size`, `--bh-item-icon-slot-size`, `--bh-item-media-radius`, `--bh-item-media-size`, `--bh-item-min-height-lg`, `--bh-item-min-height-md`, `--bh-item-min-height-sm`, `--bh-item-padding-x`, `--bh-item-padding-y`, `--bh-item-radius`, `--bh-radius-full`, `--bh-text-body-md-medium-font-size`, `--bh-text-body-md-medium-font-weight`, `--bh-text-body-md-medium-letter-spacing`, `--bh-text-body-md-medium-line-height`, `--bh-text-body-sm-regular-font-size`, `--bh-text-body-sm-regular-font-weight`, `--bh-text-body-sm-regular-letter-spacing`, `--bh-text-body-sm-regular-line-height`, `--elevation-component-focus-stroke` |
| `variants` | `default`, `muted`, `outline` |
<!-- registry-contract:end -->
