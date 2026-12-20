# Attribute

<!-- component-status:start -->
> **Stable** component, available since 0.1.1. See the [release policy](../release-policy.md) for what each lifecycle promises.
>
> **Figma:** [library page](https://www.figma.com/design/LVAWtr5A5oEcAvsBmk6vdt/Banhaten-Design-system-3.0?node-id=255-121750), main components [Attribute Card](https://www.figma.com/design/LVAWtr5A5oEcAvsBmk6vdt/Banhaten-Design-system-3.0?node-id=255-123238), [Attributes Item base 1.2](https://www.figma.com/design/LVAWtr5A5oEcAvsBmk6vdt/Banhaten-Design-system-3.0?node-id=256-4926).
<!-- component-status:end -->

Attribute is a semantic description-list component for key-value information. It supports card headers with an action, inline rows, right-aligned values, stacked mobile rows, two-column summaries, row dividers, bordered row groups, compact density, empty values, and RTL direction.

The default look is option A from the Figma Attributes Test page (`7689:12721`): a plain list of 36px rows, 4px apart, with a 128px label column and no dividers. The Figma component is `Attribute Card` (`255:123238`), and the implementation uses only Banhaten tokens.

<!-- usage-guidance:start -->
## When to use

Generated from `recommendedFor` and `avoidWhen` in the component's registry contract.

### Use it for

- Key-value details of one record, such as an employee, contract, or invoice
- Summary cards and side panels that pair labels with rich values, status, or copy actions

### Avoid

- Many records compared on the same fields; use Table
- Editable values; use Field with the matching input
<!-- usage-guidance:end -->

## API

Use `AttributeCard` for the surface, `AttributeHeader` for optional title and description content, `AttributeList` for the `dl`, and `AttributeItem` for each `dt`/`dd` pair.

```tsx
<AttributeCard>
  <AttributeHeader
    title="Shipment NS-2048"
    description="From Cairo to Banha"
    action={<Button size="sm" variant="outline">Edit</Button>}
  />
  <AttributeList>
    <AttributeItem label="Item">Mango crate</AttributeItem>
    <AttributeItem label="From">Cairo</AttributeItem>
    <AttributeItem label="Service">Express</AttributeItem>
  </AttributeList>
</AttributeCard>
```

## Variants

| Prop | Values |
| --- | --- |
| `AttributeCard padding` | `default`, `compact` |
| `AttributeList layout` | `inline`, `end`, `stacked`, `two-column` |
| `AttributeList density` | `compact`, `default`, `comfortable` |
| `AttributeList dividers` | `boolean` |
| `AttributeList bordered` | `boolean` |
| `AttributeList labelWidth` | CSS length, default `128px` (`176px` at comfortable density) |
| `AttributeHeader action` | `ReactNode`, one control at the end of the header row |
| `AttributeItem fullSpan` | `boolean`, useful in `two-column` layouts |
| `AttributeItem valueAlign` | `start`, `end`, `stretch`; defaults to `end` in the `end` layout and `start` elsewhere |
| `AttributeItem truncate` | `boolean` |
| `AttributeItem emptyLabel` | `string`, default `"Not set"`; what screen readers hear for an empty value |
| `AttributeItem icon` | `ReactNode`, a 16px icon before the label (also on `AttributeLabel`) |

Labels and values are both body-sm regular (`14px / 20px`, weight 400): the label in content/subtle, the value in content/default. From the `sm` breakpoint an inline row is `36px` whatever the value: a 32px cell for the label and one for the value, with 2px above and below. Text, a Badge, a Link Button and a 32px Button all centre in it. Rows sit `4px` apart; `density="compact"` keeps the same row with no space between. The label column is `128px` with `16px` before the value. When a string value wraps, the label stays on its first line. Below `sm` the label sits above the value.

The card has `20px` of inline padding and `12px` of block padding, so with the row's own space every label sits `20px` inside the border. The header puts the title (heading-xs semibold, `17px / 22px`), the description (body-sm, content/subtle) and an optional icon and action in one row, with `8px` above and below.

A label can lead with an `icon`: 16px, in content/muted (one step lighter than the label), with `6px` before the text. It is decorative and hidden from screen readers, so the label text must still name the row.

An empty value (`null`, `undefined`, `false` or blank text) shows an em dash in content/muted, read out as "Not set". With `truncate`, a long value ends in "…" at the edge of its column.

`layout="end"` is Figma's Right Align card: the same label column as `inline`, with each value at the inline end of its row. It uses logical alignment, so values sit on the left in RTL.

## Comfortable density

`density="comfortable"` is the label/value row of a detail card inside an app shell. Rows have no block padding and sit `16px` apart, so the list follows its card's own gap. The label is body-sm (`14px / 20px`) in content/subtle, in a `176px` column (`--bh-attribute-comfortable-label-width`), and the value is body-sm medium, `16px` after it. Label and value align to the top of the row.

```tsx
<AttributeList density="comfortable">
  <AttributeItem label="Requester">Naguib Fawzy</AttributeItem>
  <AttributeItem label="Start date">1 December 2026</AttributeItem>
</AttributeList>
```

## Composition

Values are open React slots. Compose existing primitives for status badges, copy buttons, file rows, progress bars, skeleton bars, links, and custom details.

```tsx
<AttributeList layout="end" dividers>
  <AttributeItem label="Subscription">
    <Badge color="green" type="dot">Active</Badge>
  </AttributeItem>
  <AttributeItem label="API key" truncate>
    sk_live_************1234
    <Button aria-label="Copy API key" size="icon-sm" variant="outline">
      <CopyIcon />
    </Button>
  </AttributeItem>
</AttributeList>
```

## RTL

Attribute inherits direction from any parent. The component uses logical text alignment and `dir="auto"` wrappers for string labels and values, so Arabic and English content can sit in the same card without manual left/right classes.

## Install

```bash
npx banhaten add attribute
```

## Examples

Primary registry example: `examples/attribute-demo.tsx`.

Open the live component page or run `npx banhaten docs attribute` to inspect source files, install command, and examples.

## Token Contract

Component styles must resolve through Banhaten semantic tokens, component aliases, or documented exception-ledger values.
Do not add raw colors, pixel values, opacity utilities, z-index values, durations, or shadow literals directly to component source.
Covered source files: `components/attribute.tsx`.

## RTL Rules

- `inheritsDirection`: true
- `layout`: Uses logical text alignment and inherited direction so label and value columns mirror naturally.
- `textDirection`: String labels and values use dir="auto" wrappers while custom slots can control their own direction.
- `composition`: Rows accept ReactNode values, so badges, buttons, links, progress bars, skeletons, files, and custom content can be composed from existing Banhaten primitives.

<!-- accessibility-status:start -->
## Accessibility status

Generated from the test suite by `npm run a11y:status`. A check reads Tested only when a test case backs it.

| Check | Status | Evidence |
| --- | --- | --- |
| Automated scan | Covered by CI | axe-core scans the component's playground page on every run in `playground/e2e/component-quality.spec.ts`. |
| Keyboard | Not tested | No component test presses keys yet. |
| Roles, names and states | Tested, 3 tests | `playground/src/test/attribute-label-icon.test.tsx` (1), `playground/src/test/attribute-option-a.test.tsx` (2) |
| Right to left | Covered by CI | `playground/e2e/component-quality.spec.ts` renders the page right to left at 324px and checks the direction and overflow. |
| Screen reader | Not tested | No manual pass with NVDA, JAWS or VoiceOver is recorded yet. |
<!-- accessibility-status:end -->

## Accessibility

Keep native semantics, accessible names, keyboard reachability, focus-visible treatment, and status/error announcements intact when composing this component.

<!-- recent-changes:start -->
## Recent changes

Generated from CHANGELOG.md by `npm run changes:build`. The [changelog](../../../CHANGELOG.md) has changes across the system.

### 0.15.0 (2026-12-20)

- **Added:** **Attribute**: `AttributeItem` and `AttributeLabel` take an `icon`, a 16px icon before the label in `--bh-content-muted` (one step lighter than the label) with 6px before the text. It is decorative (`aria-hidden`). The Figma library's Attributes Item base 1.2 has the matching `Leading icon?` and `Icon` properties.

### 0.14.0 (2026-11-30)

- **Added:** `AttributeHeader` takes an `action`, one control at the end of the header row, such as `<Button size="sm" variant="outline">Edit</Button>`. An empty `AttributeItem` value (`null`, `undefined`, `false` or blank text) shows an em dash in `--bh-content-muted` and is read out as "Not set"; rename that with `emptyLabel`.
- **Changed:** **Attribute** is rebuilt as option A of the Figma Attributes Test page (`7689:12721`), in code and in the Figma library. Inline rows are 36px from `sm` up, whatever the value (text, Badge, Link Button or a 32px Button), and sit 4px apart; `density="compact"` keeps the 36px row with no space between rows. The label column is 128px (`--bh-attribute-label-width`, was 220px) with 16px before the value (was 4px). `AttributeCard` padding is 20px inline and 12px block (was 24 / 24 / 16 / 24), so every label sits 20px inside the border. `AttributeHeader` puts the title (heading-xs semibold, 17/22), the description (body-sm, 14/20) and an optional icon and action in one row with 8px above and below; the icon used to sit above a 20/24 title. When a string value wraps, the label stays on its first line. `density="comfortable"` and the stacked and two-column layouts are unchanged apart from 8px row padding in the stacked layouts. Pass `labelWidth="220px"` to keep the old column.
- **Migration:** Attribute: cards are shorter and the label column narrower. To keep the old look on a card, pass `labelWidth="220px"` to `AttributeList` and set the old padding with a class on `AttributeCard`, such as `px-[var(--bh-space-5xl-24)] pt-[var(--bh-space-5xl-24)] pb-[var(--bh-space-3xl-16)]`. A value of `"-"` you used for "empty" can go: leave the value out and the row shows an em dash.

### 0.12.0 (2026-11-17)

- **Changed:** **Attribute**: values are regular weight, and default rows are 12px on mobile.

### 0.6.0 (2026-10-28)

- **Changed:** Attribute `density="comfortable"` is now the app-shell detail row: no row padding, rows 16px apart, a body-sm label in a 176px column (`--bh-attribute-comfortable-label-width`) and 16px before the value, aligned to the top. It rendered like `default` before.
<!-- recent-changes:end -->

<!-- registry-contract:start -->
## Registry Contract

This table is generated from `registry/index.json`; edit the component-owned source under `registry/catalog/components/`, not this table or the compiled index.
`supportedExports` is the exhaustive runtime import contract grouped by source module. `parts` is an ordered, non-exhaustive anatomy list.

| Field | Values |
| --- | --- |
| `lifecycle` | `stable` |
| `since` | `0.1.1` |
| `supportedExports` | `components/attribute.tsx: AttributeCard, AttributeHeader, AttributeItem, AttributeLabel, AttributeList, AttributeValue, attributeCardVariants, attributeHeaderVariants, attributeItemVariants, attributeLabelVariants, attributeListVariants, attributeValueVariants` |
| `parts` | `AttributeCard`, `AttributeHeader`, `AttributeList`, `AttributeItem`, `AttributeLabel`, `AttributeValue` |
| `registryDependencies` | None |
| `props.AttributeList.density` | `"compact" \| "default" \| "comfortable"; default "default"; default is option A: 36px rows (2px of row padding around 32px cells) 4px apart, a 128px label column and 16px before the value. compact is the same row with no space between rows. Values are body-sm regular. comfortable is the app-shell detail row: no row padding, rows 16px apart, a 14/20 label in a 176px column and 16px before the value.` |
| `props.AttributeList.layout` | `"inline" \| "end" \| "stacked" \| "two-column"; default "inline"; inline keeps a label column beside the value; end is Figma's Right Align card, the same row with values at the inline end; stacked puts the value under the label; two-column pairs rows in a responsive grid.; since 0.12.0` |
| `props.AttributeItem.valueAlign` | `"start" \| "end" \| "stretch"; default "end in the end layout, start otherwise"; Where the value sits in its row. end uses logical alignment, so it is the left edge in RTL.; since 0.12.0` |
| `props.AttributeHeader.action` | `ReactNode; default "none"; One action at the end of the header row, beside the title and description, such as an outline Button size="sm".; since 0.14.0` |
| `props.AttributeItem.emptyLabel` | `string; default "Not set"; An empty value shows an em dash in content/muted; this is what screen readers hear instead.; since 0.14.0` |
| `props.AttributeItem.icon` | `ReactNode; default "none"; A 16px icon before the label, in content/muted (one step lighter than the label) with 6px before the text. Decorative: hidden from screen readers. AttributeLabel takes the same prop.; since 0.15.0` |
| `densities` | `compact`, `default`, `comfortable` |
| `layouts` | `inline`, `end`, `stacked`, `two-column` |
| `tokens` | `--bh-attribute-comfortable-label-width`, `--bh-attribute-header-icon-size`, `--bh-attribute-header-icon-size-lg`, `--bh-attribute-label-width`, `--bh-bg-default`, `--bh-bg-neutral-soft`, `--bh-border-subtle`, `--bh-content-default`, `--bh-content-muted`, `--bh-content-subtle`, `--bh-icon-size-default`, `--bh-icon-slot-size-default`, `--bh-radius-2xl-12`, `--bh-radius-full`, `--bh-radius-lg-8`, `--bh-space-3xl-16`, `--bh-space-4xl-20`, `--bh-space-5xl-24`, `--bh-space-6xl-32`, `--bh-space-md-8`, `--bh-space-none`, `--bh-space-sm-6`, `--bh-space-xl-12`, `--bh-space-xs-4`, `--bh-space-xxs-2`, `--bh-text-body-sm-medium-font-weight`, `--bh-text-body-sm-regular-font-size`, `--bh-text-body-sm-regular-font-weight`, `--bh-text-body-sm-regular-letter-spacing`, `--bh-text-body-sm-regular-line-height`, `--bh-text-heading-xs-semibold-font-size`, `--bh-text-heading-xs-semibold-font-weight`, `--bh-text-heading-xs-semibold-letter-spacing`, `--bh-text-heading-xs-semibold-line-height` |
<!-- registry-contract:end -->
