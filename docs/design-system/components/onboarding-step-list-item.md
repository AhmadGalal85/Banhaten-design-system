# Onboarding Step List Item

`OnboardingStepListItem` renders one vertical progress-list row for onboarding, setup, or guided task flows. It should be composed into a list by the parent flow, which controls line visibility for first and last items.

Figma reference: `OnboardingStepListItem`, node `587:27227`.

## Variants

The Figma component defines these variants:

| State | Direction |
| --- | --- |
| `Finished` | LTR and RTL |
| `Active` | LTR and RTL |
| `inactive` | LTR and RTL |

Code uses lowercase semantic state values: `finished`, `active`, and `inactive`.

## API

```tsx
<OnboardingStepListItem
  state="finished"
  label="Label"
  rtl={false}
  showLeadingLine
  showTrailingLine
/>
```

| Prop | Values | Default |
| --- | --- | --- |
| `state` | `finished`, `active`, `inactive` | `finished` |
| `label` | `string` | `Label` |
| `rtl` | `boolean` | `false` |
| `rtlLabel` | `string` | Arabic fallback label |
| `showLeadingLine` | `boolean` | `true` |
| `showTrailingLine` | `boolean` | `true` |

## Token Contract

The component consumes semantic CSS custom properties with Figma fallbacks:

- `--bg-raised`: `#ffffff`
- `--border-brand-strong`: `#245ded`
- `--border-default`: `rgba(22, 64, 112, 0.15)`
- `--content-brand-default`: `#245ded`
- `--content-default`: `#101b2e`
- `--content-subtle`: `#4e596e`
- `--content-success-default`: `#039536`
- `--control-default`: `8px`
- `--space-lg-10`: `10px`
- `--space-xl-12`: `12px`

## Pixel Rules

- The row is `280px` wide and `40px` tall.
- Padding is `8px 12px` with a `10px` gap between the line wrap and label.
- Text uses Inter Medium `15px / 24px` with zero letter spacing.
- The line wrap is `24px` square.
- Finished uses a `20px` success check-circle icon with `2px` default connector lines.
- Active uses a `2px x 20px` brand line, a default border, white raised fill, `8px` radius, and component shadow.
- Inactive uses a `2px x 40px` default connector line and subtle content color.
- RTL mirrors visual order through `dir="rtl"` and right-aligns the label.

## Accessibility

- Connector lines and the finished icon are decorative in this primitive and are hidden from assistive technology.
- Parent onboarding lists should expose the overall progress semantics, current step, and completion status.
- Keep labels as real text and avoid using this row as the only status announcement.
