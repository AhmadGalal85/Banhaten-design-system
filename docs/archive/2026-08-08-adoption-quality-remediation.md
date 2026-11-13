# Adoption Quality Remediation

This checklist turns the Field Index audit into an implementation program. The
work is ordered so application recipes depend on stable component contracts,
and enforcement depends on documented recipes.

## 1. Shared control density

- [x] Add the semantic densities `compact` (32px), `default` (36px), and
  `comfortable` (40px) to Input, Select, Date Picker, Button, Button Group,
  Segmented Control, and Toolbar controls.
- [x] Keep existing component-specific `size` props as compatibility aliases.
- [x] Add a cross-component conformance example and automated height checks.
- [x] Document the semantic density matrix and precedence rules.

Acceptance: controls using the same `density` render at the same physical
height, regardless of their legacy size names.

## 2. Truthful machine-readable defaults

- [x] Add explicit capability defaults to the registry schema.
- [x] Stop inferring defaults from the first capability value.
- [x] Record explicit defaults for the control family.
- [x] Validate that every recorded default belongs to its capability list.

Acceptance: generated API documentation agrees with runtime defaults.

## 3. Input icon and shortcut contracts

- [x] Replace ambiguous icon booleans with explicit `showAtSign` and `showInfo`
  props while retaining deprecated aliases.
- [x] Add a reusable keyboard-shortcut composition to Kbd.
- [x] Make Input and Toolbar Search use the shared shortcut composition.
- [x] Document search fields and date fields without implicit icons.

Acceptance: a generic leading-icon request can no longer accidentally produce
an at-sign in new code, and shortcuts use consistent keycaps.

## 4. Segmented selection and application recipes

- [x] Add a content-width Segmented Control with an optional non-interactive
  label segment.
- [x] Add a canonical Collection Filter Bar recipe.
- [x] Add a canonical Results Toolbar recipe with cards-per-row selection.
- [x] Cover responsive, LTR, and RTL compositions.

Acceptance: the controls visible in the Field Index screenshot can be composed
without raw heights, padding, radii, or bespoke segmented buttons.

## 5. Agent and consumer adoption contract

- [x] Install `.banhaten/USAGE.md` during `banhaten init`.
- [x] Add machine-readable recommendation and avoidance guidance to relevant
  registry entries.
- [x] Add a read-only `banhaten doctor` command for version, drift, raw control
  geometry, ambiguous icon props, and native-control diagnostics.
- [x] Test text and JSON doctor output.

Acceptance: an agent receives actionable rules before composing a page, and a
consumer can detect the most common forms of design-system drift.

## 6. Documentation reliability

- [x] Replace fixed multi-column component grids with container-safe layouts.
- [x] Make documentation section anchors compatible with the hash router.
- [x] Stabilize calendar tests by controlling the displayed month.
- [x] Add navigation and overflow regression tests.

Acceptance: documentation examples do not overlap and section links preserve
the active component page.

## 7. Visual and governance gates

- [x] Add visual baselines for the control family and the two golden recipes.
- [x] Add critical control-text contrast checks rather than relying only on the
  frozen global contrast debt.
- [x] Generate a recurring-gap promotion report from background scenarios.
- [x] Document the promotion rule for gaps that recur in three or more
  backgrounds.

Acceptance: component-family drift fails CI, critical controls have explicit
contrast protection, and recurring application gaps become owned system work.

## Validation

- [x] Registry, token, documentation, CLI, component, and browser checks pass.
- [x] The repository remains free of generated-artifact drift.
