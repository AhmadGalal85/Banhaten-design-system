# Resizable

Resizable wraps `react-resizable-panels` for split panes and workbench layouts.

## API

```tsx
<ResizablePanelGroup direction="horizontal">
  <ResizablePanel defaultSize={30}>Sidebar</ResizablePanel>
  <ResizableHandle withHandle />
  <ResizablePanel defaultSize={70}>Content</ResizablePanel>
</ResizablePanelGroup>
```

## Token Contract

Resizable uses Banhaten border, focus, raised surface, radius, and icon sizing tokens.

## RTL

Panel order follows DOM order. Use logical layout around the panel group for RTL shells.

## Accessibility

`react-resizable-panels` provides keyboard-adjustable resize handles.

## Install

```bash
npx banhaten add resizable
```

## Examples

Primary registry example: `examples/resizable-demo.tsx`.

Open the live component page or run `npx banhaten docs resizable` to inspect source files, install command, and examples.

## RTL Rules

- `inheritsDirection`: true
- `layout`: Panel order follows DOM order; use logical shell layout for RTL workspaces.
