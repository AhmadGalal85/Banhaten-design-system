# Command Bar

Command Bar gives users a keyboard-friendly command palette with search, recent items, filtered results, and empty states.

The implementation follows the Figma component at `Design system 3.0 Copy / CommandBar` (`259:4097`). It supports `default`, `recent`, `results`, and `no-result`; `desktop` and `mobile`; LTR and RTL.

## API

```tsx
<CommandBar
  type="results"
  breakpoint="desktop"
  dir="rtl"
  messages={arabicCommandBarMessages}
/>
```

| Prop | Values | Default |
| --- | --- | --- |
| `type` | `default`, `recent`, `results`, `no-result` | `default` |
| `breakpoint` | `desktop`, `mobile` | `desktop` |
| `dir` | `ltr`, `rtl` | inherited |
| `messages` | partial localized message catalog | English defaults |

## Token Contract

The component consumes Banhaten semantic tokens and component aliases. Do not hard-code Figma fallback literals in component source; promote any Figma value into its owned `tokens/source/` fragment as a `--bh-*` token or alias first.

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
- RTL mirrors row order without changing language. Pass `messages` to select localized labels and accessible names.

## Install

```bash
npx banhaten add command-bar
```

## Examples

Primary registry example: `examples/expanded/command-bar-demo.tsx`.

Open the live component page or run `npx banhaten docs command-bar` to inspect source files, install command, and examples.

## RTL Rules

- `inheritsDirection`: true
- `messages`: Direction controls layout only. Pass messages to localize the command bar copy and accessible names.

## Accessibility

Keep native semantics, accessible names, keyboard reachability, focus-visible treatment, and status/error announcements intact when composing this component.

<!-- registry-contract:start -->
## Registry Contract

This table is generated from `registry/index.json`; edit the component-owned source under `registry/catalog/components/`, not this table or the compiled index.
`supportedExports` is the exhaustive runtime import contract grouped by source module. `parts` is an ordered, non-exhaustive anatomy list.

| Field | Values |
| --- | --- |
| `supportedExports` | `components/expanded/CommandBar.tsx: CommandBar, arabicCommandBarMessages` |
| `parts` | `CommandBar` |
| `registryDependencies` | `button` |
| `tokens` | `--bh-bg-accent-amber-default`, `--bh-bg-accent-amber-soft`, `--bh-bg-always-dark`, `--bh-bg-brand-strong`, `--bh-bg-inverse`, `--bh-bg-neutral-soft`, `--bh-bg-neutral-subtle`, `--bh-bg-raised`, `--bh-border-default`, `--bh-border-focus`, `--bh-border-input`, `--bh-border-subtle`, `--bh-content-default`, `--bh-content-muted`, `--bh-content-subtle`, `--bh-control-default`, `--bh-focus-ring-width`, `--bh-font-family`, `--bh-icon-stroke-180`, `--bh-icon-stroke-190`, `--bh-icon-stroke-200`, `--bh-icon-stroke-220`, `--bh-interactive-ghost-hover`, `--bh-interactive-input-default`, `--bh-interactive-soft-default`, `--bh-radius-3xl-16`, `--bh-radius-full`, `--bh-radius-lg-8`, `--bh-radius-md-6`, `--bh-space-10xl-80`, `--bh-space-13xl-160`, `--bh-space-14xl-192`, `--bh-space-18xl-320`, `--bh-space-19xl-384`, `--bh-space-3xl-16`, `--bh-space-4xl-20`, `--bh-space-5xl-24`, `--bh-space-6xl-32`, `--bh-space-7xl-40`, `--bh-space-8xl-48`, `--bh-space-md-8`, `--bh-space-sm-6`, `--bh-space-xl-12`, `--bh-space-xs-4`, `--bh-space-xxs-2`, `--bh-space-xxxs-1`, `--bh-text-body-2xs-regular-font-size`, `--bh-text-body-2xs-regular-font-weight`, `--bh-text-body-2xs-regular-line-height`, `--bh-text-body-lg-medium-font-size`, `--bh-text-body-lg-medium-font-weight`, `--bh-text-body-lg-medium-line-height`, `--bh-text-body-md-medium-font-size`, `--bh-text-body-md-medium-font-weight`, `--bh-text-body-md-medium-line-height`, `--bh-text-body-md-regular-font-size`, `--bh-text-body-md-regular-font-weight`, `--bh-text-body-md-regular-letter-spacing`, `--bh-text-body-md-regular-line-height`, `--bh-text-body-sm-medium-font-size`, `--bh-text-body-sm-medium-font-weight`, `--shadow-component-default` |
<!-- registry-contract:end -->
