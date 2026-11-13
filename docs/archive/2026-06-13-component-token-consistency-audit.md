# Component Token Consistency Audit

Date: 2026-06-13

## Scope

Reviewed the distributable component surface in `registry/components`, expanded component files in `registry/components/expanded`, generated/global token CSS in `registry/styles/globals.css`, token generation and contract scripts, and the playground mirrors.

This audit is focused on whether component color, spacing, sizing, radius, typography, opacity, focus, z-index, shadow, and motion values are driven by Banhaten tokens or documented component aliases.

## Checks Run

- `npm run tokens:check` passed.
- `npm run registry:check` passed.
- `npm --prefix playground run test:components` passed with 97 component tests.

Current automated coverage:

- The token catalog compiler merges the owned `tokens/source/` fragments into
  `tokens/banhaten.tokens.json`; `scripts/generate-token-css.mjs` combines that
  compiled contract with `tokens/banhaten.utilities.css` and emits
  `registry/styles/globals.css` without reading either generated output as an
  authored input.
- `scripts/check-token-css-reproducibility.mjs` runs the generator in a clean temporary tree with no previous `globals.css` and verifies equivalent generated content after line-ending normalization.
- `scripts/check-token-contract.mjs` verifies those component aliases exist in the generated CSS.
- `scripts/check-component-token-usage.mjs` scans `registry/components` for raw component-source values.
- `scripts/check-registry-mirrors.mjs` verifies playground mirrors stay in sync with registry files.

## Current Status

The component library is mostly token-consistent now. The major items from the previous audit have been completed:

- Component aliases have explicit owners under `tokens/source/` and compile into
  one publication artifact; JavaScript no longer carries a second token source.
- Tailwind mappings, keyframes, global rules, accessibility rules, and typography utilities are authored in `tokens/banhaten.utilities.css`; generated CSS is output-only.
- Generated CSS is current.
- Component aliases are contract-checked.
- Registry component source passes the token-usage check.
- Registry and playground mirrors match.
- Core focus, z-index, duration, spacing, radius, typography, icon sizing, and common opacity patterns are now tokenized.

The remaining changes are smaller consistency and governance items.

## Required Changes

### P1: Replace Remaining Raw `opacity-0` Utilities

`--bh-opacity-0` already exists, and most components use tokenized opacity. Replace the remaining Tailwind raw zero-opacity utilities with token-backed forms:

- `registry/components/date-picker.tsx`: replace `disabled:opacity-0` with `disabled:opacity-[var(--bh-opacity-0)]`.
- `registry/components/radio-group.tsx`: replace the hidden input `opacity-0` with `opacity-[var(--bh-opacity-0)]`.
- `registry/components/textarea.tsx`: replace `after:opacity-0` with `after:opacity-[var(--bh-opacity-0)]`.
- Sync mirrors through `npm run registry:sync` or the existing mirror workflow.

This is not a visual bug, but it is a token-discipline cleanup.

### P1: Tighten The Token-Usage Check For Zero And Full Opacity

`scripts/check-component-token-usage.mjs` currently flags raw Tailwind opacity only for `50`, `55`, `60`, and `70`. Extend that rule so component source also flags raw `opacity-0` and `opacity-100`, unless an explicit exception is added.

Recommended pattern target:

- Flag: `opacity-0`, `opacity-100`, `disabled:opacity-0`, `after:opacity-0`, grouped/state-prefixed variants.
- Allow: `opacity-[var(--bh-opacity-0)]`, `opacity-[var(--bh-opacity-100)]`.

### P2: Create A Formal Exception Ledger For Non-Token Literals In Alias Source

Raw contract values in the authored token fragments are no longer leaking into
component source. Intentional external or Figma-specific values carry a type and
stay reviewable under their canonical owner so future cleanup does not
accidentally erase brand/media fidelity.

Document as approved exceptions or promote into a clearer token group:

- Social provider colors: Facebook, Google, LinkedIn, WhatsApp.
- Radio-card illustrative/payment colors and dimensions.
- Fractional icon/media geometry such as `28.333px`, `13.333px`, and `6.364px`.
- Effect/shadow color stops, since the supplied token zips do not include effect tokens.
- Expanded layout widths and breakpoints for showcase/product-sized components.
- `--bh-activity-feed-completed-brightness: 0.99`, or replace it with a semantic completed-state color if the visual can be expressed without a brightness filter.

### P2: Keep JS Numeric Offsets Paired With CSS Tokens

Radix APIs require numeric `sideOffset` values, so these cannot directly consume CSS variables:

- `registry/components/select.tsx` uses `SELECT_MENU_SIDE_OFFSET_PX = 4`, mirroring `--bh-select-menu-offset`.
- `registry/components/tooltip.tsx` uses pointer and pointerless numeric offsets, mirroring tooltip spacing aliases.

The comments are already present. The remaining change is to add these cases to the exception ledger or add a small assertion/test that keeps the JS numbers aligned with their matching aliases.

### P3: Clarify Expanded Component Contract

Expanded components are registered with `status: "expanded"` and have many layout aliases, especially Icon Explorer, Table, Timeline, Steps, Catalog Components, and File Upload. Decide whether these are production component contracts or documentation/showcase layouts.

If production:

- Keep the `--bh-*` layout aliases as public component tokens.
- Add docs for which layout aliases are safe to override.
- Add them to any token documentation tables.

If documentation/showcase only:

- Mark them as documentation-level layout tokens.
- Keep them under the static token check, but document that their large fixed widths are layout constraints rather than primitive spacing tokens.

## Component Matrix

### Core Components

Needs token cleanup:

- Date Picker: raw `disabled:opacity-0`.
- Radio Group: raw hidden-input `opacity-0`.
- Textarea: raw focus-ring pseudo-element `after:opacity-0`.

Token-clean under current checks:

- Accordion
- Alert
- Attribute
- Avatar
- Badge
- Button
- Button Group
- Card
- Checkbox
- Divider
- Input
- Menu
- Modal
- Pagination
- Progress
- Progress Slider
- Radio Card
- Select
- Select Content
- Slider
- Social Button
- Spinner
- Tag
- Toggle
- Toolbar
- Tooltip

### Expanded Components

No direct component-source token violations remain under the current static check. Their remaining work is contract clarity and exception documentation:

- Activity Feed
- Banner
- Breadcrumbs
- Catalog Components Showcase
- Command Bar
- Expanded Divider
- File Upload
- Icon Explorer
- Onboarding Step List Item
- Page Header
- Slideout
- Steps
- Table
- Tabs
- Timeline

Approved literal media-query breakpoints remain in CSS `@media` conditions because CSS custom properties are not reliable media-query operands. Geometry inside those media query blocks should continue using Banhaten tokens or component aliases.

## Suggested Implementation Order

1. Replace the three raw `opacity-0` utilities in registry components and sync mirrors.
2. Extend `scripts/check-component-token-usage.mjs` to catch raw `opacity-0` and `opacity-100`.
3. Add an exception ledger for alias-source literals and Radix numeric offsets.
4. Decide and document the expanded-component token contract.
5. Re-run `npm run tokens:check`, `npm run registry:check`, and `npm --prefix playground run test:components`.
