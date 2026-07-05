# Icons

Icons is an expanded-tier explorer for reviewing open-source icon packs, semantic mappings, shortlist comparisons, and Iconify catalog options.

## API

```tsx
<IconExplorer />
```

| Feature | Notes |
| --- | --- |
| Icon pack review | compares candidate open-source packs |
| Semantic mapping | maps product concepts to icon candidates |
| Shortlist comparison | supports side-by-side review |
| Iconify inspection | loads Iconify catalog data at runtime |

## Runtime

The explorer may load `https://code.iconify.design/iconify-icon/3.0.0/iconify-icon.min.js` and query `https://api.iconify.design`.

## Token Contract

The explorer uses expanded-tier CSS plus Banhaten surface, typography, border, spacing, focus, and content tokens. Product components should still use their local icon contracts instead of depending on this explorer.

## RTL

Explorer layout should inherit page direction for navigation, labels, and comparison rows. Icon glyphs themselves should only mirror when they are directional.

## Accessibility

Icon candidates must be reviewed for accessible usage. Decorative icons should be hidden with `aria-hidden`; actionable icon-only controls need clear accessible names.

## Install

```bash
npx banhaten add icons
```

## Examples

Primary registry example: `examples/expanded/icons-demo.tsx`.

Open the live component page or run `npx banhaten docs icons` to inspect source files, install command, and examples.

## RTL Rules

This component has no special RTL contract beyond inherited document direction and logical spacing.
