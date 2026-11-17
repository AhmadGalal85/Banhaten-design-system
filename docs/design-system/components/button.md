# Button

<!-- component-status:start -->
> **Stable** component, available since 0.1.1. See the [release policy](../release-policy.md) for what each lifecycle promises.
>
> **Figma:** [library page](https://www.figma.com/design/LVAWtr5A5oEcAvsBmk6vdt/Banhaten-Design-system-3.0?node-id=138-1465), main components [Button](https://www.figma.com/design/LVAWtr5A5oEcAvsBmk6vdt/Banhaten-Design-system-3.0?node-id=138-2724), [Link Button](https://www.figma.com/design/LVAWtr5A5oEcAvsBmk6vdt/Banhaten-Design-system-3.0?node-id=159-1664), [Icon Button](https://www.figma.com/design/LVAWtr5A5oEcAvsBmk6vdt/Banhaten-Design-system-3.0?node-id=158-2400), [Close Button](https://www.figma.com/design/LVAWtr5A5oEcAvsBmk6vdt/Banhaten-Design-system-3.0?node-id=159-2866).
<!-- component-status:end -->

Button is the primary action primitive for forms, workflows, navigation actions, and destructive confirmations. It supports semantic variants, text and icon sizes, loading composition, link composition through `asChild`, and RTL-safe icon behavior.

<!-- usage-guidance:start -->
## When to use

Generated from `recommendedFor` and `avoidWhen` in the component's registry contract.

### Use it for

- Primary, secondary, quiet, and destructive actions
- Actions aligned with fields through the semantic density prop

### Avoid

- Mutually exclusive value selection; use Segmented Control or Toggle Group
- Navigation that should remain a semantic link
<!-- usage-guidance:end -->

<!-- do-dont:start -->
## Do and don't

Generated from `doDont` in the component's registry contract.

| Do | Don't |
| --- | --- |
| Give each area one primary (default) button for the main action, and make the others secondary or ghost. | Make every button in a row primary. Nothing stands out, so people can't tell which action matters. |
| Use variant="danger" for destructive actions, with a label that names what happens, such as Delete project. | Show a destructive action in the primary style, where it looks like the safe default. |
| Use Segmented Control when people pick one of a few values, such as Day, Week or Month. | Build a value picker from a row of buttons and restyle the chosen one. |
<!-- do-dont:end -->

## API

```tsx
<Button variant="default" size="default">
  Save changes
</Button>
```

| Prop | Values | Default |
| --- | --- | --- |
| `variant` | `default`, `secondary`, `soft`, `outline`, `ghost`, `ghost-primary`, `danger`, `soft-danger`, `white`, `link` | `default` |
| `size` | `sm` (32px), `md` (36px), `default` or `lg` (40px), `xl` (48px), `2xl` (52px), `icon-xs` (28px), `icon-sm`, `icon-md`, `icon` or `icon-lg`, `icon-xl`, `icon-2xl` | `default` |
| `shape` | `default`, `pill` | `default` |
| `inline` | `boolean`, with `variant="link"` only | `false` |
| `linkStyle` | `primary`, `neutral`, `danger`, `white`, with `variant="link"` only | `primary` |
| `underline` | `boolean`, with `variant="link"` only | `false` |
| `asChild` | `boolean` | `false` |
| `disabled` | `boolean` | `false` |
| `aria-busy` | `boolean` | none |

`destructive` and `soft-destructive` remain accepted as deprecated compatibility aliases. Replace them with `danger` and `soft-danger`, respectively; the aliases are not separate visual treatments and will remain available for the repository's documented deprecation window.

### Link button

`variant="link"` alone keeps the button box (the size's height, side padding, and a ghost hover fill), so existing toolbars, banners, and file rows don't move. Add `inline` for the Figma Link Button: no padding or fill, 20, 24, or 28 pixels tall for `sm`, `default`, and `lg` (`xs` follows `sm`, `xl` follows `lg`), a 2px gap before an optional trailing chevron, and body-xs, body-sm, or body-lg medium text. Hover and press underline the label, and the Primary style also turns `--bh-content-link-hover` on hover.

`linkStyle` picks the Figma style: `primary` (`--bh-content-link`), `neutral` (`--bh-content-default`), `danger` (`--bh-content-danger-default`), or `white` (`--bh-content-on-color`, for dark or colored surfaces). `underline` keeps the label underlined at rest. Both work with or without `inline`.

```tsx
<Button inline variant="link">
  View all
  <ChevronRightIcon data-icon="inline-end" data-rtl-flip="true" />
</Button>
<Button inline linkStyle="danger" size="md" variant="link">Remove</Button>
<Button inline underline linkStyle="neutral" variant="link">Terms</Button>
```

Use a Link Button for actions. For navigation, render an anchor through `asChild` so the element stays a real link.

### Close button

`CloseButton` is the Figma Close Button: a round, icon-only dismiss control exported from the same module. It renders its own X icon and the accessible name "Close"; pass `label` for a more specific name, or children to swap the icon.

| Prop | Values | Default |
| --- | --- | --- |
| `variant` | `"ghost"` (neutral surfaces), `"white"` (colored or dark surfaces), `"outlined"` (secondary fill and a 1px subtle edge) | `"ghost"` |
| `size` | `"xs"` 16px, `"sm"` 20px, `"md"` 24px, `"lg"` 32px, with 12, 16, 20 and 24px icons | `"md"` |
| `label` | accessible name; an explicit `aria-label` wins | `"Close"` |
| `asChild` | render the child element instead of a `button` | `false` |

```tsx
<CloseButton onClick={onDismiss} />
<CloseButton label="Dismiss banner" size="sm" variant="white" />
<CloseButton size="lg" variant="outlined" />
```

Ghost and Outlined use a `--bh-content-subtle` icon; White uses `--bh-content-on-color` and drops to 50% opacity when disabled. Hover fills Ghost and White with `--bh-interactive-ghost-hover` and Outlined with `--bh-interactive-secondary-hover`. Focus shows a 2px ring at 30% (`--elevation-component-focus-ring-sm`).

## Examples

```tsx
<Button>
  <PlusIcon data-icon="inline-start" />
  New request
</Button>

<Button variant="outline">
  Continue
  <ArrowRightIcon data-icon="inline-end" data-rtl-flip="true" />
</Button>

<Button disabled aria-busy="true">
  <Spinner data-icon="inline-start" />
  Loading
</Button>
```

```tsx
<div dir="rtl">
  <Button>إرسال</Button>
  <Button variant="outline">
    متابعة
    <ArrowRightIcon data-icon="inline-end" data-rtl-flip="true" />
  </Button>
</div>
```

## Token Contract

Button consumes semantic interaction, content, border, radius, typography, spacing, opacity, and elevation tokens. Component source should not hard-code Figma color, spacing, radius, or elevation recipes.

- Typography: `--bh-text-button-*` (body-sm medium, 14/20) for `default`/`lg`, `xl` and `2xl`; `--bh-text-button-sm-*` (body-xs medium, 13/20) for `sm` and `md`
- Shape: `--bh-control-default`; `shape="pill"` (the Figma Icon Button Pill form) uses `--bh-radius-full`
- Icon-only sizes: `icon-xs` is 28px square through `--bh-button-xs-height`, matching the Figma Icon Button xs size; `icon-sm` through `icon-2xl` reuse the text button heights
- Heights and padding: `--bh-button-*-height`, `--bh-button-*-padding-x`, `--bh-button-*-padding-y`. Content sits 16px from the edge on `default`/`lg`, `xl` and `2xl` and 12px on `md` and `sm`, whether it starts or ends with text or an icon.
- Icon rhythm: `--bh-button-icon-size` is an 18px glyph inside `--bh-button-icon-slot-size` at 20px. `--bh-button-gap` (8px, 6px on `sm` through `--bh-button-gap-sm`) separates icon and label; `--bh-button-icon-offset` and `--bh-button-label-padding-x` are 0 so icons and text share the same edge padding.
- Link button: `--bh-button-link-sm-height`, `--bh-button-link-md-height`, `--bh-button-link-lg-height` (20, 24, 28), `--bh-button-link-gap` (2px), and `--bh-button-link-padding` (0) apply with `inline`. Link text uses `--bh-content-link`, `--bh-content-link-hover`, `--bh-content-default`, `--bh-content-danger-default`, or `--bh-content-on-color`.
- Close button: `--bh-button-close-{xs,sm,md,lg}-size` (16, 20, 24, 32) and `--bh-button-close-{xs,sm,md,lg}-icon-size` (12, 16, 20, 24).
- Effects: `--elevation-button-raised`, `--elevation-button-secondary`, `--elevation-button-soft`, `--elevation-button-focus`, `--elevation-button-danger-focus`. `--elevation-button-soft` is the Figma dark-inset-top highlight: transparent in Light, a 1px `--bh-alpha-alpha-transparent-to-100` top line in Dark.

## RTL Rules

- Button inherits `dir` from the nearest parent.
- Text labels render with `dir="auto"` so Arabic and English labels resolve naturally.
- Use `data-icon="inline-start"` and `data-icon="inline-end"` to mark leading and trailing icons.
- Use `data-rtl-flip="true"` only for directional icons that should mirror, such as arrows and chevrons.

<!-- accessibility-status:start -->
## Accessibility status

Generated from the test suite by `npm run a11y:status`. A check reads Tested only when a test case backs it.

| Check | Status | Evidence |
| --- | --- | --- |
| Automated scan | Passes in CI | axe-core scans the component's playground page on every run in `playground/e2e/component-quality.spec.ts`. |
| Keyboard | Not tested | No component test presses keys yet. |
| Roles, names and states | Tested, 5 tests | `playground/src/test/close-button-checkbox-field.test.tsx` (2), `playground/src/test/icon-geometry.test.tsx` (1), `playground/src/test/page-header-actions.test.tsx` (1), `playground/src/test/page-header-comfortable.test.tsx` (1) |
| Right to left | Passes in CI | `playground/e2e/component-quality.spec.ts` renders the page right to left at 324px and checks the direction and overflow. |
| Screen reader | Not tested | No manual pass with NVDA, JAWS or VoiceOver is recorded yet. |
<!-- accessibility-status:end -->

## Accessibility

- Use native `type`, `disabled`, and `aria-busy` attributes for behavior.
- Icon-only buttons must have an accessible name through `aria-label`.
- Use `asChild` for anchors or router links instead of nesting interactive elements.

## Install

```bash
npx banhaten add button
```

<!-- recent-changes:start -->
## Recent changes

Generated from CHANGELOG.md by `npm run changes:build`. Showing the latest 6 of 8; the [changelog](../../../CHANGELOG.md) has the rest.

### 0.12.0 (2026-11-17)

- **Added:** Button's `variant="link"` takes three new props for the Figma Link Button. `inline` drops the button box: 20, 24 or 28px tall (sm, default, lg), no padding, a 2px gap before an optional chevron, and an underline on hover (`--bh-button-link-*` tokens). `linkStyle` is `primary`, `neutral`, `danger` or `white`. `underline` keeps the line at rest. The `ButtonLinkStyle` type is exported.
- **Added:** Button takes `size="icon-2xs"` (28px, `--bh-button-2xs-height`) and `shape="pill"`.
- **Added:** `CloseButton` (exported from `button`) is the Figma Close Button:
  - `variant` is `ghost`, `white` or `outlined`.
  - `size` is `xs`, `sm`, `md` or `lg`: 16 to 32px, with 12 to 24px icons.
  - `label` sets the accessible name.
- **Migration:** Button no longer has the `success` and `warning` variants, which the Figma Button set never had. A Button with either variant now renders without a fill. Use `default`, `secondary` or another Figma style, and show status with Alert, Badge or a toast intent. `banhaten doctor` reports each one as `removed-button-variant`. ConfirmModal with `intent="warning"` now confirms with the primary button, matching the Figma Modal footer's primary and danger treatments; its warning icon still carries the tone. The tokens that only those variants used are gone too: `--bh-interactive-success-default`, `-hover` and `-pressed`, `--bh-interactive-warning-default`, `-hover` and `-pressed`, `--bh-content-on-success` and `--bh-content-on-warning`.

### 0.11.0 (2026-11-12)

- **Changed:** Button padding has two steps and no longer depends on icons. Content sits 16px from the edge on `default`, `lg` and `xl` and 12px on `sm` and `xs`, whether a side starts with text or an icon, matching the Button set in Figma.
  - `--bh-button-lg-padding-x` and `--bh-button-md-padding-x` are now 16px; they were 12 and 10.
  - `--bh-button-sm-padding-x` and `--bh-button-xs-padding-x` are now 12px; they were 8 and 6.
  - `--bh-button-label-padding-x` and `--bh-button-icon-offset` are now 0; they were 4px and −2px.
  - `--bh-button-gap` is now 8px and `--bh-button-gap-xs` 6px; they were 4 and 2. The space between an icon and its label stays the same.
  - Text-only buttons look the same at `lg`, `xl` and `sm` and grow 4px at `default` and `xs`. A side that starts with an icon moves out by 6px at `lg`, `xl` and `sm` and 8px at `default` and `xs`. The old −2px offset pulled icons in.
  - Toolbar buttons and the expanded Page Header actions read the same tokens and change with them.

### 0.6.0 (2026-10-28)

- **Added:** Button renders `data-variant` with its variant (`default` for primary), so containers can style actions by variant.
<!-- recent-changes:end -->

<!-- registry-contract:start -->
## Registry Contract

This table is generated from `registry/index.json`; edit the component-owned source under `registry/catalog/components/`, not this table or the compiled index.
`supportedExports` is the exhaustive runtime import contract grouped by source module. `parts` is an ordered, non-exhaustive anatomy list.

| Field | Values |
| --- | --- |
| `lifecycle` | `stable` |
| `since` | `0.1.1` |
| `supportedExports` | `components/button.tsx: Button, CloseButton, buttonVariants, closeButtonVariants` |
| `parts` | `Button`, `CloseButton` |
| `registryDependencies` | `spinner` |
| `props.variant` | `"default" \| "secondary" \| "soft" \| "outline" \| "ghost" \| "ghost-primary" \| "danger" \| "soft-danger" \| "white" \| "link" \| "destructive" \| "soft-destructive"; default "default"; Ten canonical semantic treatments. The deprecated destructive and soft-destructive compatibility aliases remain accepted and map to danger and soft-danger, respectively.` |
| `props.density` | `"compact" \| "default" \| "comfortable"; default "comfortable"; Preferred cross-component sizing contract. Maps to sm (32px), md (36px) or lg (40px), keeping icon-only buttons square.` |
| `props.shape` | `"default" \| "pill"; default "default"; The Figma Icon Button form. pill rounds the button fully with radius-full; default keeps the control radius.; since 0.12.0` |
| `props.inline` | `boolean; default false; With variant="link", renders the Figma Link Button: no padding or fill, 20/24/28px tall for sm/default/lg, a 2px icon gap, and an underline on hover and press. Without it the link keeps the button box.; since 0.12.0` |
| `props.linkStyle` | `"primary" \| "neutral" \| "danger" \| "white"; default "primary"; With variant="link", the Figma Link Button style: content-link, content-default, content-danger-default, or content-on-color text.; since 0.12.0` |
| `props.underline` | `boolean; default false; With variant="link", keeps the label underlined at rest.; since 0.12.0` |
| `densities` | `compact`, `default`, `comfortable` |
| `features` | `CloseButton: the Figma Close Button, a round icon-only dismiss control. variant ghost (default; content-subtle icon, ghost-hover fill), white (content-on-color icon for colored surfaces, 50% opacity when disabled) or outlined (interactive-secondary fill with a 1px border-subtle edge); size xs/sm/md/lg = 16/20/24/32px with 12/16/20/24px icons (default md); radius-full; 2px focus ring at 30% (--elevation-component-focus-ring-sm); label sets the accessible name (default "Close"); children replace the built-in X icon; asChild supported.` |
| `sizes` | `sm`, `md`, `default`, `lg`, `xl`, `2xl`, `icon-xs`, `icon-sm`, `icon-md`, `icon`, `icon-lg`, `icon-xl`, `icon-2xl` |
| `tokens` | `--bh-bg-always-white`, `--bh-border-brand-strong`, `--bh-border-danger-strong`, `--bh-border-default`, `--bh-border-disabled`, `--bh-border-focus`, `--bh-border-subtle`, `--bh-border-width-default`, `--bh-button-2xl-height`, `--bh-button-2xl-padding-y`, `--bh-button-close-icon-size-current`, `--bh-button-close-lg-icon-size`, `--bh-button-close-lg-size`, `--bh-button-close-md-icon-size`, `--bh-button-close-md-size`, `--bh-button-close-size-current`, `--bh-button-close-sm-icon-size`, `--bh-button-close-sm-size`, `--bh-button-close-xs-icon-size`, `--bh-button-close-xs-size`, `--bh-button-gap`, `--bh-button-gap-sm`, `--bh-button-icon-offset`, `--bh-button-icon-size`, `--bh-button-icon-slot-size`, `--bh-button-label-padding-x`, `--bh-button-lg-height`, `--bh-button-lg-padding-x`, `--bh-button-link-gap`, `--bh-button-link-lg-height`, `--bh-button-link-md-height`, `--bh-button-link-padding`, `--bh-button-link-sm-height`, `--bh-button-md-height`, `--bh-button-md-padding-x`, `--bh-button-md-padding-y`, `--bh-button-secondary-border`, `--bh-button-secondary-focus-border`, `--bh-button-sm-height`, `--bh-button-sm-padding-x`, `--bh-button-xl-height`, `--bh-button-xl-padding-x`, `--bh-button-xl-padding-y`, `--bh-button-xs-height`, `--bh-content-brand-default`, `--bh-content-danger-default`, `--bh-content-default`, `--bh-content-disabled`, `--bh-content-link`, `--bh-content-link-hover`, `--bh-content-on-brand`, `--bh-content-on-color`, `--bh-content-on-light`, `--bh-content-subtle`, `--bh-control-default`, `--bh-icon-stroke-200`, `--bh-interactive-brand-default`, `--bh-interactive-brand-disabled`, `--bh-interactive-brand-hover`, `--bh-interactive-brand-pressed`, `--bh-interactive-danger-default`, `--bh-interactive-danger-disabled`, `--bh-interactive-danger-hover`, `--bh-interactive-danger-pressed`, `--bh-interactive-danger-soft-default`, `--bh-interactive-danger-soft-disabled`, `--bh-interactive-danger-soft-hover`, `--bh-interactive-danger-soft-pressed`, `--bh-interactive-ghost-default`, `--bh-interactive-ghost-disabled`, `--bh-interactive-ghost-hover`, `--bh-interactive-ghost-pressed`, `--bh-interactive-outlined-default`, `--bh-interactive-outlined-disabled`, `--bh-interactive-outlined-hover`, `--bh-interactive-outlined-pressed`, `--bh-interactive-secondary-default`, `--bh-interactive-secondary-disabled`, `--bh-interactive-secondary-hover`, `--bh-interactive-secondary-pressed`, `--bh-interactive-soft-default`, `--bh-interactive-soft-disabled`, `--bh-interactive-soft-hover`, `--bh-interactive-soft-pressed`, `--bh-opacity-30`, `--bh-opacity-50`, `--bh-radius-full`, `--bh-space-none`, `--bh-text-body-lg-medium-font-size`, `--bh-text-body-lg-medium-letter-spacing`, `--bh-text-body-lg-medium-line-height`, `--bh-text-body-sm-medium-font-size`, `--bh-text-body-sm-medium-letter-spacing`, `--bh-text-body-sm-medium-line-height`, `--bh-text-body-xs-medium-font-size`, `--bh-text-body-xs-medium-letter-spacing`, `--bh-text-body-xs-medium-line-height`, `--bh-text-button-font-size`, `--bh-text-button-font-weight`, `--bh-text-button-letter-spacing`, `--bh-text-button-line-height`, `--bh-text-button-sm-font-size`, `--bh-text-button-sm-letter-spacing`, `--bh-text-button-sm-line-height`, `--elevation-button-danger-focus`, `--elevation-button-focus`, `--elevation-button-raised`, `--elevation-button-secondary`, `--elevation-button-secondary-focus`, `--elevation-button-soft`, `--elevation-component-focus-ring-sm` |
| `variants` | `default`, `secondary`, `soft`, `outline`, `ghost`, `ghost-primary`, `danger`, `soft-danger`, `white`, `link` |
<!-- registry-contract:end -->
