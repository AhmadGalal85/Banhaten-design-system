# Component Token Consistency Audit

Date: 2026-06-13

## Scope

Reviewed the distributable component surface in `registry/components`, the expanded component CSS/TSX in `registry/components/expanded`, the generated/global token CSS in `registry/styles/globals.css`, and the playground mirrors.

Checks run:

- `npm run tokens:check` passed.
- `npm run registry:check` passed.
- `npm --prefix playground run test:components` passed, with 97 component smoke tests passing.

The build/tests are healthy. The work below is about consistency, maintainability, and making sure component geometry, spacing, typography, color, opacity, focus, and motion are driven by Banhaten tokens instead of local raw values.

## System-Wide Changes Needed

1. Move component-specific tokens into the token pipeline.
   - `registry/styles/globals.css` currently contains many manually maintained component tokens and shadow tokens inside the generated root block, especially around the component-token section.
   - Add these component aliases to a structured source, such as `tokens/banhaten.tokens.json` or a dedicated `componentAliasDeclarations()` function in `scripts/generate-token-css.mjs`.
   - Extend `scripts/check-token-contract.mjs` so component aliases are checked like the existing shadcn, select, and pagination aliases.

2. Normalize component token values that duplicate base spacing/radius tokens.
   - Exact base-token matches should use `var(--bh-space-*)`, `var(--bh-radius-*)`, or `var(--bh-control-*)`.
   - Examples: `36px`, `32px`, `24px`, `20px`, `16px`, `14px`, `12px`, `10px`, `8px`, `6px`, `4px`, `2px`, and `1px` should not stay as bare pixel values when they represent spacing, sizing, border width, or control geometry.
   - Values that are intentionally Figma-specific and do not map to base tokens should still be semantic component tokens, not raw values inside component files.

3. Add missing shared utility tokens.
   - Border/focus widths: `1px`, `1.5px`, `2px`, `3px`, `4px`.
   - Motion durations: at least fast/default values for cases like `160ms` and `200ms`.
   - Z-index layers if overlays should be standardized instead of using `z-10`, `z-20`, `z-30`, `z-50`.
   - Layout widths if expanded components are considered production components, not only showcases.

4. Add a static token-discipline check.
   - Fail on raw `px`, `rem`, hex/rgb/hsl colors, non-token opacity, and Tailwind numeric spacing/sizing classes in `registry/components`.
   - Allow a documented exception list for SVG `viewBox`, SVG path data, `0`, `100%`, `currentColor`, `transparent`, external brand colors, and approved media query breakpoints.

## Approved Exceptions

### Media Query Breakpoints

- Expanded-component breakpoint pixels inside `@media` conditions are approved exceptions.
- Rationale: CSS custom properties are not reliably supported as media query operands, so using `var(--bh-*)` directly in `@media (max-width: ...)` would reduce compatibility.
- Scope: this exception only applies to the media query condition itself. Widths, spacing, padding, gaps, and component geometry inside the media query body should still use semantic Banhaten tokens.
- Current approved expanded-component breakpoints: Catalog Components Showcase `1100px` and `640px`, Icon Explorer `980px` and `620px`, Page Header `820px` and `560px`.

## Core Component Changes Needed

### Accordion

- Replace `data-[disabled]:opacity-50` with `data-[disabled]:opacity-[var(--bh-opacity-50)]`.
- Replace `duration-200` with a motion token, for example `duration-[var(--bh-duration-fast)]`.

### Alert

- Replace `tracking-[0px]` with the relevant typography token letter-spacing, usually `var(--bh-text-*-letter-spacing)`.
- Replace RTL-only `leading-5` with the matching typography line-height token.
- Replace `focus-visible:ring-2` and `focus-visible:ring-offset-2` with the shared focus shadow/token pattern used by Button, Input, Select, and Checkbox.

### Attribute

- Replace the default `labelWidth: "220px"` with a semantic token such as `--bh-attribute-label-width`.
- Replace responsive `sm:size-12` with a tokenized size, for example a `--bh-attribute-icon-size-lg` alias.

### Button

- No direct component-file spacing/color issues found. Keep it as the reference pattern for token-backed sizes, spacing, typography, state colors, focus, and icon offsets.

### Button Group

- Replace the label `px-0.5` utility with a token-backed value, probably `px-[var(--bh-button-group-label-padding-x)]`.
- In `globals.css`, convert exact hardcoded button-group geometry values to base token aliases where possible.

### Card

- Replace the full-image overlay `to-[rgb(36_39_48_/_0.8)]` with a semantic overlay token such as `--bh-card-media-overlay`.
- In `globals.css`, review card widths/heights like vertical width, horizontal width, media heights, and action max width. Keep Figma-specific values as semantic card tokens, but derive exact spacing matches from base tokens.

### Checkbox

- Replace inline border-width values `1px` and `2px` with shared border-width tokens.
- Replace the indeterminate dash `h-0.5 w-2` with checkbox-specific control tokens.
- Replace fallback icon sizing `size-6` with a component token.

### Date Picker

- Mostly tokenized.
- Optional cleanup: standardize overlay layer utilities such as `z-20` if a z-index token scale is added.

### Divider

- Core divider is token-clean from the static pass.

### Input

- Core input is token-clean from the static pass.
- In `globals.css`, derive input width/heights and exact icon/tag sizes from base tokens when possible.

### Menu

- Mostly tokenized.
- In `globals.css`, derive exact menu heights/sizes from base spacing tokens where possible; keep non-scale widths as semantic menu tokens.

### Modal

- Replace modal action label `px-1` with a token-backed label padding.
- Optional cleanup: standardize `z-50` overlay layering if a z-index token scale is added.

### Pagination

- Component file is token-clean from the static pass.
- In `globals.css`, review hardcoded pagination widths and item/icon sizes. Exact base matches should use `var(--bh-space-*)`; Figma-specific widths should remain semantic pagination tokens.

### Progress

- Component file is token-clean from the static pass.

### Progress Slider

- Component is mostly tokenized.
- Optional cleanup: standardize `z-10`, `z-20`, and `z-30` if z-index tokens are added.

### Radio Card

- Replace root `w-[338px]` with a semantic token, likely `--bh-radio-card-width`. Do not reuse checkbox card width unless the shared width is intentional and named as a shared card-control width.
- Replace inline `1px` and `2px` border-width variables with shared border-width tokens.
- Replace the payment/logo dimensions `h-[32px]`, `w-[46px]`, `h-[11px]`, and `w-[33px]` with semantic radio-card media tokens.
- Replace raw SVG fills `#172B85` and `#7F57F1` with component media color tokens or documented brand illustration exceptions.
- Replace `opacity-60` utilities with `opacity-[var(--bh-opacity-60)]`.

### Radio Group

- Replace `max-w-[42rem]` helper/error copy widths with a semantic token, such as `--bh-radio-group-message-max-width`.
- Optional cleanup: standardize `z-10` if z-index tokens are added.

### Select

- Component is mostly tokenized.
- Align Radix `sideOffset = 4` with `--bh-select-menu-offset`, or document why JS offset and CSS menu offset differ.

### Select Content

- Uses semantic Banhaten color tokens for flags/payment/status media. No direct token issue found from the static pass.

### Slider

- Component is mostly tokenized.
- Optional cleanup: standardize `z-10`, `z-20`, and `z-30` if z-index tokens are added.

### Social Button

- Move the raw provider color table out of component-local values into semantic tokens or a documented external-brand exception map.
- Neutral colors should map to existing Banhaten tokens where possible, for example `#101B2E` to `--bh-bg-always-dark` or `--bh-content-default`, `#FFFFFF` to `--bh-bg-always-white` or `--bh-content-on-brand`, and the neutral alpha borders to `--bh-border-subtle` or `--bh-border-default`.
- Provider brand colors like Facebook, LinkedIn, WhatsApp, and Google SVG fills can remain brand-specific only if documented as external brand assets.
- Replace `disabled:opacity-50` with `disabled:opacity-[var(--bh-opacity-50)]`.
- Replace `pe-0.5` label spacing with a token-backed value.

### Spinner

- Replace `size-4` with `size-[var(--bh-spinner-size)]` or `size-[var(--bh-space-3xl-16)]`.

### Tag

- Component is tokenized in the core file. Expanded `tag.css` still needs opacity cleanup.

### Textarea

- Component file is token-clean from the static pass.
- In `globals.css`, derive exact tag/helper/icon sizes from base tokens where possible and keep fractional SVG-related values as semantic textarea tokens.

### Toggle

- Replace icon sizes `size-3` and `size-3.5` with toggle icon-size tokens.

### Toolbar

- Component file is token-clean from the static pass.

### Tooltip

- Replace `tracking-[0px]` with the matching typography letter-spacing token.
- Pointer geometry is otherwise tokenized well and can be used as a reference for complex CSS shapes.

## Expanded Component Changes Needed

### Activity Feed

- Replace `width: 600px` with `--activity-feed-width` backed by Banhaten spacing/layout tokens where possible.
- Replace `filter: brightness(0.99)` with tokenized hover colors or semantic state tokens.
- Replace `opacity: 0.56` with `var(--bh-opacity-55)` or a dedicated disabled opacity token.

### Banner

- Replace raw `opacity: 1` with `var(--bh-opacity-100)` if the strict rule is no raw opacity values.

### Breadcrumbs

- No direct spacing/color issues found from the static pass.

### Catalog Components Showcase

- Replace raw grid widths `320px`, `500px`, `260px`, `343px` with semantic layout tokens.
- Media breakpoints `1100px` and `640px` are approved literal exceptions in `@media` conditions.

### Command Bar

- No direct raw `px` or opacity issues found in the static pass. It already uses many local aliases backed by Banhaten tokens.

### Expanded Divider

- Replace `opacity: 0.64` with a Banhaten opacity token or a semantic divider emphasis token.

### File Upload

- Replace `max-width: 500px` and `max-width: 343px` with semantic file-upload width tokens.
- Replace `opacity: 0.6` with `var(--bh-opacity-60)`.

### Icon Explorer

- This file has the largest number of raw layout dimensions.
- Replace raw grid/sidebar/card widths and min-heights such as `300px`, `42px`, `74px`, `1280px`, `280px`, `86px`, `760px`, `64px`, `150px`, `170px`, `26px`, `28px`, `176px`, `360px`, `180px`, `118px`, `112px`, `220px`, and `210px` with `--icons-*` layout tokens.
- Media breakpoints `980px` and `620px` are approved literal exceptions in `@media` conditions.
- Replace `opacity: 0.7` with `var(--bh-opacity-70)`.
- If Icon Explorer is a documentation app rather than a reusable UI component, document it as layout-specific and exclude it from strict component-token linting.

### Onboarding Step List Item

- No direct raw-value issues found in the static pass.

### Page Header

- Replace `opacity: 0.56` with `var(--bh-opacity-55)` or a semantic disabled/muted action token.
- Media breakpoints `820px` and `560px` are approved literal exceptions in `@media` conditions.

### Slideout

- No direct raw `px` or opacity issues found in the static pass. Its local variables are mostly backed by Banhaten tokens.

### Steps

- Replace `width: min(900px, 100%)`, `width: min(400px, 100%)`, and `width: 240px` with semantic steps layout tokens.

### Table

- Replace the fallback `min-width: var(--ds-table-min-width, 960px)` with a token-backed fallback.
- Replace `min-width: 118px` for progress with a semantic table progress token.
- Replace raw opacities `0.55`, `1`, and `0.56` with Banhaten opacity tokens.
- Replace `transition: transform 160ms ease` with a shared motion duration/easing token.

### Tabs

- No direct raw `px` or opacity issues found in the static pass.

### Expanded Tag

- Replace `opacity: 0.72` with `var(--bh-opacity-70)` or a semantic disabled tag opacity token.

### Timeline

- Replace `width: min(600px, 100%)`, `width: min(1000px, 100%)`, and `width: 240px` with semantic timeline layout tokens.

## Suggested Priority Order

1. Add component-token source-of-truth and static linting first. This prevents more drift while cleanup happens.
2. Fix core component direct violations next: Social Button, Radio Card, Alert, Checkbox, Attribute, Spinner, Toggle, Card.
3. Normalize `registry/styles/globals.css` component tokens so exact values derive from base Banhaten tokens.
4. Clean expanded CSS components, starting with Table, Activity Feed, File Upload, Page Header, Steps, Timeline, and Icon Explorer.
5. Re-run `npm run tokens:check`, `npm run registry:check`, and `npm --prefix playground run test:components`.
