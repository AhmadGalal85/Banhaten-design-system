# Pagination

<!-- component-status:start -->
> **Stable** component, available since 0.1.1. See the [release policy](../release-policy.md) for what each lifecycle promises.
>
> **Figma:** [library page](https://www.figma.com/design/LVAWtr5A5oEcAvsBmk6vdt/Banhaten-Design-system-3.0?node-id=196-43238), main components [Pagination 1.2](https://www.figma.com/design/LVAWtr5A5oEcAvsBmk6vdt/Banhaten-Design-system-3.0?node-id=407-69033).
<!-- component-status:end -->

Pagination navigates paged result sets, tables, and long lists. It supports numeric, simple, and summary layouts, soft and ghost styles, exact control geometry, captions, RTL layout, and explicit localized messages.

<!-- usage-guidance:start -->
## When to use

Generated from `recommendedFor` and `avoidWhen` in the component's registry contract.

### Use it for

- Moving through long tables, lists, and search results one page at a time
- Showing the current range and total, such as 21 to 40 of 312

### Avoid

- Short lists that fit on one screen
- Feeds read continuously; load more on scroll instead
- Steps of a flow; use Steps
<!-- usage-guidance:end -->

## API

```tsx
<Pagination page={3} pages={[1, 2, 3, "ellipsis", 12]} type="numeric" />
<Pagination
  dir="rtl"
  messages={arabicPaginationMessages}
  page={2}
  pageSize={10}
  totalItems={97}
  type="simple"
/>
```

| Prop | Values | Default |
| --- | --- | --- |
| `type` | `numeric`, `simple`, `summary` | `numeric` |
| `variant` | `soft`, `ghost` | `soft` |
| `page` | current page, starting at one | `1` when counts are supplied, otherwise `2` |
| `pageCount` | total page count when the number of items is unknown | none |
| `pageSize`, `totalItems` | items per page and total matching items | together determine the range and override `pageCount` |
| `pages` | page numbers, page descriptors, `ellipsis` | generated from the count when known, otherwise the demo sequence |
| `messages` | partial localized message catalog | English defaults |
| `caption`, `summary`, previous/next label and ARIA props | direct overrides | matching message value |

With a count, Pagination disables the previous and next controls at the boundaries unless explicitly overridden. The parent updates `page` through `onPageChange`. Pass `messages.formatRange(from, to, total)` or `messages.formatSummary(page, pageCount)` for custom wording. Static `messages.caption` and `messages.summary` take precedence over the formatters. Direct `caption` and `summary` props take precedence over both.

## Token Contract

Pagination uses Banhaten control height, radius, border, background, content, focus, icon, caption, and elevation tokens. Previous/next glyphs are 20px, filling their 20px slots. Previous/next buttons follow the xs button rule: body-xs medium 13/20 text (`--bh-pagination-control-font-size` and its line-height, weight, and letter-spacing siblings), 8px/12px padding, and a 6px gap, in both directions and both styles. Page numbers stay body-sm medium 14/20. The numeric layout puts `--bh-pagination-numeric-gap` (10px) between the caption and the page buttons, so both fit on one 560px row; simple and summary keep `--bh-pagination-root-gap` (16px).

## RTL

Passing `dir="rtl"` mirrors previous/next directional icons with `data-rtl-flip="true"` and leaves the selected message catalog unchanged. Use `arabicPaginationMessages` or product-owned messages when the locale is Arabic.

The Arabic example above displays “عرض 11 إلى 20 من أصل 97”. Switching to `type="summary"` displays “الصفحة 2 من 10”. Without a count, the Arabic catalog shows “الصفحة 2” because a visible set of page links may cover only part of the results.

<!-- accessibility-status:start -->
## Accessibility status

Generated from the test suite by `npm run a11y:status`. A check reads Tested only when a test case backs it.

| Check | Status | Evidence |
| --- | --- | --- |
| Automated scan | Covered by CI | axe-core scans the component's playground page on every run in `playground/e2e/component-quality.spec.ts`. |
| Keyboard | Not tested | No component test presses keys yet. |
| Roles, names and states | Tested, 1 test | `playground/src/test/pagination.test.tsx` (1) |
| Right to left | Covered by CI | `playground/e2e/component-quality.spec.ts` renders the page right to left at 324px and checks the direction and overflow. Plus `playground/src/test/pagination.test.tsx` (1). |
| Screen reader | Not tested | No manual pass with NVDA, JAWS or VoiceOver is recorded yet. |
<!-- accessibility-status:end -->

## Accessibility

Wrap pagination in a navigation landmark with a descriptive label. Current page controls should expose current state, and previous/next buttons should have readable labels.

## Install

```bash
npx banhaten add pagination
```

## Examples

Primary registry example: `examples/pagination-demo.tsx`.

Open the live component page or run `npx banhaten docs pagination` to inspect source files, install command, and examples.

## RTL Rules

- `inheritsDirection`: true
- `messages`: Direction does not select language. English defaults are stable; pass messages for Arabic, Hebrew, Persian, Urdu, or another locale.
- `directionalIconFlip`: Inline Figma arrow vectors use data-rtl-flip="true" so previous and next controls mirror in RTL.
- `spacing`: Uses logical flex direction, gap, and text direction so English and Arabic captions align naturally.

<!-- recent-changes:start -->
## Recent changes

Generated from CHANGELOG.md by `npm run changes:build`. The [changelog](../../../CHANGELOG.md) has changes across the system.

### Next release

- **Changed:** **Pagination**: the current page slides to the new one, and page buttons shrink slightly while pressed.

### 0.15.0 (2026-12-20)

- **Fixed:** `Pagination` calculates Arabic captions and summaries from the current page, `totalItems` and `pageSize` or a supplied `pageCount`.

### 0.14.0 (2026-11-30)

- **Fixed:** Pagination and horizontal Timeline no longer set `overscroll-behavior-inline: contain`, which forced the layer. A trackpad swipe that reaches the end of the row can now carry on to the page.

### 0.12.0 (2026-11-17)

- **Changed:** **Pagination**: the numeric layout's caption and controls are 10px apart (`--bh-pagination-numeric-gap`), so it fits one 560px row instead of wrapping.
- **Changed:** **Pagination**: Previous and Next use 13/20 text, 12px padding and a 6px gap (`--bh-pagination-control-*`).

### 0.2.0 (2026-08-08)

- **Changed:** Pagination, OTP, Carousel, Alert, and Toast direction behavior now resolves from explicit props, provider context, or the nearest document boundary.
<!-- recent-changes:end -->

<!-- registry-contract:start -->
## Registry Contract

This table is generated from `registry/index.json`; edit the component-owned source under `registry/catalog/components/`, not this table or the compiled index.
`supportedExports` is the exhaustive runtime import contract grouped by source module. `parts` is an ordered, non-exhaustive anatomy list.

| Field | Values |
| --- | --- |
| `lifecycle` | `stable` |
| `since` | `0.1.1` |
| `supportedExports` | `components/pagination.tsx: Pagination, arabicPaginationMessages, paginationControlVariants, paginationItemVariants, paginationVariants` |
| `parts` | `Pagination` |
| `registryDependencies` | None |
| `props.pageCount` | `number; default null; Total pages when the number of items is unknown. Sets page controls and the localized page summary.; since 0.15.0` |
| `props.pageSize` | `number; default null; Items per page. Use with totalItems to calculate result ranges and page count.; since 0.15.0` |
| `props.totalItems` | `number; default null; Total matching items across all pages. With pageSize, takes precedence over pageCount.; since 0.15.0` |
| `features` | `container-aware compact numeric pages`, `contained horizontal control scrolling`, `wrapping captions and summaries` |
| `tokens` | `--bh-border-brand-strong`, `--bh-content-disabled`, `--bh-pagination-action-gap`, `--bh-pagination-active-bg`, `--bh-pagination-active-border`, `--bh-pagination-active-content`, `--bh-pagination-caption-content`, `--bh-pagination-caption-font-weight`, `--bh-pagination-caption-width`, `--bh-pagination-control-content`, `--bh-pagination-control-font-size`, `--bh-pagination-control-font-weight`, `--bh-pagination-control-gap`, `--bh-pagination-control-ghost-bg`, `--bh-pagination-control-ghost-hover`, `--bh-pagination-control-ghost-pressed`, `--bh-pagination-control-label-padding-x`, `--bh-pagination-control-label-rtl-padding-x`, `--bh-pagination-control-letter-spacing`, `--bh-pagination-control-line-height`, `--bh-pagination-control-soft-bg`, `--bh-pagination-control-soft-hover`, `--bh-pagination-control-soft-pressed`, `--bh-pagination-control-text-gap`, `--bh-pagination-control-text-padding-x`, `--bh-pagination-control-text-rtl-gap`, `--bh-pagination-control-text-rtl-padding-x`, `--bh-pagination-font-size`, `--bh-pagination-icon-size`, `--bh-pagination-icon-slot-size`, `--bh-pagination-item-size`, `--bh-pagination-label-font-weight`, `--bh-pagination-letter-spacing`, `--bh-pagination-line-height`, `--bh-pagination-numeric-gap`, `--bh-pagination-numeric-width`, `--bh-pagination-page-bg`, `--bh-pagination-page-content`, `--bh-pagination-page-gap`, `--bh-pagination-page-hover`, `--bh-pagination-page-pressed`, `--bh-pagination-radius`, `--bh-pagination-root-gap`, `--bh-pagination-simple-width`, `--bh-press-scale-current`, `--bh-scale-press-icon`, `--bh-space-md-8`, `--elevation-pagination-active`, `--elevation-pagination-control`, `--elevation-pagination-focus` |
| `types` | `numeric`, `simple`, `summary` |
| `variants` | `soft`, `ghost` |
<!-- registry-contract:end -->
