# Modal

<!-- component-status:start -->
> **Stable** component, available since 0.1.1. See the [release policy](../release-policy.md) for what each lifecycle promises.
>
> **Figma:** [library page](https://www.figma.com/design/LVAWtr5A5oEcAvsBmk6vdt/Banhaten-Design-system-3.0?node-id=227-3823), main components [Modal](https://www.figma.com/design/LVAWtr5A5oEcAvsBmk6vdt/Banhaten-Design-system-3.0?node-id=227-5480).
<!-- component-status:end -->

`Modal` presents a focused dialog surface for decisions and blocking workflows. `ConfirmModal` adds the constrained alert-dialog/confirm pattern for consequential actions.

Figma reference: `Design system 3.0 Copy / Modal`, node `227:5480`.

<!-- usage-guidance:start -->
## When to use

Generated from `recommendedFor` and `avoidWhen` in the component's registry contract.

### Use it for

- Focused tasks that must finish or be cancelled before returning, such as creating a record or editing settings
- Confirmations with extra input or an opt-out checkbox through ConfirmModal

### Avoid

- A yes-or-no confirmation of a destructive action; use Alert Dialog
- Reading or editing beside the page content; use Sheet
- Non-blocking feedback; use Toast or Alert
<!-- usage-guidance:end -->

## Variants

The implementation covers the six-node Modal matrix from Figma:

| Prop | Values |
| --- | --- |
| `size` | `sm` 448 (default), `md` 576, `lg` 672. `default` still works as an alias for `md`. |
| `dir` | `ltr`, `rtl` |

## API

```tsx
<Modal size="md" />
<Modal dir="rtl" messages={arabicModalMessages} size="lg" />
<ConfirmModal intent="danger" confirmLabel="Delete project" />
```

| Prop | Default |
| --- | --- |
| `size` | `sm` |
| `dir` | inherited |
| `title` | English default; overrides `messages.title` |
| `description` | English default; overrides `messages.description` |
| `messages` | partial localized Modal message catalog |
| `closeLabel` | overrides `messages.closeLabel` |
| `showIcon` | `true` |
| `showCloseButton` | `true` |
| `showDivider` | `true` |
| `showFooter` | `true` |
| `showCheckbox` | `true` |
| `footer` | none |
| `headerLayout` | `inline`; `stacked` and `centered` show a 48px featured icon above the title |
| `iconTone` | `default`; also `brand`, `success`, `info`, `warning`, `danger` (ConfirmModal defaults to its `intent`) |
| `icon` | built-in glyph; a custom header glyph, used inline or inside the featured icon |
| `footerLayout` | `basic`; also `stretch`, `vertical`, `center` |

Composed modals use the same options on the parts: `<ModalHeader layout="stacked">` with `<ModalFeaturedIcon tone="success" />` before the title, and `<ModalFooter layout="stretch">`.

`ConfirmModal` is built from the [Alert Dialog](alert-dialog.md) parts, so it looks like one: no icon by default (`showIcon`), an optional 48px featured icon above the title, 24px around the text, and a footer with 16px on every side that stacks on narrow dialogs. Its `headerLayout` is `stacked` by default; `inline` now means the same thing, and `centered` centers everything. `footerLayout` still picks basic, stretch, vertical or center for the wide footer.

`ConfirmModal` also accepts:

| Prop | Default |
| --- | --- |
| `footerAppearance` | `tinted`: light gray band, Secondary Cancel. `plain`: white, Soft Cancel. |
| `intent` | `danger` |
| `messages` | partial localized ConfirmModal message catalog |
| `confirmLabel` / `cancelLabel` | English; direct props override `messages` |
| `confirmLoading` | `false` |
| `confirmDisabled` | `false` |
| `preventOutsideDismiss` | `true` |
| `closeOnConfirm` / `closeOnCancel` | `true` |
| `onConfirm` / `onCancel` | none |

## Pixel Rules

- Small, Default, and Large modal widths are `448px`, `576px`, and `672px` (`--bh-width-md-448`, `--bh-width-xl-576`, `--bh-width-2xl-672`), capped at the screen width minus `32px`.
- The shell uses `--bh-radius-2xl-12`.
- Header padding is `20px 20px 8px`, with `60px` of logical end padding reserved for the close button.
- Body padding is `10px 20px 20px`.
- Footer padding is `16px 20px`, with a `10px` gap. `ModalActions` also spaces its buttons `10px` apart, the same as the `AlertDialog` footer.
- Stacked and centered headers (Figma `_Modal Header` With icon / Icon Center) use `24px 20px 0` padding and a `12px` gap. The featured icon is a `48px` full-radius circle with a status subtle fill (`--bh-bg-{status}-subtle`, `--bh-bg-neutral-soft` for default) and a `24px` glyph in `--bh-content-{status}-default`. The close button pins `14px` from the top and `16px` from the inline end.
- Footer layouts follow `_Modal Footer`: `stretch` splits the row into equal columns `12px` apart, `vertical` stacks full-width buttons `12px` apart, and `center` centers the actions with a `200px` minimum width.
- Actions reuse `Button` with `size="sm"`, `variant="soft"` for the secondary action, and the default variant for the primary action.
- Confirm actions reuse `Button`: `variant="danger"` for the danger intent and `variant="default"` otherwise, as the Figma Modal footer does. A warning confirm shows its tone through the warning icon.
- The opt-out control reuses `Checkbox`.
- Loading confirm actions reuse the Banhaten `Spinner` component.

## Token Contract

The component consumes existing Banhaten variables:

- Surface: `--bh-bg-raised`, `--bh-bg-backdrop`, `--bh-bg-danger-subtle`, `--bh-bg-warning-subtle`
- Border: `--bh-border-subtle`
- Content: `--bh-content-default`, `--bh-content-subtle`, `--bh-content-danger-default`, `--bh-content-warning-default`
- Shape: `--bh-radius-2xl-12`, `--bh-radius-full`
- Space: `--bh-space-xs-4`, `--bh-space-sm-6`, `--bh-space-md-8`, `--bh-space-lg-10`, `--bh-space-3xl-16`, `--bh-space-4xl-20`, `--bh-space-5xl-24`, `--bh-space-6xl-32`, `--bh-space-8xl-48`, `--bh-space-9xl-64`
- Type: `--bh-text-heading-sm-semibold-*`, `--bh-text-body-md-regular-*` (description), `--bh-text-body-sm-regular-*` (checkbox label)
- Elevation: `--elevation-component-default`, `--elevation-button-focus`, `--elevation-button-danger-focus`

<!-- keyboard:start -->
## Keyboard

Generated from `keyboard` in the component's registry contract. Key names follow `KeyboardEvent.key`; `A-Z` means typing letters.

| Where | Keys | Action |
| --- | --- | --- |
| Trigger | `Enter` or `Space` | Opens the modal and moves focus inside it. ConfirmModal focuses its Cancel button, or Confirm when there is no Cancel. |
| Open modal | `Tab` or `Shift+Tab` | Moves focus through the modal's controls. Focus stays inside the modal while it is open. |
| Open modal | `Escape` | Closes the modal and returns focus to the element that opened it. ConfirmModal ignores it when preventEscapeDismiss is set. |
<!-- keyboard:end -->

<!-- accessibility-status:start -->
## Accessibility status

Generated from the test suite by `npm run a11y:status`. A check reads Tested only when a test case backs it.

| Check | Status | Evidence |
| --- | --- | --- |
| Automated scan | Passes in CI | axe-core scans the component's playground page on every run in `playground/e2e/component-quality.spec.ts`. |
| Keyboard | Not tested | No component test presses keys yet. |
| Roles, names and states | Tested, 8 tests | `playground/src/test/alert-dialog.test.tsx` (1), `playground/src/test/component-smoke.test.tsx` (1), `playground/src/test/direction-and-localization.test.tsx` (2), `playground/src/test/modal-command-parts.test.tsx` (4) |
| Right to left | Passes in CI | `playground/e2e/component-quality.spec.ts` renders the page right to left at 324px and checks the direction and overflow. Plus `playground/src/test/direction-and-localization.test.tsx` (2). |
| Screen reader | Not tested | No manual pass with NVDA, JAWS or VoiceOver is recorded yet. |
<!-- accessibility-status:end -->

## Accessibility

- `ModalContent` is backed by Radix Dialog for focus trap, Escape, outside-click dismissal, and ARIA dialog semantics.
- `ModalTitle` and `ModalDescription` map to Radix dialog title and description primitives.
- The close affordance is a real button through `ModalCloseButton`.
- `ConfirmModal` sets `role="alertdialog"`, focuses the cancel action first when present, disables outside-pointer dismissal by default, and can optionally prevent Escape dismissal.
- `ModalSurface` is presentational and intended for static documentation or visual comparison, not live modal behavior.
- Direction never selects modal copy. Choose `messages` from the product locale; direct title, description, action, and close-label props have highest precedence.

## Install

```bash
npx banhaten add modal
```

## Examples

Primary registry example: `examples/modal-demo.tsx`.

Open the live component page or run `npx banhaten docs modal` to inspect source files, install command, and examples.

## RTL Rules

- `inheritsDirection`: true
- `closePlacement`: Close uses logical inline-end placement so it moves to the left side in RTL.
- `footerOrder`: The checkbox and action cluster use inherited direction and logical gaps so their order mirrors naturally.
- `messages`: Direction does not select language. Modal and ConfirmModal accept explicit message catalogs plus direct label overrides.
- `textDirection`: Title, description, checkbox label, confirm labels, and actions use dir="auto" for Arabic and English copy.

<!-- recent-changes:start -->
## Recent changes

Generated from CHANGELOG.md by `npm run changes:build`. The [changelog](../../../CHANGELOG.md) has changes across the system.

### Next release

- **Changed:** `ConfirmModal` matches the new Alert Dialog: it is now built from the Alert Dialog header, body and footer parts instead of the Modal ones. It shows no icon by default (`showIcon` defaults to `false`; it was `true`); when shown, the icon is the 48px featured icon above the title. `headerLayout` defaults to `stacked`, `inline` is kept as an alias of it because the icon no longer sits beside the title, and `centered` centers the dialog with equal-width buttons. The footer is the tinted Alert Dialog footer with a Secondary Cancel; pass the new `footerAppearance="plain"` for a white footer with a Soft Cancel. Its buttons now stack full width on narrow dialogs, and `footerLayout` (`basic`, `stretch`, `vertical`, `center`) still sets the wide layout. `showDivider={false}` removes the line above the footer.
- **Migration:** ConfirmModal icon: it no longer shows an icon unless you pass `showIcon`. To keep an icon, add `showIcon`; it now sits above the title. To keep the old white footer with a Soft Cancel, pass `footerAppearance="plain"`.

### 0.13.0 (2026-11-19)

- **Fixed:** `Modal`'s built-in footer buttons do something. Before, they had no click handler and didn't close the modal, so a default Modal could only be closed with the X, Escape or a click outside. Both buttons now close it, and new props let you act on them: `onPrimaryAction` and `onSecondaryAction` run on click, `primaryActionProps` and `secondaryActionProps` pass `disabled`, `type` and other button props through, and `closeOnPrimaryAction` and `closeOnSecondaryAction` (both default `true`) keep the modal open. Calling `event.preventDefault()` in a handler also keeps it open, for example when validation fails. These match `ConfirmModal`'s `onConfirm`, `confirmButtonProps` and `closeOnConfirm`.

### 0.12.0 (2026-11-17)

- **Added:** Modal:
  - `ModalFeaturedIcon`, a 48px tinted icon in six tones.
  - Headers take `layout`, set from `headerLayout`: `inline`, `stacked` or `centered`. The `icon` and `iconTone` props set the featured icon.
  - Footers take `layout`, set from `footerLayout`: `basic`, `stretch`, `vertical` or `center`.
- **Changed:** **Modal**: the header has 60px end padding, and `ModalActions` buttons are 10px apart.
<!-- recent-changes:end -->

<!-- registry-contract:start -->
## Registry Contract

This table is generated from `registry/index.json`; edit the component-owned source under `registry/catalog/components/`, not this table or the compiled index.
`supportedExports` is the exhaustive runtime import contract grouped by source module. `parts` is an ordered, non-exhaustive anatomy list.

| Field | Values |
| --- | --- |
| `lifecycle` | `stable` |
| `since` | `0.1.1` |
| `supportedExports` | `components/modal.tsx: ConfirmModal, Modal, ModalActionButton, ModalActions, ModalBody, ModalClose, ModalCloseButton, ModalContent, ModalDescription, ModalDivider, ModalFeaturedIcon, ModalFooter, ModalFooterCheckbox, ModalHeader, ModalHeaderIcon, ModalOverlay, ModalPortal, ModalRoot, ModalSurface, ModalTitle, ModalTrigger, arabicConfirmModalMessages, arabicModalMessages, modalContentVariants, modalSurfaceVariants` |
| `parts` | `Modal`, `ConfirmModal`, `ModalRoot`, `ModalTrigger`, `ModalContent`, `ModalPortal`, `ModalOverlay`, `ModalHeader`, `ModalHeaderIcon`, `ModalFeaturedIcon`, `ModalTitle`, `ModalDescription`, `ModalBody`, `ModalDivider`, `ModalFooter`, `ModalFooterCheckbox`, `ModalActions`, `ModalActionButton`, `ModalClose`, `ModalCloseButton`, `ModalSurface` |
| `registryDependencies` | `alert-dialog`, `button`, `checkbox`, `spinner` |
| `features` | `featured icon header: 48px status-tinted circle above the title (headerLayout stacked or centered, iconTone)`, `footer layouts from Figma: basic, stretch, vertical, center (ModalFooter layout / footerLayout)`, `Footer layouts through ModalFooter layout or Modal footerLayout: basic, stretch, vertical, center.`, `ConfirmModal built from Alert Dialog parts: no icon by default, icon above the title, tinted or plain footer (footerAppearance), stacks on narrow dialogs` |
| `intents` | `default`, `warning`, `danger` |
| `layouts` | `inline`, `stacked`, `centered` |
| `sizes` | `sm`, `md`, `lg` |
| `tokens` | `--bh-bg-backdrop`, `--bh-bg-brand-subtle`, `--bh-bg-danger-subtle`, `--bh-bg-info-subtle`, `--bh-bg-neutral-soft`, `--bh-bg-raised`, `--bh-bg-success-subtle`, `--bh-bg-warning-subtle`, `--bh-border-subtle`, `--bh-content-brand-default`, `--bh-content-danger-default`, `--bh-content-default`, `--bh-content-information-default`, `--bh-content-subtle`, `--bh-content-success-default`, `--bh-content-warning-default`, `--bh-icon-stroke-200`, `--bh-interactive-ghost-hover`, `--bh-layout-floating-max`, `--bh-modal-action-label-padding-x`, `--bh-modal-border`, `--bh-modal-width`, `--bh-radius-2xl-12`, `--bh-radius-full`, `--bh-space-14xl-192`, `--bh-space-2xl-14`, `--bh-space-3xl-16`, `--bh-space-4xl-20`, `--bh-space-5xl-24`, `--bh-space-6xl-32`, `--bh-space-8xl-48`, `--bh-space-lg-10`, `--bh-space-md-8`, `--bh-space-none`, `--bh-space-sm-6`, `--bh-space-xl-12`, `--bh-text-body-md-regular-font-size`, `--bh-text-body-md-regular-font-weight`, `--bh-text-body-md-regular-letter-spacing`, `--bh-text-body-md-regular-line-height`, `--bh-text-body-sm-regular-font-size`, `--bh-text-body-sm-regular-font-weight`, `--bh-text-body-sm-regular-letter-spacing`, `--bh-text-body-sm-regular-line-height`, `--bh-text-heading-sm-semibold-font-size`, `--bh-text-heading-sm-semibold-font-weight`, `--bh-text-heading-sm-semibold-letter-spacing`, `--bh-text-heading-sm-semibold-line-height`, `--bh-width-2xl-672`, `--bh-width-md-448`, `--bh-width-xl-576`, `--bh-z-overlay`, `--elevation-06`, `--elevation-component-focus-ring-sm`, `--elevation-modal` |
| `tones` | `default`, `brand`, `success`, `info`, `warning`, `danger` |
<!-- registry-contract:end -->
