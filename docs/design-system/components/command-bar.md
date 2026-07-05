# Command Bar

Command Bar gives users a keyboard-friendly command palette with search, recent items, filtered results, and empty states.

The implementation follows the Figma component at `Design system 3.0 Copy / CommandBar` (`259:4097`). It supports `default`, `recent`, `results`, and `no-result`; `desktop` and `mobile`; LTR and RTL.

## API

```tsx
<CommandBar type="results" breakpoint="desktop" dir="ltr" />
```

| Prop | Values | Default |
| --- | --- | --- |
| `type` | `default`, `recent`, `results`, `no-result` | `default` |
| `breakpoint` | `desktop`, `mobile` | `desktop` |
| `dir` | `ltr`, `rtl` | `ltr` |

## Token Contract

The component consumes Banhaten semantic tokens and component aliases. Do not hard-code Figma fallback literals in component source; promote any Figma value into `registry/styles/globals.css` as a `--bh-*` token or alias first.

- Backgrounds: `--bh-bg-raised`, `--bh-bg-neutral-soft`, `--bh-bg-neutral-subtle`
- Borders: `--bh-border-default`, `--bh-border-input`, `--bh-border-subtle`
- Content: `--bh-content-default`, `--bh-content-muted`, `--bh-content-subtle`
- Shape: `--bh-radius-md-6`, `--bh-radius-lg-8`, `--bh-radius-3xl-16`, `--bh-radius-full`

## Pixel Rules

- Text is Inter `15px / 24px`; item descriptions are `12px / 16px`.
- Desktop command bars are `640px` wide with `16px` radius and `Shadow/xl`.
- Mobile command bars are `375px x 812px`, flush-edged, with an inset search field.
- Desktop search rows are `60px` high; mobile search fields are `48px`.
- Expanded desktop content uses a clipped results area and a `48px` footer for recent/results.
- Result filters use `36px` chips with `12px` horizontal padding.
- Items use `32px` leading visuals, `12px` gaps, and a `56px` minimum row height.
- RTL mirrors row order and uses Arabic labels from the Figma variants.

## Install

```bash
npx banhaten add command-bar
```

## Examples

Primary registry example: `examples/expanded/command-bar-demo.tsx`.

Open the live component page or run `npx banhaten docs command-bar` to inspect source files, install command, and examples.

## RTL Rules

This component has no special RTL contract beyond inherited document direction and logical spacing.

## Accessibility

Keep native semantics, accessible names, keyboard reachability, focus-visible treatment, and status/error announcements intact when composing this component.
