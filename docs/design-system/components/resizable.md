# Resizable

<!-- component-status:start -->
> **Stable** component, available since 0.1.3. See the [release policy](../release-policy.md) for what each lifecycle promises.
<!-- component-status:end -->

Resizable wraps `react-resizable-panels` for split panes and workbench layouts.

<!-- usage-guidance:start -->
## When to use

Generated from `recommendedFor` and `avoidWhen` in the component's registry contract.

### Use it for

- Split views users adjust, such as list and detail, editor and preview, or a chat beside a document
- Tool layouts where panel sizes matter to the task

### Avoid

- Simple responsive layouts; use CSS grid or flex
- Temporary side content; use Sheet
<!-- usage-guidance:end -->

## API

```tsx
<ResizablePanelGroup direction="horizontal">
  <ResizablePanel defaultSize="30%">Projects</ResizablePanel>
  <ResizableHandle withHandle />
  <ResizablePanel defaultSize="70%">Clinic booking app</ResizablePanel>
</ResizablePanelGroup>
```

## Token Contract

Resizable uses Banhaten border, focus, raised surface, radius, and icon sizing tokens.

## RTL

Panel order follows DOM order. Use logical layout around the panel group for RTL shells.

<!-- accessibility-status:start -->
## Accessibility status

Generated from the test suite by `npm run a11y:status`. A check reads Tested only when a test case backs it.

| Check | Status | Evidence |
| --- | --- | --- |
| Automated scan | Covered by CI | axe-core scans the component's playground page on every run in `playground/e2e/component-quality.spec.ts`. |
| Keyboard | Not tested | No component test presses keys yet. |
| Roles, names and states | Not tested | No component test checks roles, accessible names or ARIA states yet. |
| Right to left | Covered by CI | `playground/e2e/component-quality.spec.ts` renders the page right to left at 324px and checks the direction and overflow. |
| Screen reader | Not tested | No manual pass with NVDA, JAWS or VoiceOver is recorded yet. |
<!-- accessibility-status:end -->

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

<!-- recent-changes:start -->
## Recent changes

Generated from CHANGELOG.md by `npm run changes:build`. The [changelog](../../../CHANGELOG.md) has changes across the system.

### 0.13.0 (2026-11-19)

- **Fixed:** `ResizablePanelGroup` takes its size from `className`. react-resizable-panels sets an inline `height: 100%` and `width: 100%`, which beat classes such as `h-64`, so a group inside a parent without a fixed height collapsed to its content. The group still fills its parent by default.
<!-- recent-changes:end -->

<!-- registry-contract:start -->
## Registry Contract

This table is generated from `registry/index.json`; edit the component-owned source under `registry/catalog/components/`, not this table or the compiled index.
`supportedExports` is the exhaustive runtime import contract grouped by source module. `parts` is an ordered, non-exhaustive anatomy list.

| Field | Values |
| --- | --- |
| `lifecycle` | `stable` |
| `since` | `0.1.3` |
| `supportedExports` | `components/resizable.tsx: ResizableHandle, ResizablePanel, ResizablePanelGroup` |
| `parts` | `ResizablePanelGroup`, `ResizablePanel`, `ResizableHandle` |
| `registryDependencies` | None |
| `features` | `horizontal panels`, `vertical panels`, `keyboard resize handle` |
| `tokens` | `--bh-bg-raised`, `--bh-border-focus`, `--bh-border-subtle`, `--bh-border-width-default`, `--bh-content-muted`, `--bh-radius-full`, `--bh-space-3xl-16`, `--bh-space-4xl-20`, `--bh-space-5xl-24`, `--bh-space-6xl-32`, `--bh-z-raised`, `--elevation-button-focus`, `--elevation-component-focus-ring` |
<!-- registry-contract:end -->
