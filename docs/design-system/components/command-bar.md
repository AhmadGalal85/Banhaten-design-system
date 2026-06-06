# Command Bar

Command Bar gives users a keyboard-friendly command palette with search, recent items, filtered results, and empty states.

The implementation follows the Figma component at `Design system 3.0 Copy / CommandBar` (`259:4097`). It supports `default`, `recent`, `results`, and `no-result`; `desktop` and `mobile`; LTR and RTL.

## API

```tsx
<CommandBar type="results" breakpoint="desktop" rtl={false} />
```

| Prop | Values | Default |
| --- | --- | --- |
| `type` | `default`, `recent`, `results`, `no-result` | `default` |
| `breakpoint` | `desktop`, `mobile` | `desktop` |
| `rtl` | `boolean` | `false` |

## Token Contract

The component consumes semantic CSS custom properties with Figma fallbacks:

- `--bg-raised`: `#ffffff`
- `--bg-neutral-soft`: `rgba(88, 123, 140, 0.13)`
- `--bg-neutral-subtle`: `rgba(88, 123, 140, 0.1)`
- `--border-default`: `rgba(22, 64, 112, 0.15)`
- `--border-input`: `rgba(22, 64, 112, 0.15)`
- `--border-subtle`: `rgba(55, 83, 122, 0.13)`
- `--content-default`: `#101b2e`
- `--content-muted`: `#7f8c9e`
- `--content-subtle`: `#4e596e`
- `--radius-md-6`: `6px`
- `--radius-lg-8`: `8px`
- `--radius-3xl-16`: `16px`
- `--radius-full`: `9999px`

## Pixel Rules

- Text is Inter `15px / 24px`; item descriptions are `12px / 16px`.
- Desktop command bars are `640px` wide with `16px` radius and `Shadow/xl`.
- Mobile command bars are `375px x 812px`, flush-edged, with an inset search field.
- Desktop search rows are `60px` high; mobile search fields are `48px`.
- Expanded desktop content uses a clipped results area and a `48px` footer for recent/results.
- Result filters use `36px` chips with `12px` horizontal padding.
- Items use `32px` leading visuals, `12px` gaps, and a `56px` minimum row height.
- RTL mirrors row order and uses Arabic labels from the Figma variants.
