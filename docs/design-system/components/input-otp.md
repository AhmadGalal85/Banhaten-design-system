# Input OTP

Input OTP captures one-time passcodes and short verification codes. It reuses the Banhaten Input surface and typography while adding grouped slots, paste distribution, hidden form value, masking, custom length, and RTL-aware keyboard navigation.

## API

```tsx
<InputOTP
  label="Verification code"
  length={6}
  name="code"
  onValueChange={setCode}
/>
```

| Prop | Values |
| --- | --- |
| `value`, `defaultValue` | controlled or uncontrolled string |
| `length` | slot count |
| `groupPattern` | array of slot group sizes |
| `masked` | `boolean` |
| `variant` | `default`, `soft` |
| `size` | `md`, `lg` |
| `state` | `default`, `filled`, `error`, `disabled` |

## Token Contract

Input OTP uses Input field tokens for surfaces, typography, focus, border, error, helper text, labels, slot gaps, and disabled states.

## RTL

Slot groups inherit direction. Arrow navigation mirrors in RTL so visual previous and next follow the rendered direction.

## Accessibility

Provide a clear label and helper text describing how many digits are expected. The hidden form value lets the component participate in standard form submission.
