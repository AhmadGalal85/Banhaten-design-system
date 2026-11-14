# Attribute

<!-- component-status:start -->
> **Stable** component, available since 0.1.1. See the [release policy](../release-policy.md) for what each lifecycle promises.
>
> **Figma:** [library page](https://www.figma.com/design/LVAWtr5A5oEcAvsBmk6vdt/Banhaten-Design-system-3.0?node-id=255-121750), main components [Attribute Card](https://www.figma.com/design/LVAWtr5A5oEcAvsBmk6vdt/Banhaten-Design-system-3.0?node-id=255-123238), [Attributes Item base 1.2](https://www.figma.com/design/LVAWtr5A5oEcAvsBmk6vdt/Banhaten-Design-system-3.0?node-id=256-4926).
<!-- component-status:end -->

Attribute is a semantic description-list component for key-value information. It supports card headers, inline rows, right-aligned values, stacked mobile rows, two-column summaries, row dividers, bordered row groups, compact density, and RTL direction.

The implementation follows the Figma component at `Design system 3.0 Copy / Attribute Card` (`255:123238`) and uses only existing Banhaten tokens.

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
    title="Company profile"
    description="Key-value information in a scannable card."
  />
  <AttributeList>
    <AttributeItem label="Name">Acme Corporation</AttributeItem>
    <AttributeItem label="Type">Business</AttributeItem>
    <AttributeItem label="Industry">Software</AttributeItem>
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
| `AttributeList labelWidth` | CSS length, default `220px` (`176px` at comfortable density) |
| `AttributeItem fullSpan` | `boolean`, useful in `two-column` layouts |
| `AttributeItem valueAlign` | `start`, `end`, `stretch`; defaults to `end` in the `end` layout and `start` elsewhere |
| `AttributeItem truncate` | `boolean` |

Labels and values are both body-sm regular (`14px / 20px`, weight 400): the label in content/subtle, the value in content/default. Default-density rows have `12px` block padding below the `sm` breakpoint and `16px` from `sm` up, matching the mobile and desktop `Attributes Item base 1.2` rows; compact rows stay at `8px`.

`layout="end"` is Figma's Right Align card: the same label column as `inline`, with each value at the inline end of its row. It uses logical alignment, so values sit on the left in RTL.

## Comfortable density

`density="comfortable"` is the label/value row of a detail card inside an app shell. Rows have no block padding and sit `16px` apart, so the list follows its card's own gap. The label is body-sm (`14px / 20px`) in content/subtle, in a `176px` column (`--bh-attribute-comfortable-label-width`), and the value is body-sm medium, `16px` after it. Label and value align to the top of the row.

```tsx
<AttributeList density="comfortable">
  <AttributeItem label="Requester">Mohamed Ali</AttributeItem>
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
    <Button aria-label="Copy API key" size="icon-xs" variant="outline">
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
| Automated scan | Passes in CI | axe-core scans the component's playground page on every run in `playground/e2e/component-quality.spec.ts`. |
| Keyboard | Not tested | No component test presses keys yet. |
| Roles, names and states | Not tested | No component test checks roles, accessible names or ARIA states yet. |
| Right to left | Passes in CI | `playground/e2e/component-quality.spec.ts` renders the page right to left at 324px and checks the direction and overflow. |
| Screen reader | Not tested | No manual pass with NVDA, JAWS or VoiceOver is recorded yet. |
<!-- accessibility-status:end -->

## Accessibility

Keep native semantics, accessible names, keyboard reachability, focus-visible treatment, and status/error announcements intact when composing this component.

<!-- recent-changes:start -->
## Recent changes

Generated from CHANGELOG.md by `npm run changes:build`. The [changelog](../../../CHANGELOG.md) has changes across the system.

### Next release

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
| `props.AttributeList.density` | `"compact" \| "default" \| "comfortable"; default "default"; compact and default set the row padding (8px; default 12px below sm, 16px from sm up). Values are body-sm regular. comfortable is the app-shell detail row: no row padding, rows 16px apart, a 14/20 label in a 176px column and 16px before the value.` |
| `props.AttributeList.layout` | `"inline" \| "end" \| "stacked" \| "two-column"; default "inline"; inline keeps a label column beside the value; end is Figma's Right Align card, the same row with values at the inline end; stacked puts the value under the label; two-column pairs rows in a responsive grid.; since unreleased` |
| `props.AttributeItem.valueAlign` | `"start" \| "end" \| "stretch"; default "end in the end layout, start otherwise"; Where the value sits in its row. end uses logical alignment, so it is the left edge in RTL.; since unreleased` |
| `densities` | `compact`, `default`, `comfortable` |
| `layouts` | `inline`, `end`, `stacked`, `two-column` |
| `tokens` | `--bh-attribute-comfortable-label-width`, `--bh-attribute-header-icon-size`, `--bh-attribute-header-icon-size-lg`, `--bh-attribute-label-width`, `--bh-bg-default`, `--bh-bg-neutral-soft`, `--bh-border-subtle`, `--bh-content-default`, `--bh-content-subtle`, `--bh-icon-size-default`, `--bh-icon-slot-size-default`, `--bh-radius-2xl-12`, `--bh-radius-full`, `--bh-radius-lg-8`, `--bh-space-3xl-16`, `--bh-space-4xl-20`, `--bh-space-5xl-24`, `--bh-space-6xl-32`, `--bh-space-md-8`, `--bh-space-none`, `--bh-space-sm-6`, `--bh-space-xl-12`, `--bh-space-xs-4`, `--bh-text-body-md-regular-font-size`, `--bh-text-body-md-regular-font-weight`, `--bh-text-body-md-regular-letter-spacing`, `--bh-text-body-md-regular-line-height`, `--bh-text-body-sm-medium-font-weight`, `--bh-text-body-sm-regular-font-size`, `--bh-text-body-sm-regular-font-weight`, `--bh-text-body-sm-regular-letter-spacing`, `--bh-text-body-sm-regular-line-height`, `--bh-text-heading-sm-medium-font-size`, `--bh-text-heading-sm-medium-font-weight`, `--bh-text-heading-sm-medium-letter-spacing`, `--bh-text-heading-sm-medium-line-height` |
<!-- registry-contract:end -->
