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

## Initials

Initials appear only from `md` (32px) up. At `2xs`, `xs` and `sm`, an `AvatarFallback` with text renders the user icon instead, even when initials or a name are passed; the text stays available to screen readers. Fallbacks with your own elements, such as a custom icon, are left as they are.

- Two letters at most: first and last name ("Ahmed Galal" → AG). A single name gives one letter.
- Arabic names use one letter, since two Arabic letters join and read as a word.
- Text with a space is treated as a name, so `<AvatarFallback>Ahmed Galal</AvatarFallback>` shows AG. `getAvatarInitials(name)` returns the same initials for your own markup.
- Initials follow the type scale at about 40% of the avatar, in semibold: 13px (`md`, body-xs), 14px (`lg`, body-sm), 15px (`xl`, body-md), 17px (`2xl`, heading-xs), 20px (`3xl`, heading-sm) and 24px (`4xl`, heading-md).

Below `md`, `AvatarGroupCount` sits as body-2xs semibold text in `content/subtle`, 6px after the stack, instead of in a circle.

## Token Contract

Avatar consumes Banhaten radius, sizing, border, shadow, status, background, and content tokens. The `md` and `lg` icon fallbacks use 18px glyphs in 20px slots; other avatar sizes keep their existing scale. Status and action markers should stay token-bound so themes and dark mode remain consistent.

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

<!-- registry-contract:start -->
## Registry Contract

This table is generated from `registry/index.json`; edit the component-owned source under `registry/catalog/components/`, not this table or the compiled index.
`supportedExports` is the exhaustive runtime import contract grouped by source module. `parts` is an ordered, non-exhaustive anatomy list.

| Field | Values |
| --- | --- |
| `supportedExports` | `components/avatar.tsx: Avatar, AvatarAction, AvatarBadge, AvatarFallback, AvatarGroup, AvatarGroupCount, AvatarIcon, AvatarImage, AvatarStatus, avatarActionVariants, avatarStatusVariants, avatarVariants, getAvatarInitials` |
| `parts` | `Avatar`, `AvatarImage`, `AvatarFallback`, `AvatarIcon`, `AvatarBadge`, `AvatarStatus`, `AvatarAction`, `AvatarGroup`, `AvatarGroupCount` |
| `registryDependencies` | None |
| `actions` | `custom`, `edit`, `verified`, `remove` |
| `forms` | `circular`, `rounded` |
| `sizes` | `2xs`, `xs`, `sm`, `md`, `lg`, `xl`, `2xl`, `3xl`, `4xl` |
| `statusColors` | `offline`, `busy`, `blocked`, `available`, `away` |
| `tokens` | `--bh-avatar-action-icon-size`, `--bh-avatar-action-icon-size-2xl`, `--bh-avatar-action-icon-size-3xl`, `--bh-avatar-action-icon-size-4xl`, `--bh-avatar-action-icon-size-large`, `--bh-avatar-action-icon-size-medium`, `--bh-avatar-action-icon-size-small`, `--bh-avatar-action-icon-size-tiny`, `--bh-avatar-action-icon-size-xlarge`, `--bh-avatar-action-icon-size-xsmall`, `--bh-avatar-action-size`, `--bh-avatar-action-size-2xl`, `--bh-avatar-action-size-3xl`, `--bh-avatar-action-size-4xl`, `--bh-avatar-action-size-large`, `--bh-avatar-action-size-medium`, `--bh-avatar-action-size-small`, `--bh-avatar-action-size-tiny`, `--bh-avatar-action-size-xlarge`, `--bh-avatar-action-size-xsmall`, `--bh-avatar-fallback-font-size-2xl`, `--bh-avatar-fallback-font-size-2xs`, `--bh-avatar-fallback-font-size-3xl`, `--bh-avatar-fallback-font-size-4xl`, `--bh-avatar-fallback-font-size-lg`, `--bh-avatar-fallback-font-size-md`, `--bh-avatar-fallback-font-size-sm`, `--bh-avatar-fallback-font-size-xl`, `--bh-avatar-fallback-font-size-xs`, `--bh-avatar-fallback-size`, `--bh-avatar-icon-size`, `--bh-avatar-icon-size-2xl`, `--bh-avatar-icon-size-2xs`, `--bh-avatar-icon-size-3xl`, `--bh-avatar-icon-size-4xl`, `--bh-avatar-icon-size-lg`, `--bh-avatar-icon-size-md`, `--bh-avatar-icon-size-sm`, `--bh-avatar-icon-size-xl`, `--bh-avatar-icon-size-xs`, `--bh-avatar-icon-slot-size`, `--bh-avatar-radius`, `--bh-avatar-size`, `--bh-avatar-size-2xl`, `--bh-avatar-size-2xs`, `--bh-avatar-size-3xl`, `--bh-avatar-size-4xl`, `--bh-avatar-size-lg`, `--bh-avatar-size-md`, `--bh-avatar-size-sm`, `--bh-avatar-size-xl`, `--bh-avatar-size-xs`, `--bh-avatar-status-ring`, `--bh-avatar-status-ring-default`, `--bh-avatar-status-ring-thin`, `--bh-avatar-status-size`, `--bh-avatar-status-size-large`, `--bh-avatar-status-size-medium`, `--bh-avatar-status-size-small`, `--bh-avatar-status-size-tiny`, `--bh-avatar-status-size-xlarge`, `--bh-avatar-status-size-xsmall`, `--bh-bg-accent-golden-default`, `--bh-bg-accent-red-default`, `--bh-bg-accent-sky-base`, `--bh-bg-default`, `--bh-bg-dim`, `--bh-bg-neutral-default`, `--bh-bg-neutral-medium`, `--bh-bg-neutral-subtle`, `--bh-bg-success-default`, `--bh-border-width-default`, `--bh-content-default`, `--bh-content-on-brand`, `--bh-content-subtle`, `--bh-font-weight-semibold`, `--bh-icon-slot-size-default`, `--bh-icon-stroke-210`, `--bh-icon-stroke-240`, `--bh-icon-stroke-260`, `--bh-icon-stroke-280`, `--bh-interactive-brand-default`, `--bh-interactive-danger-default`, `--bh-radius-full`, `--bh-radius-lg-8`, `--bh-space-md-8`, `--bh-space-none`, `--bh-space-sm-6`, `--bh-space-xl-12`, `--bh-space-xxs-2`, `--bh-text-body-2xs-semibold-font-size`, `--bh-text-body-2xs-semibold-line-height`, `--bh-text-body-sm-medium-font-size`, `--elevation-avatar-badge` |
<!-- registry-contract:end -->
