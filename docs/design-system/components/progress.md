# Progress

Progress is a read-only progress meter for upload, setup, usage, and completion states. It supports top label, bottom label, helper-only, and inline indicator layouts, two track sizes, helper text, optional label text, an information icon, a spinner indicator, and inherited LTR/RTL direction.

The implementation follows the Figma progress components at `Design system 3.0 Copy / Progress` (`177:7992`) and `Progress Label` (`177:8141`).

## API

```tsx
<Progress
  aria-label="Upload progress"
  helperText="Preparing the final file"
  label="Upload"
  optional="(Optional)"
  showInfo
  showSpinner
  value={40}
/>
```

## Variants

| Prop | Values |
| --- | --- |
| `size` | `lg`, `sm` |
| `labelPosition` | `top`, `bottom`, `none`, `inline` |
| `value` | number clamped between `min` and `max` |
| `showIndicator` | `boolean` |
| `showInfo` | `boolean` |
| `showSpinner` | `boolean` |

## Tokens

Progress uses existing Banhaten tokens only:

| Part | Token |
| --- | --- |
| Fill | `--bh-interactive-indicator-default` |
| Track | `--bh-bg-neutral-soft` |
| Radius | `--bh-radius-full` |
| Label | `--bh-text-body-xs-medium-*`, `--bh-content-default` |
| Optional and indicator | `--bh-text-body-xs-regular-*`, `--bh-text-body-2xs-regular-*`, `--bh-content-subtle` |
| Track height | `--bh-space-md-8`, `--bh-space-xs-4` |

## RTL

Progress inherits `dir` from its parent. The fill is anchored to the logical start edge, so LTR fills from the left and RTL fills from the right. Text nodes use `dir="auto"` and tokenized body styles.
