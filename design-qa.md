# Design QA — Activity Heatmap

## Comparison target

- Source visual truth: `/var/folders/bx/spycq20n1dv7h7tkv2nc5g900000gn/T/codex-clipboard-6c08c5ea-74f7-4e46-9397-a7a8f6c2fa83.png`
- Browser-rendered implementation: `/Users/ahmadgalal/Downloads/Work/Banhaten-design-system/output/browser/customer-activity-dashboard-square-cells-final-crop.png`
- Narrow-layout evidence: `/Users/ahmadgalal/Downloads/Work/Banhaten-design-system/output/browser/activity-heatmap-square-cells-narrow.jpg`
- RTL evidence: `/Users/ahmadgalal/Downloads/Work/Banhaten-design-system/output/browser/customer-activity-dashboard-square-cells-rtl.jpg`
- Full-view comparison: `/Users/ahmadgalal/Downloads/Work/Banhaten-design-system/output/browser/customer-activity-dashboard-square-cells-final-comparison.png`
- Focused heatmap comparison: `/Users/ahmadgalal/Downloads/Work/Banhaten-design-system/output/browser/customer-activity-heatmap-square-final-comparison.png`
- Browser viewport: 1600 × 1100 CSS pixels for the dashboard capture; 600 × 800 CSS pixels for the narrow component check.
- Source pixels: 2358 × 1774 at 2× the intended 1179 × 887 CSS frame.
- Implementation pixels: 1179 × 887 at device pixel ratio 1 after cropping the browser-rendered dashboard canvas.
- Density normalization: the source was downsampled exactly to 1179 × 887. The source and implementation comparison frames therefore share the same pixel dimensions and crop.
- State: light/default Banhaten theme, English LTR, weekly activity selected. RTL, monthly, and narrow-width states were checked separately.

## Findings

- No actionable P0, P1, or P2 differences remain.
- The activity cells now preserve a strict square invariant. Standard cells resolve to exactly 16 × 16 CSS pixels from `--bh-space-3xl-16`; the enlarged intensity anatomy cells resolve to 48 × 48 and remain square.
- Accepted P3 content variance: the fixture is deterministic rather than a cell-for-cell transcription of the screenshot. It preserves the five-level visual balance without coupling the reusable component to screenshot-specific data.

## Required fidelity surfaces

- Fonts and typography: the surrounding dashboard retains the Banhaten font family, weight, size, line-height, and hierarchy tokens. The heatmap adds no visible text or font override.
- Spacing and layout rhythm: the dashboard now matches the reference's seven rows and 38 week columns. Each cell is 16 × 16, with tokenized 4px gaps and 4px radii. The final dashboard heatmap reports `759px` client and scroll widths, so the last square is neither squeezed nor clipped.
- Colors and visual tokens: all five levels resolve through existing neutral and purple semantic tokens. No new token or raw component visual value was introduced.
- Image quality and asset fidelity: the heatmap contains no raster or illustrative assets. Existing dashboard avatars and icons remain unchanged, with no CSS or SVG substitutes.
- Copy and content: `ActivityHeatmap` stays domain-neutral. “Activity,” totals, and period controls remain caller-owned; `ariaLabel` supplies the accessible summary.
- Icons: the component introduces no icons. Existing dashboard icons retain their established library and token treatment.
- Accessibility: the grid exposes one image-style summary instead of hundreds of focus stops. Per-cell labels remain available as native pointer titles, period controls are real buttons with `aria-current`, and RTL uses logical placement.

## Interaction and runtime evidence

- Weekly → Monthly changed `aria-current`, the accessible label, and the rendered dataset while all 266 dashboard cells remained 16 × 16.
- RTL inherited `direction: rtl`, kept every cell 16 × 16, placed week one at the logical start edge, and retained `clientWidth === scrollWidth`.
- At a 600px viewport, every standard cell remains 16 × 16. The component scrolls internally (`519px` client width, `776px` scroll width) while the document remains width-stable.
- The production build and component, background, registry, token, documentation, TypeScript, and bundle checks provide the final runtime gate. No browser error UI or failed interaction surfaced during the final LTR, RTL, and period-switching checks.

## Comparison history

1. The first token-only pass used fixed 16px cells with 39 dashboard weeks, producing a small horizontal overflow at the reference width.
2. The attempted overflow fix allowed columns to flex between 12px and the available width. That removed the scrollbar but produced rectangles such as 15.4 × 16 and was a P2 visual-consistency error.
3. The correction locks both logical dimensions to `--bh-space-3xl-16` and declares a 1:1 aspect ratio. The dashboard fixture now uses the reference's 38-week span, and its logical end padding uses the existing 10px spacing token so all columns fit without squeezing or clipping.
4. The post-fix focused comparison shows square cells in both the source and implementation. Desktop, narrow, RTL, and interactive period checks all preserve the square invariant.

## Implementation checklist

- Fixed component grid tracks and cells to one shared size token.
- Removed the 12px minimum-width token and flexible `1fr` column behavior.
- Matched the dashboard fixture to 38 weeks.
- Verified standard and enlarged examples remain square.
- Verified LTR, RTL, narrow overflow, period switching, registry packaging, token compliance, and production build.

## Follow-up polish

- None required for the square-cell correction.

final result: passed
