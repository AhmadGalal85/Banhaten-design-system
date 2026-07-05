# Alert Dialog

Alert Dialog is the destructive or consequential confirmation primitive. It is backed by Radix AlertDialog so focus, Escape behavior, outside interaction, and alert-dialog semantics are handled by the correct primitive.

## API

```tsx
<AlertDialog>
  <AlertDialogTrigger asChild>
    <Button variant="danger">Delete project</Button>
  </AlertDialogTrigger>
  <AlertDialogContent>
    <AlertDialogHeader>
      <AlertDialogIcon intent="danger" />
      <AlertDialogTitle>Delete project?</AlertDialogTitle>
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

| Prop | Values |
| --- | --- |
| `size` | `sm`, `default`, `lg` |
| `intent` | `default`, `warning`, `danger` |

## Token Contract

Alert Dialog uses Banhaten raised surface, backdrop, border, radius, shadow, semantic intent, body typography, focus, and button tokens.

## RTL

The surface inherits direction. Title and description use `dir="auto"` and action layout uses logical flex order.

## Accessibility

Use Alert Dialog for destructive or irreversible choices. Focus should land on the cancel action by default when you build higher-level confirmations. `ConfirmModal` is wired on top of this alert-dialog primitive for the constrained confirmation pattern.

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
