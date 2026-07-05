# Slideout

`Slideout` renders a right- or left-aligned panel for focused secondary workflows. It supports desktop and mobile breakpoints, three desktop widths, optional header action, optional footer actions, and LTR/RTL direction.

Figma reference: `Slideout`, node `256:19065`.

## Examples

The local implementation includes these Figma slot-content examples:

| Example | Figma node |
| --- | --- |
| Filters | `256:18779` |
| User profile activity | `256:18872` |
| Payment detail | `256:18901` |
| Payment detail 02 | `256:18964` |

## API

```tsx
<Slideout size="small" breakpoint="desktop" dir="ltr">
  <SlideoutFiltersExample />
</Slideout>
```

| Prop | Values | Default |
| --- | --- | --- |
| `size` | `small`, `medium`, `large` | `small` |
| `breakpoint` | `desktop`, `mobile` | `desktop` |
| `dir` | `ltr`, `rtl` | `ltr` |
| `title` | `string` | none |
| `headerAction` | `boolean` | `true` |
| `footer` | `boolean` | `true` |
| `secondaryAction` | `boolean` | `true` |

## Layout

- Desktop outer sizes match the Figma matrix: small `356px`, medium `416px`, and large `516px`, each at `900px` height.
- Mobile uses `375px x 812px` and removes the desktop panel corner radius.
- Header and footer are fixed-height regions; the body owns vertical scrolling.
- Slot content is passed as children so product workflows can compose filters, activity, payment details, forms, or custom content without changing the panel API.

## Accessibility

- The panel uses `role="dialog"` with the current title as its accessible label.
- Close and action controls are real buttons.
- Slot examples keep text content as real text and mirror layout through `dir="rtl"` rather than separate component APIs.

## Install

```bash
npx banhaten add slideout
```

## Token Contract

Component styles must resolve through Banhaten semantic tokens, component aliases, or documented exception-ledger values.
Do not add raw colors, pixel values, opacity utilities, z-index values, durations, or shadow literals directly to component source.
Covered source files: `components/expanded/slideout.css`, `components/expanded/Slideout.tsx`.

## RTL Rules

This component has no special RTL contract beyond inherited document direction and logical spacing.
