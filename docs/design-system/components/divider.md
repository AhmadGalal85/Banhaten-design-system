# Divider

Dividers, also called separators, separate related content without creating a new surface. Use `Divider` for a simple separator line and `ContentDivider` when a section break needs a centered label or inline action.

Figma reference: `Content divider`, node `227:11798`.

## Variants

The Figma component defines these variants:

| Type | Border style | Direction |
| --- | --- | --- |
| `Text` | `Solid` | LTR and RTL |
| `Text` | `Dotted` | LTR and RTL |
| `Button` | `Solid` | LTR and RTL |
| `Button` | `Dotted` | LTR and RTL |

The primitive divider line is horizontal and uses a 1px rule.

## API

Use semantic names in code even if the Figma variant labels are title-cased.

```ts
type DividerBorderStyle = "solid" | "dotted";
type DividerDirection = "horizontal";

type DividerProps = {
  direction?: DividerDirection;
  borderStyle?: DividerBorderStyle;
};

type ContentDividerProps = {
  borderStyle?: DividerBorderStyle;
  label?: string;
  actionLabel?: string;
  onAction?: () => void;
  disabled?: boolean;
  dir?: "ltr" | "rtl" | "auto";
};
```

`ContentDivider` renders text content when `label` is provided. It renders button content when `actionLabel` and `onAction` are provided. Do not render both label content and action content at the same time.

## Layout

- The root is a horizontal flex row with centered alignment.
- The gap between the rule and content uses `space.md-8` or the closest spacing token.
- Divider rules flex to fill remaining horizontal space.
- Text content uses `Body/body-md (base)/regular`.
- Button content uses the standard button text treatment, `Body/body-md (base)/medium`.
- Button height is 36px in the Figma source and should map to the nearest compact control size.
- RTL mode mirrors the content order and should set `dir="rtl"` or inherit document direction.

## Tokens

Dividers should consume existing semantic tokens:

```ts
export const dividerTokens = {
  ruleColor: "border.subtle",
  textColor: "content.default",
  actionBackground: "background.hover",
  actionRadius: "shape.control",
};
```

Do not hard-code the Figma fallback values in component code. The current Figma fallback for the rule is `rgba(55, 83, 122, 0.13)`, but the implementation should resolve through `border.subtle`.

## Accessibility

- Decorative divider lines should be hidden from assistive technology.
- A standalone semantic separator may render as `<hr />` or `role="separator"` when it conveys structure.
- A content divider with text should keep the label as real text.
- A content divider with an action should use a real button element and inherit the button component's focus, hover, pressed, and disabled states.
- Do not use the divider as the only indicator of a required grouping if the grouping needs a visible heading.

## Usage

```tsx
<Divider />
<Divider borderStyle="dotted" />

<ContentDivider label="Text" />
<ContentDivider label="Text" borderStyle="dotted" />

<ContentDivider actionLabel="Button" onAction={handleClick} />
<ContentDivider actionLabel="Button" onAction={handleClick} borderStyle="dotted" />

<ContentDivider label="نص" dir="rtl" />
<ContentDivider actionLabel="انقر هنا" onAction={handleClick} dir="rtl" />
```

## Preset Impact

- `default`: quiet 1px rule using `border.subtle`; compact gap and modest button radius.
- `rounded`: same rule weight with softer button background and larger control radius.
- `sharp`: same rule weight with square or near-square action treatment and tighter surrounding spacing.

## Implementation Notes

- Keep `Divider` and `ContentDivider` separate so plain separators do not pay for content-specific logic.
- Prefer `border-top` or a 1px block rule instead of a filled rectangle.
- Use `border-style: dashed` for the Figma dotted variant unless the platform has a distinct dotted token or renderer.
- Preserve the visual order in RTL layouts while keeping logical reading order correct.
