# Avatar

<!-- component-status:start -->
> **Stable** component, available since 0.1.1. See the [release policy](../release-policy.md) for what each lifecycle promises.
>
> **Figma:** [library page](https://www.figma.com/design/LVAWtr5A5oEcAvsBmk6vdt/Banhaten-Design-system-3.0?node-id=172-2047), main components [Avatar](https://www.figma.com/design/LVAWtr5A5oEcAvsBmk6vdt/Banhaten-Design-system-3.0?node-id=172-2124), [Avatar group stacked 1.2](https://www.figma.com/design/LVAWtr5A5oEcAvsBmk6vdt/Banhaten-Design-system-3.0?node-id=382-43513), [Avatar profile](https://www.figma.com/design/LVAWtr5A5oEcAvsBmk6vdt/Banhaten-Design-system-3.0?node-id=242-20045).
<!-- component-status:end -->

Avatar represents people, accounts, teams, and system actors. It supports images, initials, icon fallback, circular or rounded forms, status dots, action overlays, stacked groups, group counts, size scale, and RTL-safe overlap.

<!-- usage-guidance:start -->
## When to use

Generated from `recommendedFor` and `avoidWhen` in the component's registry contract.

### Use it for

- A person, team, or workspace next to their name in lists, tables, menus, and feeds
- Stacked groups of assignees or participants with an overflow count

### Avoid

- Decorative icons or product logos; use an icon or image directly
- The only way to identify someone; pair it with a visible or accessible name
<!-- usage-guidance:end -->

<!-- do-dont:start -->
## Do and don't

Generated from `doDont` in the component's registry contract.

| Do | Don't |
| --- | --- |
| Show the person's name next to their avatar, or give the avatar an accessible name. | Make the avatar the only way to tell who someone is. |
| Stack several people in an AvatarGroup and fold the rest into AvatarGroupCount. | Line up a long row of separate avatars that wraps or overflows. |
| Use Avatar for people, teams and workspaces. | Put product logos or decorative icons in an Avatar. Use the icon or image directly. |
<!-- do-dont:end -->

## API

```tsx
<Avatar name="Ahmed Galal" src="/avatars/avatar-01.jpg" status="available" />

<AvatarGroup>
  <Avatar name="Menna Hassan" />
  <Avatar name="Malek Adel" />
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

Below `md`, `AvatarGroupCount` sits as body-2xs semibold text in `content/subtle`, 6px after the stack, instead of in a circle. From `md` up the count sits in a circle in medium weight: body-2xs (12/16) on `md` and `lg`, body-sm (14/20) on `xl`, and the initials size on larger avatars.

Stacks overlap by 6px up to `sm`, 8px on `md` and `lg`, and 10px from `xl` up (`--bh-avatar-group-overlap-sm|md|lg`). The separator ring is 1.5px up to `sm` and 2px above (`--bh-avatar-group-ring-thin|default`).

The `rounded` form follows the avatar size: 6px radius up to `sm`, 8px from `md` to `3xl`, and 10px at `4xl` (`--bh-avatar-radius-rounded-sm|md|lg`). Image avatars draw a 1px inside hairline in `border/subtle` (`--bh-avatar-image-border`) so light photos keep an edge on white surfaces; initials and icon fallbacks have none.

## Token Contract

Avatar consumes Banhaten radius, sizing, border, shadow, status, background, and content tokens. The `md` and `lg` icon fallbacks use 20px glyphs in 20px slots; other avatar sizes keep their existing scale. Status and action markers should stay token-bound so themes and dark mode remain consistent.

## RTL

Avatar groups use logical negative margin so overlap reverses naturally in RTL. Status and action affordances use logical end placement.

<!-- accessibility-status:start -->
## Accessibility status

Generated from the test suite by `npm run a11y:status`. A check reads Tested only when a test case backs it.

| Check | Status | Evidence |
| --- | --- | --- |
| Automated scan | Passes in CI | axe-core scans the component's playground page on every run in `playground/e2e/component-quality.spec.ts`. |
| Keyboard | Not tested | No component test presses keys yet. |
| Roles, names and states | Tested, 1 test | `playground/src/test/component-smoke.test.tsx` (1) |
| Right to left | Passes in CI | `playground/e2e/component-quality.spec.ts` renders the page right to left at 324px and checks the direction and overflow. |
| Screen reader | Not tested | No manual pass with NVDA, JAWS or VoiceOver is recorded yet. |
<!-- accessibility-status:end -->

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

<!-- recent-changes:start -->
## Recent changes

Generated from CHANGELOG.md by `npm run changes:build`. Showing the latest 6 of 7; the [changelog](../../../CHANGELOG.md) has the rest.

### 0.12.0 (2026-11-17)

- **Changed:** **Avatar**:
  - `shape="rounded"` follows the size: 6, 8 or 10px.
  - Image avatars get a 1px `--bh-avatar-image-border` hairline.
  - Groups overlap 6, 8 or 10px by size, and group counts are medium weight.
- **Fixed:** `AvatarStatus` matches the Figma Avatar status dot:
  - It sits on the avatar's edge. The dot's center is about 38° below the inline-end side of a circle, and near the corner of a rounded square. Before, it was pushed into the corner of the avatar's box, so on circles it sat inside the face.
  - Its ring shows again, cut from the surface color. `cn()` merged the ring width away as a second border color, so the dot had no ring at all.
  - Ring widths follow Figma per size: 1, 1.3, 1.8, 2.5, 3 and 4px from tiny to xlarge.
  - New tokens hold the values: `--bh-avatar-status-ring-{tiny,xsmall,small,medium,large,xlarge}` for the rings, and `--bh-avatar-status-{x,y}-{circular,rounded}` for the center point. `--bh-avatar-status-ring-default` and `--bh-avatar-status-ring-thin` stay for compatibility.
- **Fixed:** `AvatarAction` matches the Figma call to action, in the same style as the status dot:
  - The badge's center sits on the avatar's edge, about 48° above the inline-end side of a circle, and near the corner of a rounded square. It used to be pushed a quarter of its size past the box corner.
  - Each badge has a ring cut from the surface color, 0.9 to 2.1px across the Figma sizes. The verified badge keeps its own outline instead.
  - The edit badge is Figma's blue (`--bh-bg-accent-blue-default`). It was the brand color, which is black in the default theme.
  - The edit icon is a filled pencil sized like Figma's, remove uses `--bh-bg-danger-default`, and icons use `--bh-content-on-color`.
  - New tokens: `--bh-avatar-action-ring-{tiny..4xl}` and `--bh-avatar-action-{x,y}-{circular,rounded}`.
- **Fixed:** AvatarStatus and AvatarAction follow their Avatar's size when `size` is omitted.

### 0.11.0 (2026-11-12)

- **Changed:** Avatar initials appear only from `md` (32px) up. At `2xs`, `xs` and `sm`, an `AvatarFallback` with text shows the user icon; the text stays available to screen readers. Fallbacks with your own elements are unchanged.
- **Changed:** `AvatarFallback` shows two letters at most and one letter for Arabic text, and turns a name with a space into initials.
<!-- recent-changes:end -->

<!-- registry-contract:start -->
## Registry Contract

This table is generated from `registry/index.json`; edit the component-owned source under `registry/catalog/components/`, not this table or the compiled index.
`supportedExports` is the exhaustive runtime import contract grouped by source module. `parts` is an ordered, non-exhaustive anatomy list.

| Field | Values |
| --- | --- |
| `lifecycle` | `stable` |
| `since` | `0.1.1` |
| `supportedExports` | `components/avatar.tsx: Avatar, AvatarAction, AvatarBadge, AvatarFallback, AvatarGroup, AvatarGroupCount, AvatarIcon, AvatarImage, AvatarStatus, avatarActionVariants, avatarStatusVariants, avatarVariants, getAvatarInitials` |
| `parts` | `Avatar`, `AvatarImage`, `AvatarFallback`, `AvatarIcon`, `AvatarBadge`, `AvatarStatus`, `AvatarAction`, `AvatarGroup`, `AvatarGroupCount` |
| `registryDependencies` | None |
| `actions` | `custom`, `edit`, `verified`, `remove` |
| `features` | `AvatarStatus and AvatarAction follow the parent Avatar size when size is omitted (Figma Bottom 6/8/10/14/14/16/16/20/20 and Top 10/12/14/16/16/18/20/24/24 from 2xs to 4xl); outside an Avatar they default to medium` |
| `forms` | `circular`, `rounded` |
| `sizes` | `2xs`, `xs`, `sm`, `md`, `lg`, `xl`, `2xl`, `3xl`, `4xl` |
| `statusColors` | `offline`, `busy`, `blocked`, `available`, `away` |
| `tokens` | `--bh-avatar-action-icon-size`, `--bh-avatar-action-icon-size-2xl`, `--bh-avatar-action-icon-size-3xl`, `--bh-avatar-action-icon-size-4xl`, `--bh-avatar-action-icon-size-large`, `--bh-avatar-action-icon-size-medium`, `--bh-avatar-action-icon-size-small`, `--bh-avatar-action-icon-size-tiny`, `--bh-avatar-action-icon-size-xlarge`, `--bh-avatar-action-icon-size-xsmall`, `--bh-avatar-action-ring`, `--bh-avatar-action-ring-2xl`, `--bh-avatar-action-ring-3xl`, `--bh-avatar-action-ring-4xl`, `--bh-avatar-action-ring-large`, `--bh-avatar-action-ring-medium`, `--bh-avatar-action-ring-small`, `--bh-avatar-action-ring-tiny`, `--bh-avatar-action-ring-xlarge`, `--bh-avatar-action-ring-xsmall`, `--bh-avatar-action-size`, `--bh-avatar-action-size-2xl`, `--bh-avatar-action-size-3xl`, `--bh-avatar-action-size-4xl`, `--bh-avatar-action-size-large`, `--bh-avatar-action-size-medium`, `--bh-avatar-action-size-small`, `--bh-avatar-action-size-tiny`, `--bh-avatar-action-size-xlarge`, `--bh-avatar-action-size-xsmall`, `--bh-avatar-action-x`, `--bh-avatar-action-x-circular`, `--bh-avatar-action-x-rounded`, `--bh-avatar-action-y`, `--bh-avatar-action-y-circular`, `--bh-avatar-action-y-rounded`, `--bh-avatar-fallback-font-size-2xl`, `--bh-avatar-fallback-font-size-2xs`, `--bh-avatar-fallback-font-size-3xl`, `--bh-avatar-fallback-font-size-4xl`, `--bh-avatar-fallback-font-size-lg`, `--bh-avatar-fallback-font-size-md`, `--bh-avatar-fallback-font-size-sm`, `--bh-avatar-fallback-font-size-xl`, `--bh-avatar-fallback-font-size-xs`, `--bh-avatar-fallback-size`, `--bh-avatar-group-overlap`, `--bh-avatar-group-overlap-lg`, `--bh-avatar-group-overlap-md`, `--bh-avatar-group-overlap-sm`, `--bh-avatar-group-ring`, `--bh-avatar-group-ring-default`, `--bh-avatar-group-ring-thin`, `--bh-avatar-icon-size`, `--bh-avatar-icon-size-2xl`, `--bh-avatar-icon-size-2xs`, `--bh-avatar-icon-size-3xl`, `--bh-avatar-icon-size-4xl`, `--bh-avatar-icon-size-lg`, `--bh-avatar-icon-size-md`, `--bh-avatar-icon-size-sm`, `--bh-avatar-icon-size-xl`, `--bh-avatar-icon-size-xs`, `--bh-avatar-icon-slot-size`, `--bh-avatar-image-border`, `--bh-avatar-image-border-width`, `--bh-avatar-radius`, `--bh-avatar-radius-rounded-lg`, `--bh-avatar-radius-rounded-md`, `--bh-avatar-radius-rounded-sm`, `--bh-avatar-rounded-radius`, `--bh-avatar-size`, `--bh-avatar-size-2xl`, `--bh-avatar-size-2xs`, `--bh-avatar-size-3xl`, `--bh-avatar-size-4xl`, `--bh-avatar-size-lg`, `--bh-avatar-size-md`, `--bh-avatar-size-sm`, `--bh-avatar-size-xl`, `--bh-avatar-size-xs`, `--bh-avatar-status-ring`, `--bh-avatar-status-ring-large`, `--bh-avatar-status-ring-medium`, `--bh-avatar-status-ring-small`, `--bh-avatar-status-ring-tiny`, `--bh-avatar-status-ring-xlarge`, `--bh-avatar-status-ring-xsmall`, `--bh-avatar-status-size`, `--bh-avatar-status-size-large`, `--bh-avatar-status-size-medium`, `--bh-avatar-status-size-small`, `--bh-avatar-status-size-tiny`, `--bh-avatar-status-size-xlarge`, `--bh-avatar-status-size-xsmall`, `--bh-avatar-status-x`, `--bh-avatar-status-x-circular`, `--bh-avatar-status-x-rounded`, `--bh-avatar-status-y`, `--bh-avatar-status-y-circular`, `--bh-avatar-status-y-rounded`, `--bh-bg-accent-blue-default`, `--bh-bg-accent-golden-default`, `--bh-bg-accent-red-default`, `--bh-bg-accent-sky-base`, `--bh-bg-danger-default`, `--bh-bg-default`, `--bh-bg-dim`, `--bh-bg-neutral-default`, `--bh-bg-neutral-medium`, `--bh-bg-neutral-subtle`, `--bh-bg-success-default`, `--bh-border-width-default`, `--bh-content-default`, `--bh-content-on-brand`, `--bh-content-on-color`, `--bh-content-subtle`, `--bh-font-weight-medium`, `--bh-font-weight-semibold`, `--bh-icon-slot-size-default`, `--bh-icon-stroke-210`, `--bh-icon-stroke-240`, `--bh-icon-stroke-260`, `--bh-icon-stroke-280`, `--bh-interactive-brand-default`, `--bh-radius-full`, `--bh-radius-lg-8`, `--bh-space-none`, `--bh-space-sm-6`, `--bh-space-xl-12`, `--bh-space-xxs-2`, `--bh-text-body-2xs-medium-font-size`, `--bh-text-body-2xs-semibold-font-size`, `--bh-text-body-2xs-semibold-line-height`, `--bh-text-body-sm-medium-font-size`, `--elevation-avatar-badge` |
<!-- registry-contract:end -->
