# Modal

`Modal` presents a focused dialog surface for decisions and blocking workflows. `ConfirmModal` adds the constrained alert-dialog/confirm pattern for consequential actions.

Figma reference: `Design system 3.0 Copy / Modal`, node `227:5480`.

## Variants

The implementation covers the six-node Modal matrix from Figma:

| Prop | Values |
| --- | --- |
| `size` | `sm`, `default`, `lg` |
| `dir` | `ltr`, `rtl` |

## API

```tsx
<Modal size="default" />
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

`ConfirmModal` also accepts:

| Prop | Default |
| --- | --- |
| `intent` | `danger` |
| `messages` | partial localized ConfirmModal message catalog |
| `confirmLabel` / `cancelLabel` | English; direct props override `messages` |
| `confirmLoading` | `false` |
| `confirmDisabled` | `false` |
| `preventOutsideDismiss` | `true` |
| `closeOnConfirm` / `closeOnCancel` | `true` |
| `onConfirm` / `onCancel` | none |

## Pixel Rules

- Small, Default, and Large modal widths are `440px`, `560px`, and `700px`.
- The shell uses `--bh-radius-2xl-12`.
- Header padding is `20px 20px 8px`, with logical end padding reserved for the close button.
- Body padding is `10px 20px 20px`.
- Footer padding is `16px 20px`, with a `10px` gap.
- Actions reuse `Button` with `size="sm"`, `variant="soft"` for the secondary action, and the default variant for the primary action.
- Confirm actions reuse `Button` with `variant="danger"`, `variant="warning"`, or `variant="default"` from the selected intent.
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

<!-- registry-contract:start -->
## Registry Contract

This table is generated from `registry/index.json`; edit the component-owned source under `registry/catalog/components/`, not this table or the compiled index.
`supportedExports` is the exhaustive runtime import contract grouped by source module. `parts` is an ordered, non-exhaustive anatomy list.

| Field | Values |
| --- | --- |
| `supportedExports` | `components/modal.tsx: ConfirmModal, Modal, ModalActionButton, ModalActions, ModalBody, ModalClose, ModalCloseButton, ModalContent, ModalDescription, ModalDivider, ModalFooter, ModalFooterCheckbox, ModalHeader, ModalHeaderIcon, ModalOverlay, ModalPortal, ModalRoot, ModalSurface, ModalTitle, ModalTrigger, arabicConfirmModalMessages, arabicModalMessages, modalContentVariants, modalSurfaceVariants` |
| `parts` | `Modal`, `ConfirmModal`, `ModalRoot`, `ModalTrigger`, `ModalContent`, `ModalPortal`, `ModalOverlay`, `ModalHeader`, `ModalHeaderIcon`, `ModalTitle`, `ModalDescription`, `ModalBody`, `ModalDivider`, `ModalFooter`, `ModalFooterCheckbox`, `ModalActions`, `ModalActionButton`, `ModalClose`, `ModalCloseButton`, `ModalSurface` |
| `registryDependencies` | `alert-dialog`, `button`, `checkbox`, `spinner` |
| `intents` | `default`, `warning`, `danger` |
| `sizes` | `sm`, `default`, `lg` |
| `tokens` | `--bh-bg-backdrop`, `--bh-bg-danger-subtle`, `--bh-bg-raised`, `--bh-bg-warning-subtle`, `--bh-border-subtle`, `--bh-content-danger-default`, `--bh-content-default`, `--bh-content-subtle`, `--bh-content-warning-default`, `--bh-icon-stroke-200`, `--bh-interactive-ghost-hover`, `--bh-modal-action-label-padding-x`, `--bh-modal-border`, `--bh-modal-width`, `--bh-radius-2xl-12`, `--bh-radius-full`, `--bh-space-12xl-128`, `--bh-space-16xl-256`, `--bh-space-19xl-384`, `--bh-space-3xl-16`, `--bh-space-4xl-20`, `--bh-space-5xl-24`, `--bh-space-6xl-32`, `--bh-space-8xl-48`, `--bh-space-9xl-64`, `--bh-space-lg-10`, `--bh-space-md-8`, `--bh-space-sm-6`, `--bh-space-xs-4`, `--bh-text-body-md-regular-font-size`, `--bh-text-body-md-regular-font-weight`, `--bh-text-body-md-regular-letter-spacing`, `--bh-text-body-md-regular-line-height`, `--bh-text-body-sm-regular-font-size`, `--bh-text-body-sm-regular-font-weight`, `--bh-text-body-sm-regular-letter-spacing`, `--bh-text-body-sm-regular-line-height`, `--bh-text-heading-sm-semibold-font-size`, `--bh-text-heading-sm-semibold-font-weight`, `--bh-text-heading-sm-semibold-letter-spacing`, `--bh-text-heading-sm-semibold-line-height`, `--bh-z-overlay`, `--elevation-06`, `--elevation-button-focus`, `--elevation-modal` |
<!-- registry-contract:end -->
