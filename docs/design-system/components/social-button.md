# Social Button

<!-- component-status:start -->
> **Deprecated** component, available since 0.1.1. See the [release policy](../release-policy.md) for what each lifecycle promises.
<!-- component-status:end -->

Social Button is the sign-in action primitive for supported identity providers. It includes platform styling, solid and outlined variants, icon-only mode, native focus-visible styling, RTL layout, and explicit localized messages.

## Deprecation

Social Button is deprecated and will be removed in 0.15.0, along with its `--bh-social-*` and `--elevation-social-button*` tokens. Most design systems leave provider sign-in out, because Google, Apple and the other providers publish their own button rules. It still works until then. The Figma library no longer has a Social button component.

Move each Social Button to a `Button` with the provider's own logo and wording:

```tsx
// Before
<SocialButton platform="google" variant="outline">Continue with Google</SocialButton>

// After
<Button variant="secondary">
  <GoogleLogo aria-hidden />
  Continue with Google
</Button>
```

Take the logo from the provider's brand kit and follow its button rules for color, size and text. For an icon-only button, use `Button size="icon"` with an `aria-label` such as "Continue with Google".

<!-- usage-guidance:start -->
## When to use

Generated from `recommendedFor` and `avoidWhen` in the component's registry contract.

### Use it for

- Existing code only, until it moves to Button with a provider logo before 0.15.0

### Avoid

- Any new sign-in or account-linking button; use Button with the provider's own logo and wording
- Sharing to social networks or generic brand actions; use Button with an icon
- The primary product action on a page; use Button
<!-- usage-guidance:end -->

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
| `messages` | partial provider-label catalog selected by product locale |

## Token Contract

Social Button uses Banhaten control, typography, radius, focus, spacing, and elevation tokens. Provider colors are the limited brand-color exception and should stay scoped to this component.

Text buttons hug their label, as in Figma: 12px side padding, an 18px icon, an 8px gap, and the label. Pass a width class such as `w-full` to stretch one. The `--bh-social-*-width` tokens are still set on the element for layouts that want the older fixed widths.

## RTL

Icon and label spacing uses logical flex rhythm in RTL. Labels remain English unless `messages`, `label`, or text children select another language; `arabicSocialButtonMessages` is available for an explicit Arabic locale.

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
- `messages`: Direction controls layout only. Pass label, children, aria-label, or messages to localize provider names.
- `spacing`: Uses logical label padding and flex gap so the icon/label order follows inherited direction.

<!-- recent-changes:start -->
## Recent changes

Generated from CHANGELOG.md by `npm run changes:build`. The [changelog](../../../CHANGELOG.md) has changes across the system.

### Next release

- **Deprecated:** `SocialButton` (`SocialButton`, `arabicSocialButtonMessages`, `socialButtonVariants`, `socialPlatformConfig`) is deprecated and will be removed in 0.15.0, with its `--bh-social-*` and `--elevation-social-button*` tokens. Most design systems leave provider sign-in out, because Google, Apple and others publish their own button rules. It keeps working until then; its docs page has moved out of the Components list to the Internal group, and the Figma library no longer has a Social button component. Migration: use `Button` with the provider's own logo as a leading icon and the provider's wording, for example `<Button variant="secondary"><GoogleLogo /> Continue with Google</Button>`, and follow that provider's brand rules. The Login demo no longer shows social sign-in buttons.

### 0.12.0 (2026-11-17)

- **Changed:** **Social Button**: buttons fit their label instead of using fixed widths.
<!-- recent-changes:end -->

<!-- registry-contract:start -->
## Registry Contract

This table is generated from `registry/index.json`; edit the component-owned source under `registry/catalog/components/`, not this table or the compiled index.
`supportedExports` is the exhaustive runtime import contract grouped by source module. `parts` is an ordered, non-exhaustive anatomy list.

| Field | Values |
| --- | --- |
| `lifecycle` | `deprecated` |
| `since` | `0.1.1` |
| `supportedExports` | `components/social-button.tsx: SocialButton, arabicSocialButtonMessages, socialButtonVariants, socialPlatformConfig` |
| `parts` | `SocialButton` |
| `registryDependencies` | None |
| `platforms` | `apple`, `facebook`, `google`, `linkedin`, `twitter`, `whatsapp` |
| `sizes` | `default`, `icon` |
| `tokens` | `--bh-bg-default`, `--bh-bg-default-hover`, `--bh-border-default`, `--bh-border-focus`, `--bh-border-width-default`, `--bh-content-default`, `--bh-icon-stroke-200`, `--bh-icon-stroke-225`, `--bh-opacity-50`, `--bh-social-apple-bg`, `--bh-social-apple-border`, `--bh-social-apple-fg`, `--bh-social-apple-hover`, `--bh-social-apple-icon`, `--bh-social-apple-icon-border`, `--bh-social-apple-outline-icon`, `--bh-social-apple-width`, `--bh-social-apple-width-rtl`, `--bh-social-button-bg`, `--bh-social-button-bg-hover`, `--bh-social-button-border`, `--bh-social-button-current-border`, `--bh-social-button-fg`, `--bh-social-button-focus-border`, `--bh-social-button-gap`, `--bh-social-button-height`, `--bh-social-button-icon`, `--bh-social-button-icon-size`, `--bh-social-button-label-padding-inline-end`, `--bh-social-button-padding-x`, `--bh-social-button-padding-y`, `--bh-social-button-radius`, `--bh-social-button-width`, `--bh-social-button-width-rtl`, `--bh-social-facebook-bg`, `--bh-social-facebook-fg`, `--bh-social-facebook-hover`, `--bh-social-facebook-icon`, `--bh-social-facebook-outline-icon`, `--bh-social-facebook-width`, `--bh-social-facebook-width-rtl`, `--bh-social-google-bg`, `--bh-social-google-border`, `--bh-social-google-fg`, `--bh-social-google-hover`, `--bh-social-google-width`, `--bh-social-google-width-rtl`, `--bh-social-linkedin-bg`, `--bh-social-linkedin-fg`, `--bh-social-linkedin-hover`, `--bh-social-linkedin-icon`, `--bh-social-linkedin-outline-icon`, `--bh-social-linkedin-width`, `--bh-social-linkedin-width-rtl`, `--bh-social-twitter-bg`, `--bh-social-twitter-border`, `--bh-social-twitter-fg`, `--bh-social-twitter-hover`, `--bh-social-twitter-icon`, `--bh-social-twitter-icon-border`, `--bh-social-twitter-outline-icon`, `--bh-social-twitter-width`, `--bh-social-twitter-width-rtl`, `--bh-social-whatsapp-bg`, `--bh-social-whatsapp-fg`, `--bh-social-whatsapp-hover`, `--bh-social-whatsapp-icon`, `--bh-social-whatsapp-outline-icon`, `--bh-social-whatsapp-width`, `--bh-social-whatsapp-width-rtl`, `--bh-text-button-font-size`, `--bh-text-button-font-weight`, `--bh-text-button-letter-spacing`, `--bh-text-button-line-height`, `--elevation-component-default`, `--elevation-social-button`, `--elevation-social-button-focus` |
| `variants` | `solid`, `outline` |
<!-- registry-contract:end -->
