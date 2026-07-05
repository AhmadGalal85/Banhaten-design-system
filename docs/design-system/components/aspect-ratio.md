# Aspect Ratio

Aspect Ratio wraps Radix AspectRatio for fixed-format media, screenshots, and preview surfaces.

## API

```tsx
<AspectRatio ratio={16 / 9}>
  <img src="/preview.png" alt="Preview" />
</AspectRatio>
```

| Prop | Values |
| --- | --- |
| `ratio` | any positive number |

## Token Contract

Aspect Ratio uses Banhaten neutral background and radius tokens by default.

## RTL

Aspect Ratio is direction-neutral.

## Accessibility

Provide accessible names for media rendered inside the ratio box.

## Install

```bash
npx banhaten add aspect-ratio
```

## Examples

Primary registry example: `examples/aspect-ratio-demo.tsx`.

Open the live component page or run `npx banhaten docs aspect-ratio` to inspect source files, install command, and examples.

## RTL Rules

- `inheritsDirection`: false
- `geometry`: Aspect Ratio controls media geometry and does not alter text direction.
