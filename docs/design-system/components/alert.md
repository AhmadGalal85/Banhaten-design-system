# Alert

<!-- component-status:start -->
> **Stable** component, available since 0.1.1. See the [release policy](../release-policy.md) for what each lifecycle promises.
>
> **Figma:** [library page](https://www.figma.com/design/LVAWtr5A5oEcAvsBmk6vdt/Banhaten-Design-system-3.0?node-id=158-3054), main components [Alert](https://www.figma.com/design/LVAWtr5A5oEcAvsBmk6vdt/Banhaten-Design-system-3.0?node-id=158-4645).
<!-- component-status:end -->

`Alert` presents contextual feedback with compact and expandable layouts.

Figma reference: `Design system 3.0 Copy / Alert`, node `158:4645`.

<!-- usage-guidance:start -->
## When to use

Generated from `recommendedFor` and `avoidWhen` in the component's registry contract.

### Use it for

- Contextual messages inside a page or form section, such as a warning about unsaved data or a failed sync
- Status feedback that stays until it is resolved or dismissed

### Avoid

- Site-wide or product-wide announcements; use Banner
- Brief confirmations after an action; use Toast
- Field-level validation; use Field errors
<!-- usage-guidance:end -->

## Variants

The implementation covers the Alert matrix from Figma:

| Prop | Values |
| --- | --- |
| `status` | `danger`, `success`, `warning`, `info`, `neutral` |
| `isExpandable` | `false`, `true` |
| `descriptionColor` | `status`, `default` |
| `dir` | `ltr`, `rtl` |

## API

```tsx
<Alert status="danger" title="Payment failed" />
<Alert
  actions={[{ label: "عرض التفاصيل", onClick: openDetails }]}
  status="success"
  isExpandable
  dir="rtl"
  title="تم حفظ التغييرات"
/>
```

| Prop | Default |
| --- | --- |
| `status` | `neutral` |
| `isExpandable` | `false`; expands when there is a description or a visible action |
| `dir` | inherited |
| `title` | none |
| `description` | none |
| `descriptionColor` | `status`: the description in the strong status colour; `default` sets it in `content/default`, as the ATS360 frames do |
| `icon` | the status icon; pass a node to replace it |
| `messages` | English close-button message; accepts partial localized overrides |
| `closeLabel` | overrides `messages.close` |
| `actions` | none |
| `showActions` | auto when actions exist |
| `showCloseButton` | auto when `onClose` exists |
| `onClose` | none |

## Pixel Rules

- Compact alerts are `470px` wide and `52px` tall with `14px` padding.
- Expandable alerts are `500px` wide, content-sized, and use `14px` padding on every side.
- `isExpandable` falls back to the compact layout when there is no description and no visible action. A description without actions matches the library Alert with Actions Links turned off.
- Compact rows use `8px` radius; expandable rows use `10px` radius.
- Status glyphs are `18px` in `20px` slots; close controls are `20px` with a `16px` close glyph.
- Compact content uses `8px` between icon and title.
- Expanded titles align to the block-start edge of the status icon.
- Expandable content uses `12px` between icon, copy, close, and action rows.
- The description-to-actions gap remains exactly `12px` as copy wraps.
- Expanded action rows retain `14px` of block-end padding.
- Action links are text-height only (`24px`), with no button border, as the library Link Button.
- Expanded height grows with title and description content; direction does not select a height.
- Titles use `14px / 20px` medium text (`body-sm` medium).
- Action links use `14px / 20px` medium underlined text (`body-sm` underline).
- Descriptions use `14px / 20px` regular text in the strong status colour (`content/{status}/strong`), the same colour as the semibold title, or `content/default` with `descriptionColor="default"`. The default status colours fell below the WCAG AA 4.5:1 text contrast on their tinted backgrounds (light warning 3.58, light success 3.64, dark danger 3.99, and info in the dark blue and purple themes); the strong colours measure 5.0:1 or more in every theme and mode.

## Token Contract

The component consumes Banhaten semantic tokens and component aliases. Do not hard-code Figma fallback literals in component source; promote any Figma value into its owned `tokens/source/` fragment as a `--bh-*` token or alias first.

- Backgrounds: `--bh-bg-danger-subtle`, `--bh-bg-success-subtle`, `--bh-bg-warning-subtle`, `--bh-bg-info-subtle`, `--bh-bg-neutral-subtle`
- Borders: `--bh-border-danger-subtle`, `--bh-border-success-subtle`, `--bh-border-warning-subtle`, `--bh-border-info-subtle`, `--bh-border-subtle`, `--bh-border-default`
- Content: `--bh-content-danger-strong`, `--bh-content-success-strong`, `--bh-content-warning-strong`, `--bh-content-brand-strong` for titles and descriptions; `--bh-content-danger-default`, `--bh-content-success-default`, `--bh-content-warning-default`, `--bh-content-brand-default` for icons; `--bh-content-default`
- Shape: `--bh-radius-lg-8`, `--bh-radius-xl-10`, `--bh-radius-full`
- Space: `--bh-space-xs-4`, `--bh-space-md-8`, `--bh-space-xl-12`, `--bh-space-2xl-14`, `--bh-space-3xl-16`, `--bh-space-4xl-20`

<!-- accessibility-status:start -->
## Accessibility status

Generated from the test suite by `npm run a11y:status`. A check reads Tested only when a test case backs it.

| Check | Status | Evidence |
| --- | --- | --- |
| Automated scan | Passes in CI | axe-core scans the component's playground page on every run in `playground/e2e/component-quality.spec.ts`. |
| Keyboard | Not tested | No component test presses keys yet. |
| Roles, names and states | Tested, 2 tests | `playground/src/test/component-smoke.test.tsx` (2) |
| Right to left | Passes in CI | `playground/e2e/component-quality.spec.ts` renders the page right to left at 324px and checks the direction and overflow. Plus `playground/e2e/components.spec.ts` (1). |
| Screen reader | Not tested | No manual pass with NVDA, JAWS or VoiceOver is recorded yet. |
<!-- accessibility-status:end -->

## Accessibility

- The close affordance is a real button.
- Action links are rendered as real buttons to support product actions.
- Warning and danger use `role="alert"`; other statuses use `role="status"` unless overridden.
- `dir` inherits by default and controls visual and reading direction only.
- The close button keeps its English default under RTL. Pass `closeLabel` or `messages` for localized accessibility copy.
- Product copy and action behavior are always explicit; the component does not ship demo text or no-op controls.

## Install

```bash
npx banhaten add alert
```

## Examples

Primary registry example: `examples/alert-demo.tsx`.

Open the live component page or run `npx banhaten docs alert` to inspect source files, install command, and examples.

## RTL Rules

- `inheritsDirection`: true
- `messages`: Direction does not select the close-button language. Pass closeLabel or messages explicitly.
- `textAlignment`: Uses dir="auto" on title and description while the root dir prop mirrors icon, action, and close placement.
- `spacing`: Uses flexbox, gap, and logical direction so compact and expandable RTL layouts match the Figma matrix.

<!-- recent-changes:start -->
## Recent changes

Generated from CHANGELOG.md by `npm run changes:build`. The [changelog](../../../CHANGELOG.md) has changes across the system.

### Next release

- **Changed:** `Alert` padding is 14px on every side for both layouts, matching the Figma library. Before, compact was 16px and expandable was 20px top and bottom, 16px left and right. Compact alerts are now 52px tall, down from 56px. `--bh-alert-compact-padding`, `--bh-alert-expanded-padding-x` and `--bh-alert-expanded-padding-y` point at `--bh-space-2xl-14`.
- **Changed:** `Alert` titles are 14px / 20px medium (`body-sm` medium), matching the Figma library, and action links are 14px / 20px medium underlined (`body-sm` underline), so title, description and actions share one text size. Before, titles and actions were 15px / 24px. Descriptions stay 14px / 20px regular.

### 0.12.0 (2026-11-17)

- **Changed:** **Alert** action links are 24px tall, Banners lose their 2px of extra border height, and the content divider button renders as Button soft sm.

### 0.11.0 (2026-11-12)

- **Fixed:** Alert descriptions meet WCAG AA text contrast. Danger, success, warning and info descriptions now use the strong status color (`--bh-content-{status}-strong`, `--bh-content-brand-strong` for info), the same color as the title, which stays semibold. The default status colors measured below 4.5:1 on their tinted backgrounds: warning 3.58 and success 3.64 in light mode, danger 3.99 in dark mode, and info 4.35 and 4.29 in the dark blue and purple themes. The strong colors measure 5.0:1 or more in all seven themes, light and dark. This closes the warning Alert known issue from 0.8.0. In Figma, the RTL Alert variants used the default color and now match the LTR ones.

### 0.6.0 (2026-10-28)

- **Added:** Alert `icon` replaces the status icon, and `descriptionColor="default"` sets the description in `content/default`, as the ATS360 frames do.
- **Changed:** Alert descriptions use the status colour from the library (`content/{status}/default`) instead of the strong title colour, and an expandable Alert with a description now uses the expanded layout without actions, as the library allows with Actions Links off. Before, it fell back to the compact layout and hid the description.
<!-- recent-changes:end -->

<!-- registry-contract:start -->
## Registry Contract

This table is generated from `registry/index.json`; edit the component-owned source under `registry/catalog/components/`, not this table or the compiled index.
`supportedExports` is the exhaustive runtime import contract grouped by source module. `parts` is an ordered, non-exhaustive anatomy list.

| Field | Values |
| --- | --- |
| `lifecycle` | `stable` |
| `since` | `0.1.1` |
| `supportedExports` | `components/alert.tsx: Alert, alertVariants, arabicAlertMessages` |
| `parts` | `Alert` |
| `registryDependencies` | `button` |
| `props.Alert.descriptionColor` | `"status" \| "default"; default "status"; status sets the description in the status colour, as in the library; default sets it in content/default, as the ATS360 frames do.` |
| `props.Alert.icon` | `ReactNode; default null; Replaces the status icon in its 20px slot.` |
| `props.Alert.isExpandable` | `boolean; default false; Uses the expanded layout when the alert has a description or a visible action; otherwise it stays compact.` |
| `tokens` | `--bh-alert-compact-height`, `--bh-alert-compact-padding`, `--bh-alert-compact-radius`, `--bh-alert-compact-width`, `--bh-alert-expanded-padding-x`, `--bh-alert-expanded-padding-y`, `--bh-alert-expanded-radius`, `--bh-alert-expanded-width`, `--bh-alert-icon-size`, `--bh-alert-icon-slot-size`, `--bh-bg-danger-subtle`, `--bh-bg-info-subtle`, `--bh-bg-neutral-subtle`, `--bh-bg-success-subtle`, `--bh-bg-warning-subtle`, `--bh-border-danger-subtle`, `--bh-border-default`, `--bh-border-info-subtle`, `--bh-border-subtle`, `--bh-border-success-subtle`, `--bh-border-warning-subtle`, `--bh-border-width-default`, `--bh-content-brand-default`, `--bh-content-brand-strong`, `--bh-content-danger-default`, `--bh-content-danger-strong`, `--bh-content-default`, `--bh-content-subtle`, `--bh-content-success-default`, `--bh-content-success-strong`, `--bh-content-warning-default`, `--bh-content-warning-strong`, `--bh-font-family`, `--bh-font-weight-regular`, `--bh-icon-stroke-225`, `--bh-radius-full`, `--bh-space-3xl-16`, `--bh-space-5xl-24`, `--bh-space-md-8`, `--bh-space-xl-12`, `--bh-space-xs-4`, `--bh-space-xxs-2`, `--bh-text-base-letter-spacing`, `--bh-text-body-sm-medium-font-size`, `--bh-text-body-sm-medium-font-weight`, `--bh-text-body-sm-medium-letter-spacing`, `--bh-text-body-sm-medium-line-height`, `--bh-text-body-sm-regular-font-size`, `--bh-text-body-sm-regular-letter-spacing`, `--bh-text-body-sm-regular-line-height`, `--bh-text-body-sm-underline-font-size`, `--bh-text-body-sm-underline-font-weight`, `--bh-text-body-sm-underline-letter-spacing`, `--bh-text-body-sm-underline-line-height` |
| `variants` | `danger`, `success`, `warning`, `info`, `neutral` |
<!-- registry-contract:end -->
