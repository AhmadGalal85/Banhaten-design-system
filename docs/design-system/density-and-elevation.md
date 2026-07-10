# Density and Elevation

## Density

Banhaten does not expose a global density switch at launch. Component `size` variants are the supported density contract because a global scale can silently break touch targets, typography, and composed layouts. Use the documented `xs`, `sm`, `md`, `lg`, or component-specific size values; do not shrink components with local raw spacing.

If a future product needs compact mode, it must be introduced as a named token mode with minimum target-size and typography guardrails, then tested across every component and both directions.

## Elevation

Elevation uses two layers:

- General steps: `--shadow-xs` through `--shadow-xl`.
- Semantic component aliases: `--shadow-component-*`, focus/danger rings, menus, controls, and component-specific aliases.

Components consume the semantic alias that describes purpose rather than selecting a visual step directly. The Shadows documentation groups aliases under their canonical effect and distinguishes surface elevation, control strokes, focus rings, overlay elevation, and intentional `none` values.
