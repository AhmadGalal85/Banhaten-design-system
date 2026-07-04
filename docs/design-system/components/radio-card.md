# Radio Card

Radio Card is a Figma-matched option card for richer single-choice selections. It supports icon, payment, avatar, company, support-label, icon-radio-left, icon-radio-right, and label-only layouts across default, active, disabled, LTR, and RTL states.

## API

```tsx
<RadioCard
  title="Business"
  description="For teams and advanced permissions."
  type="with-icon"
/>
```

| Prop | Values |
| --- | --- |
| `type` | `with-icon`, `icon-radio-right`, `payment`, `with-avatar`, `company-icon`, `icon-radio-left`, `radio-label` |
| `state` | `default`, `active`, `disabled` |
| `dir` | `ltr`, `rtl` |

## Token Contract

Radio Card consumes Banhaten card spacing, border, radius, shadow, typography, radio-control, hover, active, disabled, and semantic content tokens.

## RTL

Radio Card follows the explicit Figma RTL ordering for each card type. Text nodes render in RTL and right alignment where the variant requires physical RTL composition.

## Accessibility

Use Radio Card inside a semantic radio group or connect it to a native radio input in product code. Do not rely on the visual active state alone for form submission.
