# Design QA — Test Lab V2

## Comparison target

- Source visual truth — Scenario Navigator: `/Users/ahmadgalal/.codex/generated_images/01a028f0-10d7-7983-a748-b00210d2cbf6/exec-44bd41e1-c866-4e0d-9c66-633ce1edfa5a.png`
- Source visual truth — Focused Inspector: `/Users/ahmadgalal/.codex/generated_images/01a028f0-10d7-7983-a748-b00210d2cbf6/exec-b19b5986-c6d7-4910-99d4-b16ec21e6f1f.png`
- Source visual truth — State Comparison Board: `/Users/ahmadgalal/.codex/generated_images/01a028f0-10d7-7983-a748-b00210d2cbf6/exec-dcbecd54-1414-4b9c-b269-c15c55884b40.png`
- Browser-rendered implementations:
  - `/Users/ahmadgalal/Downloads/Work/Banhaten-design-system/output/design-qa/test-lab-v2/navigator.png`
  - `/Users/ahmadgalal/Downloads/Work/Banhaten-design-system/output/design-qa/test-lab-v2/inspector.png`
  - `/Users/ahmadgalal/Downloads/Work/Banhaten-design-system/output/design-qa/test-lab-v2/compare.png`
  - `/Users/ahmadgalal/Downloads/Work/Banhaten-design-system/output/design-qa/test-lab-v2/old.png`
- Full-view comparison evidence:
  - `/Users/ahmadgalal/Downloads/Work/Banhaten-design-system/output/design-qa/test-lab-v2/navigator-comparison.png`
  - `/Users/ahmadgalal/Downloads/Work/Banhaten-design-system/output/design-qa/test-lab-v2/inspector-comparison.png`
  - `/Users/ahmadgalal/Downloads/Work/Banhaten-design-system/output/design-qa/test-lab-v2/compare-comparison.png`
- Focused comparison evidence:
  - `/Users/ahmadgalal/Downloads/Work/Banhaten-design-system/output/design-qa/test-lab-v2/navigator-focused-comparison.png`
  - `/Users/ahmadgalal/Downloads/Work/Banhaten-design-system/output/design-qa/test-lab-v2/inspector-focused-comparison.png`
  - `/Users/ahmadgalal/Downloads/Work/Banhaten-design-system/output/design-qa/test-lab-v2/compare-focused-comparison.png`
- Route: `http://127.0.0.1:5175/#test-lab-v2`
- Browser viewport: 1645 × 1306 CSS pixels; document content measured 1630 × 1306 CSS pixels; browser device pixel ratio 2.
- Source pixels: each generated reference is 1487 × 1058.
- Implementation pixels: each final in-app browser capture is 1630 × 1294. The browser returned CSS-resolution evidence despite the host DPR of 2.
- Density normalization: full-view comparisons fit both source and implementation into a maximum 1200 × 900 frame without cropping. Focused comparisons use view-specific crops and normalize both halves to a maximum 1200 × 800 frame. The references and implementation have different viewport aspect ratios, so comparison is based on visible hierarchy, proportions, and component treatment rather than false pixel-perfect claims.
- State: Blue theme, light mode, default density/radius, English LTR, desktop preview. The Inspector is captured in the default interaction state; the comparison board is captured with the Payout Threshold error cell selected.

## Findings

- No actionable P0, P1, or P2 differences remain.
- Accepted P3 structural variance: the three concepts now share one compact Test Lab shell and view switcher. The standalone concept art used a larger title block in each view; the shared shell avoids repeating it and preserves more working space.
- Accepted P3 content variance: the Navigator uses 20 curated, working scenarios instead of the illustrative count of 312 in the generated concept. The categories, counts, copy, and live data are internally consistent.
- Accepted P3 visual variance: the Inspector scenario list uses semantic Lucide icons rather than mini screenshot thumbnails. This improves legibility at the implemented pane width while retaining the same list hierarchy.

## Required fidelity surfaces

- Fonts and typography: the implementation uses the existing Banhaten typography stack and tokens. Titles, labels, helper copy, table headers, small metadata, and state badges preserve the compact hierarchy visible in the references. No wrapping or truncation hides a primary action or persistent control in the final desktop captures.
- Spacing and layout rhythm: the Navigator retains the reference's toolbar/sidebar/gallery structure; the Inspector retains the three-pane list/canvas/inspector structure and state filmstrip; the comparison view now uses a continuous table grid instead of a second layer of rounded cards. The focused Inspector correction constrains form scenarios to 32rem at 100% zoom, matching the reference's portrait-like canvas proportion.
- Colors and visual tokens: every surface, border, state color, focus ring, shadow, disabled treatment, and brand accent resolves through existing Banhaten semantic tokens. Light/default/Blue is the captured baseline; dark, theme, density, and direction controls were exercised in the live UI.
- Image quality and asset fidelity: the concepts are interface-only and require no raster product imagery. The implementation uses Lucide for icons and Recharts for chart rendering. No custom inline SVG, emoji, CSS illustration, placeholder image, or hand-drawn asset replaces a source asset in the new views.
- Copy and content: labels and scenario content are coherent in the standalone lab. Payout Threshold was aligned to the source's preferred currency, $2,500 value, $50–$10,000 range, Notes label, and full-width primary action. Sweep, baseline, issue, and review copy reflects the actual interaction state.
- Icons: navigation, viewport, filter, status, scenario, accessibility, and review icons come from one existing icon family and use consistent optical sizes.
- Accessibility: all primary controls are real buttons, inputs, selects, toggles, or sliders with accessible names. The Inspector state thumbnails and comparison cells use a sibling overlay button rather than nesting interactive controls. Keyboard focus styling is visible, state selection uses `aria-pressed`, and issues-only uses an explicitly named switch.

## Interaction and runtime evidence

- Navigator search reduced the gallery to the File Upload scenario and exposed exactly one matching Inspect action.
- Run visual sweep completed and reported the visible scenario count as passed.
- Selecting a scenario moved directly into the Inspector.
- Inspector error-state selection set `aria-pressed="true"`; split comparison set `aria-pressed="true"`; viewport, zoom, theme, density, radius, direction, state, and locale controls are live.
- Comparison issues-only changed the switch to `data-state="checked"`; Run suite completed with a passed/flagged result; selecting a cell updates the review drawer; Open inspector returns to the chosen scenario.
- Old opened the preserved legacy `Theme Test` screen inside the new shell.
- Final in-app browser run at `2026-08-22T11:35:01.439Z` reported no console errors and no console warnings.
- `npm run build` passed: 12 test files, 220 tests, TypeScript, Vite production build, docs/background/ownership checks, and bundle budget.

## Comparison history

1. First implementation pass exposed a P1 semantic error in the Inspector state filmstrip: a thumbnail button contained Select and Button descendants. Browser evidence reported invalid nested `<button>` markup. The thumbnail was changed to a non-interactive article with a single accessible overlay button and a pointer-events-disabled preview. The targeted Vitest test and final browser log check show no console errors.
2. The first visual comparison found a P2 Inspector proportion mismatch: the selected form filled too much horizontal space while rendering at 82% zoom, unlike the narrow 100% form canvas in the source. Form-like scenarios are now capped at 32rem and the default/reset zoom is 100%. Post-fix evidence: `inspector-comparison.png` and `inspector-focused-comparison.png`.
3. The first comparison-board pass found a P2 density mismatch: each matrix cell had an outer rounded card plus an inner preview card, recreating a card-wall treatment absent from the source. Headers and rows now share a continuous bordered table grid; selection and issue state use inset emphasis rather than another card layer. Post-fix evidence: `compare-comparison.png` and `compare-focused-comparison.png`.
4. The focused Inspector pass found a P2 Payout Threshold composition drift: value range, field naming, textarea width, and primary-action width differed from the source. The scenario now uses $2,500, a $50–$10,000 range, Preferred currency, Notes, a full-width textarea, and a full-width Save threshold action. The final focused comparison confirms the corrected composition.
5. A P2 accessibility/polish issue in the Inspector category chips exposed a visible horizontal scrollbar. The scrolling behavior remains available while the scrollbar is visually suppressed. The final full-view Inspector capture shows the corrected treatment.

## Implementation checklist

- Added `#test-lab-v2` and labeled the retained `#theme-test` route as Test Lab Old.
- Implemented Navigator search, categories, live preview controls, scenario gallery, and sweep state.
- Implemented Inspector selection, viewport, zoom, split, visual states, theme controls, accessibility summary, and baseline actions.
- Implemented the comparison suite toolbar, state matrix, issues-only filtering, runnable results, selected-cell review, and review actions.
- Preserved the original lab without modifying its component implementation.
- Added route and cross-view integration coverage.
- Completed source-to-implementation full-view and focused comparisons after fixing all P0/P1/P2 findings.

## Follow-up polish

- P3: Miniature scenario screenshots could replace the Inspector list icons if denser visual recognition becomes more important than compact scanning.

final result: passed
