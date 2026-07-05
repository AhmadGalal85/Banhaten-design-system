# Toast

Toast provides transient feedback for saves, errors, warnings, background work, and undoable actions. It uses a Sonner-style API with Banhaten token styling, semantic intents, action support, and logical LTR/RTL placement.

## API

```tsx
<Toaster />

toast.success("Project saved")
toast.danger("Unable to publish", {
  action: { label: "Retry", onClick: retry },
})
```

| Export | Purpose |
| --- | --- |
| `Toaster` | app-level toast viewport |
| `toast` | imperative toast API |
| `toast.success`, `toast.info`, `toast.warning`, `toast.danger` | semantic shortcuts |

| Prop | Values |
| --- | --- |
| `dir` | `ltr`, `rtl` |
| `side` | `start`, `end` |
| `position` | Sonner position override |

## Token Contract

Toast uses Banhaten raised surface, border, shadow, radius, body typography, action, danger, warning, success, info, and content tokens.

## RTL

`side="end"` resolves to top-right in LTR and top-left in RTL. Use `side="start"` for the opposite logical edge.

## Accessibility

Keep toast copy short and pair destructive failures with a visible retry or recovery path when possible. Do not use toasts as the only place for critical validation errors.

## Install

```bash
npx banhaten add toast
```

## Examples

Primary registry example: `examples/toast-demo.tsx`.

Open the live component page or run `npx banhaten docs toast` to inspect source files, install command, and examples.

## RTL Rules

- `inheritsDirection`: true
- `placement`: side="end" resolves to top-right in LTR and top-left in RTL; side="start" resolves to the opposite edge.
- `textDirection`: Toast content inherits the Toaster direction and uses tokenized typography classes.
