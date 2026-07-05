# Avatar

Avatar represents people, accounts, teams, and system actors. It supports images, initials, icon fallback, circular or rounded forms, status dots, action overlays, stacked groups, group counts, size scale, and RTL-safe overlap.

## API

```tsx
<Avatar name="Ahmed Galal" src="/avatars/avatar-01.jpg" status="available" />

<AvatarGroup>
  <Avatar name="Nora" />
  <Avatar name="Omar" />
  <AvatarGroupCount>+4</AvatarGroupCount>
</AvatarGroup>
```

| Prop | Values |
| --- | --- |
| `size` | `2xs`, `xs`, `sm`, `md`, `lg`, `xl`, `2xl`, `3xl`, `4xl` |
| `form` | `circular`, `rounded` |
| `status` | `offline`, `busy`, `blocked`, `available`, `away` |
| `action` | `custom`, `edit`, `verified`, `remove` |

## Token Contract

Avatar consumes Banhaten radius, sizing, border, shadow, status, background, and content tokens. Status and action markers should stay token-bound so themes and dark mode remain consistent.

## RTL

Avatar groups use logical negative margin so overlap reverses naturally in RTL. Status and action affordances use logical end placement.

## Accessibility

Use `name` or accessible image alt text for user avatars. Decorative grouped avatars can be hidden from assistive tech when the surrounding row already names the people.

## Install

```bash
npx banhaten add avatar
```

## Examples

Primary registry example: `examples/avatar-demo.tsx`.

Open the live component page or run `npx banhaten docs avatar` to inspect source files, install command, and examples.

## RTL Rules

- `inheritsDirection`: true
- `groupOverlap`: Uses logical -ms spacing so overlap reverses naturally in RTL.
- `badgePlacement`: Status dots use logical end/bottom positioning; avatar actions use logical end/top positioning.
