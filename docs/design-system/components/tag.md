# Tag

<!-- component-status:start -->
> **Stable** component, available since 0.1.1. See the [release policy](../release-policy.md) for what each lifecycle promises.
>
> **Figma:** [library page](https://www.figma.com/design/LVAWtr5A5oEcAvsBmk6vdt/Banhaten-Design-system-3.0?node-id=188-64710), main components [Tag](https://www.figma.com/design/LVAWtr5A5oEcAvsBmk6vdt/Banhaten-Design-system-3.0?node-id=188-64712).
<!-- component-status:end -->

Tags identify compact metadata, filters, or removable selections.

The implementation follows the Figma component at `Design system 3.0 Copy / Tag` (`188:64712`). It supports every variant in the matrix: `simple`, `dot`, `flag`, `avatar`, and `icon`; `default`, `active`, and `disabled` states with native hover and focus-visible styling; `xs`, `md`, and `lg` sizes; optional close button; LTR and RTL.

<!-- usage-guidance:start -->
## When to use

Generated from `recommendedFor` and `avoidWhen` in the component's registry contract.

### Use it for

- Values a user picked, such as filters, recipients, or skills, often with a close button
- Selectable chips in a filter row with default, active, and disabled states

### Avoid

- Read-only status labels; use Badge
- Primary actions; use Button
- Single-choice view switches; use Segmented Control
<!-- usage-guidance:end -->

## API

```tsx
<Tag
  type="simple"
  size="md"
  state="default"
  showCloseButton={false}
  dir="ltr"
>
  Design
</Tag>
```

| Prop | Values | Default |
| --- | --- | --- |
| `type` | `simple`, `dot`, `flag`, `avatar`, `icon` | `simple` |
| `size` | `xs`, `md`, `lg` | `md` |
| `state` | `default`, `active`, `disabled` | `default` |
| `showCloseButton` | `boolean` | `false` |
| `disabled` | `boolean` | `false` |
| `dir` | `ltr`, `rtl`, `auto` | `auto` |
| `avatar` | `ReactNode` | initials placeholder |
| `flag` | `ReactNode` | token-colored placeholder |
| `icon` | `ReactNode` | plus icon |
| `onClose` | close-button click handler | none |

## Token Contract

The component consumes semantic design-system tokens only:

- Text and icons: `content.default`, `content.disabled`, `content.primary`, `content.onColor`, `content.muted`
- Backgrounds: `background.default`, `background.hover`, `background.pressed`, `background.disabled`, `background.selected`, `background.danger`
- Borders: `border.default`, `border.disabled`, `border.brand`, `border.focus`, `border.subtle`
- Shape: `shape.control`, `shape.badge`, `shape.avatar`
- Density: `density.controlHeight`, `density.controlPaddingX`

## Pixel Rules

- `xs` tags are `24px` tall and use body-xs medium text.
- `md` tags are `28px` tall and use body-sm medium text.
- `lg` tags are `36px` tall and use body-sm medium text.
- Simple tags use centered text and no leading slot.
- Dot, flag, avatar, and icon tags use a `20px` leading slot at `md` and `lg` and a `16px` slot at `xs` (`--bh-tag-media-size`, `--bh-tag-media-size-xs`); the default icon glyph is `20px`, or `14px` at `xs` (`--bh-tag-icon-size`, `--bh-tag-icon-size-xs`).
- An `xs` dot, flag, avatar, or icon tag with a close button has `4px` side padding (`--bh-tag-xs-media-padding-x`).
- The active border is `1px` at `xs` and `1.5px` at `md` and `lg`.
- Close buttons are `16px` with a `12px` icon. In a disabled tag the close button dims to 50% opacity.
- Focused tags use a brand border plus an outside focus ring at reduced opacity.
- Active tags use selected/brand treatment and a stronger brand border.
- Disabled tags use disabled background, border, and content tokens.
- RTL uses logical inline padding and inherited direction so leading media, label, and close button mirror naturally.

## Install

```bash
npx banhaten add tag
```

## Examples

Primary registry example: `examples/tag-demo.tsx`.

Open the live component page or run `npx banhaten docs tag` to inspect source files, install command, and examples.

## RTL Rules

- `inheritsDirection`: true
- `spacing`: Uses logical inline padding and inherited flex direction so the leading media, label, and close button mirror naturally.
- `textDirection`: Text labels use dir="auto" for short Arabic and English tag labels.
- `closeButton`: The close affordance is a 16px token-sized icon button using currentColor and the tag disabled state.

<!-- accessibility-status:start -->
## Accessibility status

Generated from the test suite by `npm run a11y:status`. A check reads Tested only when a test case backs it.

| Check | Status | Evidence |
| --- | --- | --- |
| Automated scan | Passes in CI | axe-core scans the component's playground page on every run in `playground/e2e/component-quality.spec.ts`. |
| Keyboard | Not tested | No component test presses keys yet. |
| Roles, names and states | Not tested | No component test checks roles, accessible names or ARIA states yet. |
| Right to left | Passes in CI | `playground/e2e/component-quality.spec.ts` renders the page right to left at 324px and checks the direction and overflow. |
| Screen reader | Not tested | No manual pass with NVDA, JAWS or VoiceOver is recorded yet. |
<!-- accessibility-status:end -->

## Accessibility

This component relies on `@radix-ui/react-slot` for its base accessibility behavior. Keep required labels, titles, descriptions, and focusable trigger/content relationships intact when composing it.

<!-- recent-changes:start -->
## Recent changes

Generated from CHANGELOG.md by `npm run changes:build`. The [changelog](../../../CHANGELOG.md) has changes across the system.

### 0.12.0 (2026-11-17)

- **Changed:** **Tag**:
  - xs tags use 16px media and 4px padding with a close button.
  - The xs active border is 1px, and a disabled tag's close button dims.
<!-- recent-changes:end -->

<!-- registry-contract:start -->
## Registry Contract

This table is generated from `registry/index.json`; edit the component-owned source under `registry/catalog/components/`, not this table or the compiled index.
`supportedExports` is the exhaustive runtime import contract grouped by source module. `parts` is an ordered, non-exhaustive anatomy list.

| Field | Values |
| --- | --- |
| `lifecycle` | `stable` |
| `since` | `0.1.1` |
| `supportedExports` | `components/tag.tsx: Tag, TagAvatar, TagCloseButton, TagDot, TagFlag, TagIcon, tagVariants` |
| `parts` | `Tag`, `TagDot`, `TagFlag`, `TagAvatar`, `TagIcon`, `TagCloseButton` |
| `registryDependencies` | None |
| `sizes` | `xs`, `md`, `lg` |
| `states` | `default`, `active`, `disabled` |
| `tokens` | `--bh-bg-accent-green-default`, `--bh-bg-always-dark`, `--bh-bg-always-white`, `--bh-bg-brand-subtle`, `--bh-bg-danger-default`, `--bh-bg-neutral-bold`, `--bh-bg-neutral-subtle`, `--bh-border-brand-strong`, `--bh-border-default`, `--bh-border-disabled`, `--bh-border-focus`, `--bh-border-subtle`, `--bh-border-width-default`, `--bh-content-brand-default`, `--bh-content-default`, `--bh-content-disabled`, `--bh-content-muted`, `--bh-content-on-neutral`, `--bh-control-default`, `--bh-control-md`, `--bh-icon-stroke-200`, `--bh-icon-stroke-225`, `--bh-interactive-ghost-hover`, `--bh-interactive-secondary-default`, `--bh-interactive-secondary-disabled`, `--bh-interactive-secondary-hover`, `--bh-opacity-40`, `--bh-opacity-50`, `--bh-radius-full`, `--bh-radius-xs-2`, `--bh-space-3xl-16`, `--bh-space-5xl-24`, `--bh-space-lg-10`, `--bh-space-md-8`, `--bh-space-none`, `--bh-space-sm-6`, `--bh-space-xl-12`, `--bh-space-xs-4`, `--bh-tag-active-border-width`, `--bh-tag-focus-ring-inset`, `--bh-tag-focus-ring-width`, `--bh-tag-icon-current`, `--bh-tag-icon-size`, `--bh-tag-icon-size-xs`, `--bh-tag-media-current`, `--bh-tag-media-size`, `--bh-tag-media-size-xs`, `--bh-tag-xs-media-padding-x`, `--bh-text-body-3xs-semibold-font-size`, `--bh-text-body-3xs-semibold-font-weight`, `--bh-text-body-3xs-semibold-line-height`, `--bh-text-body-sm-medium-font-size`, `--bh-text-body-sm-medium-font-weight`, `--bh-text-body-sm-medium-letter-spacing`, `--bh-text-body-sm-medium-line-height`, `--bh-text-body-xs-medium-font-size`, `--bh-text-body-xs-medium-font-weight`, `--bh-text-body-xs-medium-letter-spacing`, `--bh-text-body-xs-medium-line-height`, `--bh-z-raised`, `--elevation-component-focus-ring-sm` |
| `types` | `simple`, `dot`, `flag`, `avatar`, `icon` |
<!-- registry-contract:end -->
