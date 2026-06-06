# Steps

Steps show progress through a sequential task. The implementation follows the Figma nodes `HorizontalSteps` (`570:2780`), `VerticalSteps` (`567:76719`), `VerticalStepItem` (`567:5342`), and `HorizontalStepItem` (`569:78346`).

## API

```tsx
<Steps
  direction="horizontal"
  indicator="icon"
  rtl={false}
  items={[
    { label: "Label", caption: "Caption", supportText: "Support" },
    { label: "Label", caption: "Caption", supportText: "Support" },
  ]}
/>
```

| Prop | Values | Default |
| --- | --- | --- |
| `direction` | `horizontal`, `vertical` | `horizontal` |
| `indicator` | `icon`, `number` | `icon` |
| `alignment` | `leading`, `trailing` | `leading` |
| `rtl` | `boolean` | `false` |
| `items` | `StepItem[]` | six default steps |

## Pixel Rules

- Step markers are `28px` circles using `--bg-inverse` with white icon or semibold number text.
- Connector lines are `1px` using `--border-default`.
- Horizontal items are `240px` wide in standalone mode and flex equally inside `HorizontalSteps`.
- Horizontal item content uses `15px / 24px` medium labels and `14px / 20px` captions.
- Vertical items are `400px` wide with a `24px` gap between marker rail and content.
- Vertical item labels use `17px / 28px`; support text and captions use `15px / 24px`.
- Vertical slot content is `76px` tall with the purple subtle background and dashed purple border.
- Action buttons are `36px` tall with the design-system primary and secondary treatment.
- RTL mirrors marker placement, text alignment, support text order, and horizontal connector direction.
