# Alert Dialog

<!-- component-status:start -->
> **Stable** component, available since 0.1.3. See the [release policy](../release-policy.md) for what each lifecycle promises.
>
> **Figma:** [library page](https://www.figma.com/design/LVAWtr5A5oEcAvsBmk6vdt/Banhaten-Design-system-3.0?node-id=7560-8592), main components [Alert Dialog](https://www.figma.com/design/LVAWtr5A5oEcAvsBmk6vdt/Banhaten-Design-system-3.0?node-id=7560-8977).
<!-- component-status:end -->

Alert Dialog is the destructive or consequential confirmation primitive. It is backed by Radix AlertDialog so focus, Escape behavior, outside interaction, and alert-dialog semantics are handled by the correct primitive.

<!-- usage-guidance:start -->
## When to use

Generated from `recommendedFor` and `avoidWhen` in the component's registry contract.

### Use it for

- Confirming destructive or irreversible actions such as delete, revoke, or discard changes
- Interruptions that need an explicit choice before work can continue

### Avoid

- Forms or multi-field tasks; use Modal
- Routine actions that can be undone; act immediately and offer undo through Toast
- Information with no decision to make; use Alert or Toast
<!-- usage-guidance:end -->

## API

```tsx
<AlertDialog>
  <AlertDialogTrigger asChild>
    <Button variant="danger">Delete project</Button>
  </AlertDialogTrigger>
  <AlertDialogContent intent="danger">
    <AlertDialogHeader>
      <AlertDialogTitle>Delete this project?</AlertDialogTitle>
    </AlertDialogHeader>
    <AlertDialogBody>
      <AlertDialogDescription>This cannot be undone.</AlertDialogDescription>
    </AlertDialogBody>
    <AlertDialogFooter>
      <AlertDialogCancel>Cancel</AlertDialogCancel>
      <AlertDialogAction>Delete project</AlertDialogAction>
    </AlertDialogFooter>
  </AlertDialogContent>
</AlertDialog>
```

| Part | Purpose |
| --- | --- |
| `AlertDialog`, `AlertDialogTrigger`, `AlertDialogPortal` | Radix AlertDialog shell |
| `AlertDialogOverlay`, `AlertDialogContent` | modal alert surface |
| `AlertDialogHeader`, `AlertDialogBody`, `AlertDialogFooter` | layout regions |
| `AlertDialogTitle`, `AlertDialogDescription`, `AlertDialogIcon` | accessible warning copy |
| `AlertDialogCancel`, `AlertDialogAction` | safe cancel and confirm actions |

| Prop | On | Values |
| --- | --- | --- |
| `size` | `AlertDialogContent` | `sm` 448 (default), `md` 576, `lg` 672. `default` still works as an alias for `md`. |
| `align` | `AlertDialogContent` | `start` (default) or `center`. Centered dialogs center the icon, title and text and give the footer buttons equal widths. |
| `intent` | `AlertDialogContent` | `danger` (default), `warning`, `default`. Sets the icon color and the action button together. |
| `intent` | `AlertDialogIcon` | Overrides the content intent for the icon only. |
| `appearance` | `AlertDialogFooter` | `tinted` (default): light gray band with a line above it and a Secondary Cancel (white on the band, so it stands out). `plain`: white with the line and a Soft Cancel. |
| `variant` | `AlertDialogAction` | Overrides the button the intent picks, for example `danger` for a solid red destructive action. |

Layout: 24px around the title and text, 8px from title to text. The footer has 16px on every side and 8px between buttons.

- No icon by default. Add `AlertDialogIcon` inside `AlertDialogHeader` before the title when the icon helps; it is a 48px circle that sits above the title, at the start edge (or centered with `align="center"`).
- `intent="danger"` gives a Soft Danger action: red text on a light red fill. `warning` and `default` give the primary action, as in `ConfirmModal`; the warning icon carries the tone.
- Cancel matches the weight of the action: Outline next to the Soft Danger action, on either footer. With a primary action it is Secondary on the tinted footer and Soft on the plain one. If you set the action to the solid `danger` button, pass `variant="secondary"` to Cancel.
- `AlertDialogAction` needs a label. Name the action ("Delete project", "Revoke access"), not "OK" or "Confirm".
- When the dialog is narrower than 384px, as on a phone, the actions stack full width with the action on top and Cancel under it. Wider dialogs keep one row.

## Token Contract

Alert Dialog uses Banhaten raised surface, backdrop, border, radius, shadow, semantic intent, body typography, focus, and button tokens.

## RTL

The surface inherits direction. Title and description use `dir="auto"` and action layout uses logical flex order.

<!-- accessibility-status:start -->
## Accessibility status

Generated from the test suite by `npm run a11y:status`. A check reads Tested only when a test case backs it.

| Check | Status | Evidence |
| --- | --- | --- |
| Automated scan | Covered by CI | axe-core scans the component's playground page on every run in `playground/e2e/component-quality.spec.ts`. |
| Keyboard | Tested, 1 test | `playground/src/test/alert-dialog.test.tsx` (1) |
| Roles, names and states | Tested, 4 tests | `playground/src/test/alert-dialog.test.tsx` (4) |
| Right to left | Covered by CI | `playground/e2e/component-quality.spec.ts` renders the page right to left at 324px and checks the direction and overflow. Plus `playground/src/test/alert-dialog.test.tsx` (1). |
| Screen reader | Not tested | No manual pass with NVDA, JAWS or VoiceOver is recorded yet. |
<!-- accessibility-status:end -->

## Accessibility

Use Alert Dialog for destructive or irreversible choices. When the dialog opens, Radix moves focus to `AlertDialogCancel`, so pressing Enter right away never confirms a destructive action. Pass `onOpenAutoFocus` to `AlertDialogContent` only if a different first focus is needed. `ConfirmModal` is wired on top of this alert-dialog primitive for the constrained confirmation pattern.

## Install

```bash
npx banhaten add alert-dialog
```

## Examples

Primary registry example: `examples/alert-dialog-demo.tsx`.

Open the live component page or run `npx banhaten docs alert-dialog` to inspect source files, install command, and examples.

## RTL Rules

- `inheritsDirection`: true
- `textDirection`: Title and description use dir="auto" for Arabic and English copy.
- `spacing`: Header, body, and footer use logical layout and Banhaten spacing tokens so action order and copy mirror naturally.
- `semantics`: Radix AlertDialog provides the modal alert role, focus trap, and safe cancellation behavior.

<!-- recent-changes:start -->
## Recent changes

Generated from CHANGELOG.md by `npm run changes:build`. The [changelog](../../../CHANGELOG.md) has changes across the system.

### 0.14.0 (2026-11-30)

- **Added:** `AlertDialogContent` takes an `intent` (`danger`, the default, `warning` or `default`) that sets the icon color and the action button together. `danger` gives a Soft Danger action (red text on a light red fill); `warning` and `default` give the primary action, the same rule `ConfirmModal` uses. An `intent` on `AlertDialogIcon` or a `variant` on `AlertDialogAction` still overrides it. `ConfirmModal` passes its intent through.
- **Added:** `AlertDialogContent` takes `align` (`start`, the default, or `center`), and `AlertDialogFooter` takes `appearance` (`tinted`, the default, or `plain`). Centered dialogs center the icon, title and text and split the footer into equal buttons. A tinted footer gives `AlertDialogCancel` the Secondary style; a plain one keeps Soft.
- **Added:** Alert Dialog actions stack on narrow dialogs. Below 384px of dialog width, as on a phone, `AlertDialogFooter` puts the action on top and Cancel under it, both full width, so long or Arabic labels no longer squeeze into one row.
- **Changed:** Alert Dialog has a new look, matching the new Alert Dialog component in the Figma library. The icon moves from beside the title to above it: a 48px Featured Icon circle (was 24px) with a 24px glyph, 16px above the title. Title and text sit 24px from the edges (was 20px), with 8px between them. The footer is a light gray band (`--bh-bg-raised-subtle`, which also shows in dark mode) with a line above it, 16px on every side (was 16px top and bottom, 20px at the sides) and 8px between buttons (was 10px), and its Cancel is a Secondary button (was Soft). On the band, Secondary takes the dialog surface color (`--bh-bg-raised`) so it stands out; its usual fill is the same gray as the band. Pass `appearance="plain"` to `AlertDialogFooter` for a white footer with a Soft Cancel. The neutral icon background moves from `--bh-bg-neutral-subtle` to `--bh-bg-neutral-soft`, matching the Modal featured icon. The docs and examples now show the dialog without an icon by default.
- **Migration:** Alert Dialog and Modal sizes are `sm`, `md` and `lg`. The middle size was called `default`, though `sm` is the default. `size="default"` still works and renders `md`, so nothing changes on screen; rename it to `md` when convenient. `data-size` now reports `md` for both.
- **Migration:** Alert Dialog actions: `AlertDialogAction` no longer falls back to the label "Confirm", and TypeScript now requires a label. Give it one that names the action, such as "Delete project". The content intent defaults to `danger`, so an action without a `variant` is a destructive one; it is now the Soft Danger button (see the next note). To match a `warning` or `default` icon, move its `intent` to `AlertDialogContent` and drop the action's `variant`.
<!-- recent-changes:end -->

<!-- registry-contract:start -->
## Registry Contract

This table is generated from `registry/index.json`; edit the component-owned source under `registry/catalog/components/`, not this table or the compiled index.
`supportedExports` is the exhaustive runtime import contract grouped by source module. `parts` is an ordered, non-exhaustive anatomy list.

| Field | Values |
| --- | --- |
| `lifecycle` | `stable` |
| `since` | `0.1.3` |
| `supportedExports` | `components/alert-dialog.tsx: AlertDialog, AlertDialogAction, AlertDialogBody, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogIcon, AlertDialogOverlay, AlertDialogPortal, AlertDialogTitle, AlertDialogTrigger, alertDialogContentVariants` |
| `parts` | `AlertDialog`, `AlertDialogTrigger`, `AlertDialogContent`, `AlertDialogPortal`, `AlertDialogOverlay`, `AlertDialogHeader`, `AlertDialogIcon`, `AlertDialogTitle`, `AlertDialogDescription`, `AlertDialogBody`, `AlertDialogFooter`, `AlertDialogCancel`, `AlertDialogAction` |
| `registryDependencies` | `button` |
| `features` | `alert-dialog semantics`, `cancel focus pattern`, `safe cancel action`, `destructive action`, `semantic intent icon`, `intent-matched action`, `stacked actions on narrow dialogs`, `icon above the title`, `start or center alignment`, `tinted or plain footer` |
| `intents` | `default`, `warning`, `danger` |
| `sizes` | `sm`, `md`, `lg` |
| `tokens` | `--bh-alert-dialog-border`, `--bh-alert-dialog-width`, `--bh-bg-backdrop`, `--bh-bg-danger-subtle`, `--bh-bg-neutral-soft`, `--bh-bg-raised`, `--bh-bg-raised-subtle`, `--bh-bg-warning-subtle`, `--bh-border-subtle`, `--bh-content-danger-default`, `--bh-content-default`, `--bh-content-subtle`, `--bh-content-warning-default`, `--bh-interactive-secondary-default`, `--bh-layout-floating-max`, `--bh-radius-2xl-12`, `--bh-radius-full`, `--bh-space-3xl-16`, `--bh-space-5xl-24`, `--bh-space-8xl-48`, `--bh-space-md-8`, `--bh-space-none`, `--bh-surface-ring`, `--bh-text-body-md-regular-font-size`, `--bh-text-body-md-regular-font-weight`, `--bh-text-body-md-regular-letter-spacing`, `--bh-text-body-md-regular-line-height`, `--bh-text-heading-sm-semibold-font-size`, `--bh-text-heading-sm-semibold-font-weight`, `--bh-text-heading-sm-semibold-letter-spacing`, `--bh-text-heading-sm-semibold-line-height`, `--bh-width-2xl-672`, `--bh-width-md-448`, `--bh-width-xl-576`, `--bh-z-overlay`, `--elevation-06`, `--elevation-06-ring`, `--elevation-06-shadow`, `--elevation-modal`, `--elevation-modal-ring`, `--elevation-modal-shadow` |
<!-- registry-contract:end -->
