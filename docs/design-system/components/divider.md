# Divider

<!-- component-status:start -->
> **Stable** component, available since 0.1.1. See the [release policy](../release-policy.md) for what each lifecycle promises.
>
> **Figma:** [library page](https://www.figma.com/design/LVAWtr5A5oEcAvsBmk6vdt/Banhaten-Design-system-3.0?node-id=165-3109), main components [Divider](https://www.figma.com/design/LVAWtr5A5oEcAvsBmk6vdt/Banhaten-Design-system-3.0?node-id=165-3111), [Content divider](https://www.figma.com/design/LVAWtr5A5oEcAvsBmk6vdt/Banhaten-Design-system-3.0?node-id=227-11798).
<!-- component-status:end -->

Dividers, also called separators, separate related content without creating a new surface. `Divider` is the canonical separator primitive for plain horizontal and vertical rules.

Figma reference: `Divider`, node `165:3111`.

<!-- usage-guidance:start -->
## When to use

Generated from `recommendedFor` and `avoidWhen` in the component's registry contract.

### Use it for

- Separating groups of related content within a card, menu, or panel
- A labeled break or inline action between two groups through ContentDivider

### Avoid

- Spacing that layout gap alone can express
- Separating every row of a list or table; use the row borders of Table or Item
<!-- usage-guidance:end -->

## Variants

The component defines these variants:

| Direction | Type |
| --- | --- |
| `horizontal` | `solid`, `dotted` |
| `vertical` | `solid`, `dotted` |

## API

Use semantic names in code even if the Figma variant labels are title-cased.

```ts
type DividerDirection = "horizontal" | "vertical";
type DividerType = "solid" | "dotted";

type DividerProps = {
  direction?: DividerDirection;
  type?: DividerType;
  decorative?: boolean;
};
```

## Layout

- Horizontal dividers render as a `1px` high rule with the Figma component length.
- Vertical dividers render as a `1px` wide rule with the same tokenized length.
- Dotted dividers use a 2px dash/gap rhythm from the number scale.
- Direction does not require a separate RTL prop; plain separators are direction-neutral.

## Tokens

Dividers should consume existing semantic tokens:

```ts
export const dividerTokens = {
  ruleColor: "border.subtle",
  strokeWidth: "space.xxxs-1",
  dash: "space.xxs-2",
  length: "space.15xl-224",
};
```

Do not hard-code the Figma fallback values in component code. The current Figma fallback for the rule is `rgba(55, 83, 122, 0.13)`, but the implementation should resolve through `border.subtle`.

<!-- accessibility-status:start -->
## Accessibility status

Generated from the test suite by `npm run a11y:status`. A check reads Tested only when a test case backs it.

| Check | Status | Evidence |
| --- | --- | --- |
| Automated scan | Covered by CI | axe-core scans the component's playground page on every run in `playground/e2e/component-quality.spec.ts`. |
| Keyboard | Not tested | No component test presses keys yet. |
| Roles, names and states | Tested, 1 test | `playground/src/test/overlays-nav-parts.test.tsx` (1) |
| Right to left | Covered by CI | `playground/e2e/component-quality.spec.ts` renders the page right to left at 324px and checks the direction and overflow. |
| Screen reader | Not tested | No manual pass with NVDA, JAWS or VoiceOver is recorded yet. |
<!-- accessibility-status:end -->

## Accessibility

- Decorative divider lines should be hidden from assistive technology.
- A standalone semantic separator may render as `<hr />` or `role="separator"` when it conveys structure.
- Do not use the divider as the only indicator of a required grouping if the grouping needs a visible heading.

## Usage

```tsx
<Divider />
<Divider type="dotted" />
<Divider direction="vertical" />
<Divider decorative />
```

## Preset Impact

- `default`: quiet 1px rule using `border.subtle`.
- `rounded`: same rule weight; surrounding compositions may use softer radius tokens.
- `sharp`: same rule weight; surrounding compositions may use square or near-square containers.

## Implementation Notes

- Prefer `border-top` or a 1px block rule instead of a filled rectangle.
- The dotted type is a 1px rule of 2px dots and 2px gaps drawn from `--bh-border-subtle`. `Divider`, `ContentDivider`, and the catalog content divider all use this same treatment.
- Use `ContentDivider` for a labeled section break (Figma Content divider): two decorative rules 8px from a label or a `Button` soft `sm`, with `type="solid" | "dotted"`. The core `Divider` stays a small separator.

## Install

```bash
npx banhaten add divider
```

## Examples

Primary registry example: `examples/divider-demo.tsx`.

Open the live component page or run `npx banhaten docs divider` to inspect source files, install command, and examples.

## Token Contract

Component styles must resolve through Banhaten semantic tokens, component aliases, or documented exception-ledger values.
Do not add raw colors, pixel values, opacity utilities, z-index values, durations, or shadow literals directly to component source.
Covered source files: `components/divider.tsx`.

## RTL Rules

- `inheritsDirection`: false
- `geometry`: Direction maps to component orientation, not document text direction.

<!-- recent-changes:start -->
## Recent changes

Generated from CHANGELOG.md by `npm run changes:build`. The [changelog](../../../CHANGELOG.md) has changes across the system.

### 0.12.0 (2026-11-17)

- **Added:** `ContentDivider`.
<!-- recent-changes:end -->

<!-- registry-contract:start -->
## Registry Contract

This table is generated from `registry/index.json`; edit the component-owned source under `registry/catalog/components/`, not this table or the compiled index.
`supportedExports` is the exhaustive runtime import contract grouped by source module. `parts` is an ordered, non-exhaustive anatomy list.

| Field | Values |
| --- | --- |
| `lifecycle` | `stable` |
| `since` | `0.1.1` |
| `supportedExports` | `components/divider.tsx: ContentDivider, Divider, dividerVariants` |
| `parts` | `Divider`, `ContentDivider` |
| `registryDependencies` | None |
| `directions` | `horizontal`, `vertical` |
| `features` | `ContentDivider: label or Button between two rules (Figma Content divider)`, `one dotted treatment (2px on, 2px off) for Divider, ContentDivider, and the catalog content divider` |
| `tokens` | `--bh-border-subtle`, `--bh-content-default`, `--bh-space-15xl-224`, `--bh-space-5xl-24`, `--bh-space-md-8`, `--bh-space-xxs-2`, `--bh-space-xxxs-1`, `--bh-text-body-md-regular-font-size`, `--bh-text-body-md-regular-font-weight`, `--bh-text-body-md-regular-letter-spacing`, `--bh-text-body-md-regular-line-height` |
| `types` | `solid`, `dotted` |
<!-- registry-contract:end -->
