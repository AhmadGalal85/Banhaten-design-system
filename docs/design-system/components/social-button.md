# Social Button

Social Button is the sign-in action primitive for supported identity providers. It includes Figma-matched platform styling, solid and outlined variants, icon-only mode, native focus-visible styling, and RTL labels.

## API

```tsx
<SocialButton platform="google">Continue with Google</SocialButton>
<SocialButton platform="apple" variant="outline" size="icon" aria-label="Continue with Apple" />
```

| Prop | Values |
| --- | --- |
| `platform` | `apple`, `facebook`, `google`, `linkedin`, `twitter`, `whatsapp` |
| `variant` | `solid`, `outline` |
| `size` | `default`, `icon` |
| `label` | localized label override |

## Token Contract

Social Button uses Banhaten control, typography, radius, focus, spacing, and shadow tokens. Provider colors are the limited brand-color exception and should stay scoped to this component.

## RTL

When direction is RTL, platform labels default to Arabic where provided. Icon and label spacing uses logical flex rhythm.

## Accessibility

Icon-only social buttons must provide `aria-label`. Button text should name the provider and the action, such as `Continue with Google`.

## Install

```bash
npx banhaten add social-button
```

## Examples

Primary registry example: `examples/social-button-demo.tsx`.

Open the live component page or run `npx banhaten docs social-button` to inspect source files, install command, and examples.

## RTL Rules

- `inheritsDirection`: true
- `labels`: Defaults to the Arabic platform label when the document direction is RTL, and accepts an explicit label for nested RTL surfaces.
- `spacing`: Uses logical label padding and flex gap so the icon/label order follows inherited direction.
