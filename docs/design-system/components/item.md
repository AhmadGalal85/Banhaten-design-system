# Item

<!-- component-status:start -->
> **Stable** component, available since 0.2.0. See the [release policy](../release-policy.md) for what each lifecycle promises.
>
> **Figma:** [library page](https://www.figma.com/design/LVAWtr5A5oEcAvsBmk6vdt/Banhaten-Design-system-3.0?node-id=7779-2493), main components [Item](https://www.figma.com/design/LVAWtr5A5oEcAvsBmk6vdt/Banhaten-Design-system-3.0?node-id=7780-3654), [Item Group](https://www.figma.com/design/LVAWtr5A5oEcAvsBmk6vdt/Banhaten-Design-system-3.0?node-id=7782-3072), [Item Media](https://www.figma.com/design/LVAWtr5A5oEcAvsBmk6vdt/Banhaten-Design-system-3.0?node-id=7779-2521).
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
<ItemGroup aria-label="Notifications">
  <Item role="listitem">
    <ItemMedia><RocketLaunchIcon /></ItemMedia>
    <ItemContent>
      <ItemTitle>Deploy notifications</ItemTitle>
      <ItemDescription>Tell me when a build reaches production.</ItemDescription>
    </ItemContent>
    <ItemActions><Toggle aria-label="Deploy notifications" defaultChecked /></ItemActions>
  </Item>
</ItemGroup>
```

Use `asChild` when the whole row should be a native link, button or label. Interactive controls inside `ItemActions` must keep their own accessible names.

## Variants

| Prop | Values | Default |
| --- | --- | --- |
| `size` | `sm`, `md`, `lg` | `md`, or the `ItemGroup` size |
| `variant` | `default` (no fill), `outline`, `muted` | `default` |
| `selected` | `boolean`: brand fill and line | `false` |
| `disabled` | `boolean` | `false` |
| `ItemMedia variant` | `icon`, `tile`, `logo`, `avatar`, `image`, `default` | `icon` |
| `ItemGroup variant` | `surface`, `plain` | `surface` |
| `ItemGroup size` | `sm`, `md`, `lg` | `md` |
| `ItemGroup dividers` | `boolean` | `true` |

| Size | Two lines | Padding | Radius | Title / description | Icon | Media |
| --- | --- | --- | --- | --- | --- | --- |
| `sm` | 52px | 10 / 12 | 10 | body-2xs 12/16 | 16 | 32 |
| `md` | 70px | 14 / 16 | 12 | body-sm 14/20 | 20 | 40 |
| `lg` | 80px | 14 / 16 | 16 | body-md 15/24 | 24 | 48 |

- Media sits on the title line. `icon` is a bare 16/20/24 icon; `tile` puts it on a 32/40/48 `--bh-bg-muted` square; `logo` is the same square with a subtle line for a brand mark; `avatar` and `image` crop a picture to 32/40/48. Use `default` for an Avatar (`md`, `xl` or `2xl` to match the row), a Checkbox or a Radio.
- Media is 10px from the text in `sm` rows and 12px in `md` and `lg`; everything else in the row is 12px apart.
- Controls in `ItemActions`: Button `sm`/`sm`/`md`, icon Buttons `icon-xs`/`icon-sm`/`icon-md`, Toggle `sm`/`md`/`md`. A link inside the description is one Link Button size smaller than the row: `size="xs"`, `"md"` (sm) and `"default"` (md).
- `ItemHeader` is a small muted line above the title and `ItemFooter` holds a Progress bar or Buttons under the text (4/6/8px above it). Both go inside `ItemContent`.
- `ItemGroup` is one raised surface with a subtle line, the row radius and a full-width divider between rows (`dividers={false}` for a feed). Rows inside lose their radius and take the group size unless they set their own. Use `variant="plain"` for a list with no surface.
- Rows that are links, buttons or labels (`asChild`, `onClick`, `tabIndex` or an interactive `role`) take a hover fill; static rows don't.

## Install

```bash
npx banhaten add item
```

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

## Accessibility

`ItemGroup` defaults to `role="list"`. Give its direct rows `role="listitem"` when using plain `div` elements. For a set of interactive rows, use a named `ItemGroup` with `role="group"` and preserve each native link, button or checkbox through `asChild`. Disabled styling maps to `aria-disabled` and does not invent click behavior.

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
| `supportedExports` | `components/item.tsx: Item, ItemActions, ItemContent, ItemDescription, ItemFooter, ItemGroup, ItemHeader, ItemMedia, ItemSeparator, ItemTitle, itemGroupVariants, itemVariants` |
| `parts` | `Item`, `ItemGroup`, `ItemMedia`, `ItemContent`, `ItemHeader`, `ItemTitle`, `ItemDescription`, `ItemFooter`, `ItemActions`, `ItemSeparator` |
| `registryDependencies` | None |
| `features` | `media slot`, `header and footer slots`, `action slot`, `item group surface with dividers`, `selected state`, `asChild composition`, `disabled semantics` |
| `sizes` | `sm`, `md`, `lg` |
| `tokens` | `--bh-bg-brand-subtle`, `--bh-bg-muted`, `--bh-bg-muted-hover`, `--bh-bg-raised`, `--bh-bg-raised-hover`, `--bh-border-brand-strong`, `--bh-border-focus`, `--bh-border-subtle`, `--bh-border-width-default`, `--bh-content-default`, `--bh-content-disabled`, `--bh-content-muted`, `--bh-content-subtle`, `--bh-item-actions-gap`, `--bh-item-content-gap-current`, `--bh-item-footer-gap-current`, `--bh-item-gap`, `--bh-item-group-gap`, `--bh-item-icon-size-current`, `--bh-item-lg-content-gap`, `--bh-item-lg-footer-gap`, `--bh-item-lg-icon-size`, `--bh-item-lg-media-gap`, `--bh-item-lg-media-radius`, `--bh-item-lg-media-size`, `--bh-item-lg-padding-x`, `--bh-item-lg-padding-y`, `--bh-item-lg-radius`, `--bh-item-md-content-gap`, `--bh-item-md-footer-gap`, `--bh-item-md-icon-size`, `--bh-item-md-media-gap`, `--bh-item-md-media-radius`, `--bh-item-md-media-size`, `--bh-item-md-padding-x`, `--bh-item-md-padding-y`, `--bh-item-md-radius`, `--bh-item-media-gap-current`, `--bh-item-media-radius-current`, `--bh-item-media-size-current`, `--bh-item-padding-x-current`, `--bh-item-padding-y-current`, `--bh-item-radius-current`, `--bh-item-sm-content-gap`, `--bh-item-sm-footer-gap`, `--bh-item-sm-icon-size`, `--bh-item-sm-media-gap`, `--bh-item-sm-media-radius`, `--bh-item-sm-media-size`, `--bh-item-sm-padding-x`, `--bh-item-sm-padding-y`, `--bh-item-sm-radius`, `--bh-item-text-font-size-current`, `--bh-item-text-font-weight-current`, `--bh-item-text-letter-spacing-current`, `--bh-item-text-line-height-current`, `--bh-item-title-font-size-current`, `--bh-item-title-font-weight-current`, `--bh-item-title-letter-spacing-current`, `--bh-item-title-line-height-current`, `--bh-radius-full`, `--bh-text-body-2xs-medium-font-size`, `--bh-text-body-2xs-medium-font-weight`, `--bh-text-body-2xs-medium-letter-spacing`, `--bh-text-body-2xs-medium-line-height`, `--bh-text-body-2xs-regular-font-size`, `--bh-text-body-2xs-regular-font-weight`, `--bh-text-body-2xs-regular-letter-spacing`, `--bh-text-body-2xs-regular-line-height`, `--bh-text-body-md-medium-font-size`, `--bh-text-body-md-medium-font-weight`, `--bh-text-body-md-medium-letter-spacing`, `--bh-text-body-md-medium-line-height`, `--bh-text-body-md-regular-font-size`, `--bh-text-body-md-regular-font-weight`, `--bh-text-body-md-regular-letter-spacing`, `--bh-text-body-md-regular-line-height`, `--bh-text-body-sm-medium-font-size`, `--bh-text-body-sm-medium-font-weight`, `--bh-text-body-sm-medium-letter-spacing`, `--bh-text-body-sm-medium-line-height`, `--bh-text-body-sm-regular-font-size`, `--bh-text-body-sm-regular-font-weight`, `--bh-text-body-sm-regular-letter-spacing`, `--bh-text-body-sm-regular-line-height`, `--elevation-component-focus-ring` |
| `variants` | `default`, `outline`, `muted` |
<!-- registry-contract:end -->
