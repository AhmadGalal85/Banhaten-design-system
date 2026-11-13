# Design QA Records

## Test Lab V2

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

---

## Sidebar collapsed-header expand control — 2026-08-23

### Comparison target

- Functional source: Browser Comment 1 on `http://127.0.0.1:5180/#sidebar`, where the canonical sidebar could collapse but exposed no control to expand again.
- Final live preview: `http://127.0.0.1:5173/#sidebar`.
- Visual source truth: `/private/var/folders/bx/spycq20n1dv7h7tkv2nc5g900000gn/T/codex-clipboard-98145cbc-2284-4a90-a6ee-195709e0b650.png` (2440 × 2760 pixels).
- Browser-rendered implementation:
  - Light full view: `/Users/ahmadgalal/Downloads/Work/Banhaten-design-system/output/playwright/sidebar-expand-control-light.png` (1630 × 1294 pixels).
  - Dark full view: `/Users/ahmadgalal/Downloads/Work/Banhaten-design-system/output/playwright/sidebar-expand-control-dark.png` (1630 × 1294 pixels).
  - Dark focused header crop: `/Users/ahmadgalal/Downloads/Work/Banhaten-design-system/output/playwright/sidebar-expand-control-dark-focus.png`.
- Full-view comparison input: `/Users/ahmadgalal/Downloads/Work/Banhaten-design-system/output/playwright/sidebar-expand-control-comparison.png` (source on the left, implementation on the right).
- Browser viewport: 1645 × 1306 CSS pixels at device pixel ratio 2. The in-app Browser normalizes its screenshot output to 1630 × 1294 pixels.
- Rendered measurements: collapsed sidebar 48 × 600 CSS pixels; collapsed header 47 × 90; workspace trigger 40 × 40; expand trigger 28 × 28.
- State: Gray theme, English LTR, collapsed canonical sidebar; verified in light and dark modes.

### Findings

- No actionable P0, P1, or P2 differences remain.
- The source account-hover crop does not specify an expand affordance. The visible panel icon is an intentional functional extension requested in Browser Comment 1 and uses the sidebar's existing `SidebarTrigger` rather than a new visual language.
- Accepted P3 layout variance: the collapsed header is 90 pixels tall so both workspace switching and sidebar expansion remain available; navigation content shifts down without clipping or changing the 48-pixel rail width.

### Required fidelity surfaces

- Fonts and typography: no typography changed; existing Inter text scales, weights, wrapping, and truncation remain intact.
- Spacing and layout rhythm: the collapsed identity and 28-pixel trigger are vertically stacked with the existing semantic spacing token, centered within the unchanged 48-pixel rail.
- Colors and visual tokens: the expand button reuses the existing ghost background, content, focus-border, and focus-elevation tokens in both light and dark modes.
- Image quality and asset fidelity: the existing workspace and avatar assets remain unchanged. The expand affordance uses the existing Lucide panel icon; no custom SVG, CSS drawing, emoji, or placeholder asset was added.
- Copy and content: the native accessible label changes from `Collapse sidebar` to `Expand sidebar` with provider state; no visible product copy changed.
- Accessibility: the restored control is a native button, remains visible while collapsed, exposes `aria-pressed`, and is keyboard focusable. `collapseAction={false}` remains available only for compositions that provide another persistent control.

### Interaction and runtime evidence

- Before the fix, the collapsed canonical sidebar exposed workspace, navigation, and account buttons but no `Expand sidebar` button.
- After the fix, collapsing the canonical sidebar produced a visible `Expand sidebar` control in sidebar index 0; clicking it restored the sidebar from 48 to 280 CSS pixels and relabeled the control `Collapse sidebar`.
- The same collapsed-header action is rendered by both brand and workspace header compositions, while retaining the workspace trigger.
- The final in-app Browser run reported zero console errors and zero console warnings.
- The targeted sidebar suite passed 7 tests. `npm --prefix playground run build` passed 14 test files and 230 tests, TypeScript, Vite production compilation, ownership/background/docs gates, and the bundle budget.
- Registry generation, component docs checks, component token checks, and `git diff --check` passed.

### Comparison history

1. The annotated state exposed a P1 interaction failure: the expanded header rendered `SidebarTrigger`, but the collapsed header removed it, leaving no visible return path. Brand and workspace headers now keep the trigger beneath their identity control while collapsed. Post-fix browser evidence confirms a visible 28 × 28 expand button and successful 48-to-280-pixel restoration.

### Implementation checklist

- Restored a visible expand control for collapsed brand and workspace headers.
- Preserved workspace switching, header identity, rail width, RTL mirroring, and `collapseAction={false}` behavior.
- Added regression coverage that collapses and re-expands the rail.
- Updated component documentation and registry feature metadata.
- Verified the interaction visually and functionally in the live local preview.

final result: passed

---

## Templates Gallery (superseded card-wall version)

### Comparison target

- Existing Banhaten pattern-page visual truth: `/Users/ahmadgalal/Downloads/Work/Banhaten-design-system/output/templates/source-pattern-page.png`
- Existing Banhaten overview visual truth: `/Users/ahmadgalal/Downloads/Work/Banhaten-design-system/output/templates/source-overview.png`
- Browser-rendered gallery: `/Users/ahmadgalal/Downloads/Work/Banhaten-design-system/output/templates/templates-gallery-viewport.png`
- Expanded widget preview: `/Users/ahmadgalal/Downloads/Work/Banhaten-design-system/output/templates/template-preview-modal.png`
- Mobile top state: `/Users/ahmadgalal/Downloads/Work/Banhaten-design-system/output/templates/templates-mobile-top.png`
- Dark RTL state: `/Users/ahmadgalal/Downloads/Work/Banhaten-design-system/output/templates/templates-dark-rtl-gallery.png`
- Same-viewport comparison input: `/Users/ahmadgalal/Downloads/Work/Banhaten-design-system/output/templates/design-qa-comparison.png`
- Route: `http://127.0.0.1:5180/#templates`
- Desktop viewport: 1280 × 720 CSS pixels. Mobile viewport: 390 × 844 CSS pixels.
- Captured baseline: Gray theme, light mode, default radius, English LTR. Alternate QA state: Gray theme, dark mode, English RTL.

### Findings

- No actionable P0, P1, or P2 visual differences remain.
- Accepted P3 structural variance: Templates intentionally removes the page-level table of contents to gain the width needed for a two-column visual catalog. The documentation sidebar, top bar, tokenized typography, neutral surfaces, border rhythm, and control treatment still match the existing Banhaten pages.
- Accepted P3 content variance: the source page documents one component; the gallery communicates a broader composition tier with filters, counts, previews, and progressive loading.

### Required fidelity surfaces

- Typography and hierarchy: the comparison retains Banhaten's large page title, restrained supporting copy, small semantic metadata, and tokenized heading/body scales.
- Layout rhythm: sidebar and global header remain unchanged. The page uses the same content inset and thin separator rhythm, with a wide two-column catalog and one-column mobile collapse.
- Colors and tokens: every new color, border, radius, spacing value, shadow, and chart series resolves through Banhaten semantic or component tokens. No external design-system CSS was imported.
- Components and assets: previews use Banhaten components, Lucide icons, Recharts through `ChartContainer`, and one existing Banhaten abstract artwork. There are no handcrafted SVGs, emoji assets, placeholder illustrations, gradients, or copied external imagery.
- Direction and color modes: the gallery mirrors in RTL, English text keeps correct bidi ordering, and the dark mode preserves surface hierarchy and control contrast.
- Responsive behavior: the 390-pixel check has no horizontal document overflow; hero, filters, cards, and preview content collapse without hiding persistent actions.

### Interaction and runtime evidence

- Searching for `crypto` returned exactly the Crypto portfolio template.
- Selecting Widgets returned exactly six widget cards: Metric comparison, Conversion funnel, Task progress, Exchange rate, Server status, and Recent transactions.
- Show 12 more increased the mounted catalog from 12 to 24 and updated the remaining count to 36.
- Expanded preview opens and closes in the Banhaten Modal, switches between Preview and Starter code, and copies code with a visible Copied confirmation.
- Mobile document width remained 390 CSS pixels at a 390-pixel viewport.
- A clean final in-app browser tab reported zero console errors and zero console warnings.
- `npm --prefix playground run build` passed 13 test files, 225 tests, TypeScript, Vite production compilation, docs/background/ownership gates, and the bundle budget.

### Comparison history

1. The first expanded widget preview left an empty band above its stage because the widget body retained centered grid alignment. Widget canvas alignment now stretches the tokenized stage to the full preview area.
2. The first RTL capture allowed inherited direction to reorder English punctuation and the `10 product categories` label. Gallery copy now uses `dir="auto"`, and template text blocks use plaintext bidi isolation while the layout itself remains mirrored.
3. The first starter-code generator described the preview through an unresolved helper and a non-existent barrel import. It now produces self-contained, valid Banhaten imports and a tokenized page or widget scaffold.

final result: superseded after user review found the compressed multi-preview layout unreadable

---

## Templates Directory and Dedicated Pages

### Problem corrected

The original template gallery compressed multiple application screens into a two-column preview wall. At documentation width, the internal page hierarchy became too small to read and several compositions appeared visually crowded. The gallery passed technical checks but failed its primary browsing job.

### Revised information architecture

- `#templates` is now a text-first, single-column directory grouped by product category. It mounts no template canvases.
- Search, category, and type controls narrow the directory without introducing preview cards.
- Every catalog entry has a dedicated route in the form `#templates-{template-id}`.
- A dedicated route mounts exactly one full-width template canvas, followed by its components, included sections, and research references.
- Previous, next, all-templates, Preview, Code, and Copy starter controls keep the full 60-template catalog navigable without returning to a thumbnail wall.

### Verification evidence

- Catalog coverage asserts 60 unique route-safe templates and round-trips every dedicated hash route.
- UI coverage asserts that the directory exposes 60 template links while mounting zero `.bh-template-canvas` elements.
- UI coverage asserts that a detail route mounts exactly one `.bh-template-canvas` and exposes working next and all-template links.
- TypeScript, Vitest, Vite production compilation, documentation/background/ownership gates, and the bundle budget pass.

final result: implementation verified; final visual review remains in the open local preview

---

## Sidebar account footer interaction — 2026-08-23

### Comparison target

- Source visual truth: `/var/folders/bx/spycq20n1dv7h7tkv2nc5g900000gn/T/codex-clipboard-98145cbc-2284-4a90-a6ee-195709e0b650.png`.
- Focused source crop: `/Users/ahmadgalal/Downloads/Work/Banhaten-design-system/output/playwright/sidebar-account-reference-crop.png`.
- Browser-rendered implementation:
  - Hover full view: `/Users/ahmadgalal/Downloads/Work/Banhaten-design-system/output/playwright/sidebar-account-hover-dark.jpg`.
  - Hover focused view: `/Users/ahmadgalal/Downloads/Work/Banhaten-design-system/output/playwright/sidebar-account-hover-dark-focus.jpg`.
  - Open-menu full view: `/Users/ahmadgalal/Downloads/Work/Banhaten-design-system/output/playwright/sidebar-account-menu-dark.jpg`.
  - Open-menu focused view: `/Users/ahmadgalal/Downloads/Work/Banhaten-design-system/output/playwright/sidebar-account-menu-dark-focus.jpg`.
- Full component comparison evidence and focused-region comparison input: `/Users/ahmadgalal/Downloads/Work/Banhaten-design-system/output/playwright/sidebar-account-hover-comparison.png` (reference on the left, implementation on the right).
- Route: `http://127.0.0.1:5180/#sidebar`.
- Browser viewport: 1280 × 720 CSS pixels at device pixel ratio 2.
- Source pixels: 2440 × 2760; source component crop: 1100 × 360.
- Implementation pixels: final hover capture 1265 × 712; final open-menu capture 1280 × 720; hover focused capture 650 × 140; menu focused capture 770 × 275.
- CSS measurements: collapsed avatar trigger 36 × 36; hover identity card 232 × 56.
- Density normalization: the source crop and implementation card detail were each normalized to a 216-pixel content height before being placed in the 1320 × 252 combined comparison. The browser evidence is CSS-resolution despite a host DPR of 2.
- State: Gray theme, dark mode, default radius, English LTR, collapsed account trigger hovered or keyboard-focused; open account-menu state captured separately.

### Findings

- No actionable P0, P1, or P2 differences remain.
- Accepted P3 content variance: the source uses Marcus Goldsmith and a different portrait; the implementation intentionally uses the existing Banhaten Olivia Rhye demo identity and real sidebar avatar asset.
- Accepted P3 scale variance: the source is a cinematic close crop, while the implementation uses the sidebar's tokenized 36-pixel rail trigger and 232 × 56 identity card so it remains consistent with the rest of the component system.
- The source shows only the hover identity card. The requested selectable dropdown is therefore evaluated as a functional extension using Banhaten's existing Menu component rather than as a source-fidelity claim.

### Required fidelity surfaces

- Fonts and typography: the identity card uses Banhaten's existing small-medium name and extra-small supporting-text scales. Name and email remain single-line and truncate safely.
- Spacing and layout rhythm: the avatar, 8-pixel card gap, 56-pixel card height, 232-pixel width, internal 8/12-pixel spacing, 10-pixel radius, border, and shadow all resolve through semantic or sidebar-owned tokens.
- Colors and visual tokens: dark-mode surfaces, muted supporting copy, subtle border, overlay elevation, focus shadow, and icon color map to existing Banhaten tokens and match the reference's dark neutral hierarchy.
- Image quality and asset fidelity: the implementation uses the existing real Banhaten avatar asset and Lucide icons. No emoji, CSS illustration, custom SVG, placeholder drawing, or generated substitute was introduced.
- Copy and content: the hover card exposes a realistic name and email; the menu exposes View profile, Account settings, Appearance, and Sign out.
- Accessibility: hover and `:focus-visible` reveal the same identity card; the duplicate preview copy is `aria-hidden`; the trigger has an accessible name and focus shadow; Radix menu semantics provide four keyboard-addressable menu items; action selection reports through a polite live region.

### Interaction and runtime evidence

- Pointer hover revealed the card with computed `visibility: visible` and `opacity: 1`.
- Keyboard focus landed on the collapsed `SidebarFooterUser`, exposed the same preview, and preserved the 36 × 36 trigger.
- Clicking the collapsed or expanded account trigger opened four menu items. Selecting Appearance closed the menu and produced `Appearance selected` in the live region.
- The final in-app Browser run reported zero console errors and zero console warnings.
- `npm --prefix playground run build` passed 14 test files, 230 tests, TypeScript, Vite production compilation, ownership/background/docs gates, and the bundle budget.
- The persistent preview returned HTTP 200 and its listener working directory resolved to `/Users/ahmadgalal/Downloads/Work/Banhaten-design-system/playground`.

### Comparison history

1. The first hover capture exposed a P2 preview-layout problem: centering the expanded and collapsed sidebars pushed the identity card beyond the documentation preview's right edge. The account-state example now start-aligns its pair, leaving room for the 232-pixel card. Post-fix evidence: `sidebar-account-hover-dark.jpg` and `sidebar-account-hover-comparison.png`.
2. The accessibility pass found that the collapsed button relied on a border-only focus treatment that was visually weak against the dark rail. `SidebarFooterUser` now also applies the shared button focus shadow. Post-fix browser evidence confirmed the collapsed trigger as the active element while the identity preview remained visible.

### Implementation checklist

- Added a tokenized hover/focus identity preview to the collapsed `SidebarFooterUser`.
- Added `showIdentityPreview` for consumers that need to opt out.
- Composed the canonical sidebar footer with the existing portalled Menu primitives and selectable account actions.
- Added live selection feedback, public docs, catalog metadata, component tests, and source-to-rendered QA evidence.
- Verified expanded, collapsed, hover, keyboard focus, open menu, selection, light/dark rendering, and the production build.

### Follow-up polish

- P3: Swap the demo name, email, or avatar when product-specific account data is available; the interaction and layout require no structural changes.

final result: passed

---

## Sidebar collapse and expansion motion — 2026-08-23

### Research scope and source map

- Product and audience: Banhaten Sidebar for product teams consuming the React design system.
- Time horizon: current public guidance reviewed on 2026-08-23.
- Scope: width timing, easing, label/icon choreography, nested-layout stability, overflow behavior, and reduced motion.
- Attio evidence: [Sidebar redesign](https://attio.com/changelog/2022/sidebar-redesign) and [Navigating your workspace](https://attio.com/help/reference/productivity-collaborating/navigating-your-workspace) support the dense primary-navigation model, but publish no reusable product-motion timing.
- Timing and easing evidence: [Atlassian Motion](https://atlassian.design/foundations/motion) recommends short interaction/transition timing, purposeful motion, and reduced-motion support. [Carbon Motion](https://carbondesignsystem.com/elements/motion/overview/) recommends a productive, non-bouncy easing for elements that remain visible through a resize. [Fluent 2 Motion](https://fluent2.microsoft.design/motion) recommends natural duration based on size/distance and constraining motion to the focused element.
- Navigation behavior evidence: [Fluent 2 Nav](https://fluent2.microsoft.design/components/web/react/core/nav/usage) keeps a predictable persistent expand/collapse control with explicit accessible labels.
- AT&T public search result: no authoritative product-sidebar animation specification was found. Public AT&T motion material is brand/marketing-oriented, so no product UI timing or easing was inferred from it.

### Opportunity map

- High impact, high confidence: keep the icon track stable while one shell boundary moves.
- High impact, high confidence: preserve menu-button DOM identity so tooltip activation does not remount rows during collapse.
- High impact, high confidence: fade labels and secondary actions while nested rows contract through layout.
- Medium impact, high confidence: keep rail overflow clipped until the width transition finishes, then allow the account preview to escape the rail.
- Medium impact, high confidence: use one component-owned duration/easing contract and the global reduced-motion fallback.

### Findings

- The original shell transitioned for 200 milliseconds while labels, nested rows, header actions, and footer identity were conditionally removed on the first React frame.
- Default menu rows also changed from a direct button to a tooltip-wrapped button only after collapse, remounting the row and preventing CSS interpolation.
- `margin-inline: auto` centered compact rows inside the still-wide shell before its width had contracted, producing a visible icon jump.
- The collapsed state switched the shell to visible overflow immediately, allowing outgoing content to escape during the transition.
- No actionable P0, P1, or P2 motion, layout, or accessibility issues remain after the revision.

### Implemented choreography

- The 280-to-48-pixel shell, header height, section padding, menu-row geometry, and footer geometry share `--bh-sidebar-motion-duration` and `--bh-sidebar-motion-easing`.
- Labels and secondary actions use `--bh-sidebar-motion-duration-content`; expansion introduces `--bh-sidebar-motion-delay-content` so the shell creates space before copy returns.
- Tooltip roots remain stable across both sidebar states; only collapsed tooltip content is added.
- Menu icons stay on an animatable logical-start track and finish exactly centered in the 48-pixel rail.
- Group labels, Level 2 menus, and tree groups use grid/height contraction instead of first-frame unmounting. Collapsed content is `aria-hidden` and inert.
- Header identity, search, and expand/collapse controls stay mounted and reposition through tokenized geometry.
- Shell overflow remains hidden during the width transition and becomes visible only after the rail settles, preserving the collapsed account preview.
- Component-level `motion-reduce` variants and the global reduced-motion rule remove the choreography when requested.

### Browser and runtime evidence

- Route: `http://127.0.0.1:5173/#sidebar`.
- Clean in-app Browser frame sampling confirmed continuous intermediate widths and the productive cubic-bezier easing rather than a first-frame shell jump.
- Final collapsed state: 48-pixel shell, visible overflow after transition completion, `Expand sidebar` label, zero-pixel icon-center offset, label opacity 0, and 0-pixel nested-menu height.
- Final expanded state: 280-pixel shell, hidden overflow, `Collapse sidebar` label, label opacity 1, and restored 96-pixel nested-menu height.
- Clicking the collapsed expand control restored the 280-pixel state and all visible labels. The final browser run reported zero console errors and zero warnings.
- `npm run playground:test` passed 14 test files and 230 tests.
- `npm run playground:build` passed tests, TypeScript, Vite production compilation, documentation/background/ownership gates, and the bundle budget.
- Token, component-token metadata, component docs, registry generation, and isolated packed-registry checks passed. The packed check used a temporary npm cache because the user's default npm cache contains root-owned entries.

### Follow-up polish

- P3: If future product research produces measured real-user preference data, the three sidebar motion tokens can be tuned without changing component structure.

final result: passed

## Reference-inspired business widgets — September 6, 2026

Source: `/var/folders/bx/spycq20n1dv7h7tkv2nc5g900000gn/T/codex-clipboard-ac106b91-e946-44d5-bacc-e5ef6a172d46.png` (1440 × 1440 cropped dashboard).
Implementation: `http://127.0.0.1:5176/#templates-widgets`, first four widgets. Desktop and mobile browser captures are recorded in the task.

The requested target is a Banhaten adaptation, not a pixel-identical clone. The source is dark and cropped; the implementation follows the selected playground theme, the existing responsive grid, neutral surfaces, and Banhaten tokens. These intentional differences supersede source colors and dimensions.

- Typography: existing Banhaten heading/body tokens; message previews truncate with full text available in the conversation view.
- Layout: retains action center/messages above revenue/summary; cropped headings and missing action details are completed. Cards retain natural heights. All four cards fit the mobile viewport without horizontal overflow.
- Colors: neutral surfaces and badges; existing foreground and chart tokens. No authored hardcoded visual values or blended colors; token contract check passed.
- Assets: existing library avatars and Lucide icons replace reference portraits and channel artwork as a design-system adaptation.
- Content: distinct messages, invoice/job metadata, chart axes and legend, and reconciled revenue/ticket/job statistics. Actions and summary answers use local sample data.
- Behavior: reminder completion, message read/unread, summary answers, series totals, and assignment selection/completion verified. No browser console errors.

No actionable P0/P1/P2 findings remain in the requested adaptation. The test matcher for the unread badge was corrected to use its accessible label; this did not change visible styling.

final result: passed

## Today’s jobs widget — September 6, 2026

Source: `/var/folders/bx/spycq20n1dv7h7tkv2nc5g900000gn/T/codex-clipboard-bb5e528a-0c19-4e7c-b16f-c7af55da66aa.png`.
Implementation: first widget at `http://127.0.0.1:5176/#templates-widgets`.

Banhaten adaptation retains the heading, View all action, three counted status filters, vehicle/service/time rows, status borders, and assigned-person avatars. System typography, spacing, colors, neutral surfaces, and library assets intentionally replace the source styling. Three in-progress records and one scheduled record correct the source's inconsistent count and duplicate car. Details and status transitions complete the interaction.

The first mobile inspection found a horizontally scrolling segmented control. Its existing system items now use equal grid columns with stacked labels/counts, sized and spaced exclusively with tokens. The subsequent mobile capture shows all three filters in full (261 CSS pixels available and 261 pixels scroll width). Vehicle titles and metadata wrap; job details remain accessible. Desktop layout inspected. Token contract, catalog, interaction tests, and TypeScript pass. No remaining P0/P1/P2 findings.

final result: passed

## Widget anatomy video — September 6, 2026

Source: `/Users/ahmadgalal/Downloads/zSoI0USg-HjyRZIU.mp4` (960 × 592, 33.43 seconds). Inspected a contact sheet across the clip plus full-resolution frames: music at 0s, focus/flight at 5–6s, weather anatomy at 8s, inbox anatomy at 15s, quick note/mood board at 17s, note editing at 24s, and upcoming event at 26s.

Lessons applied: each widget has one dominant content element; spacing groups related information before borders are added; small secondary typography supports the focal point; controls belong beside the content they change. The source's pixel grid, padding overlays, and type anatomy are explanatory views, not additional gallery widgets.

Added six designs at the top of Widgets: personal music, coastal weather, flight itinerary, quick note, mood board, and up next. Existing focus and inbox widgets remain available. There are now 23 widgets and 77 templates. This is an intentional Banhaten adaptation: existing type/space/radius/border tokens, neutral surfaces, existing accent foreground tokens, system controls, and library images replace the source's custom colors, serif type, and assets. No new visual tokens or colored card backgrounds were added.

Desktop and 390-wide mobile previews inspected in the local browser. The first mobile check found the note field's intrinsic grid width overflowing; setting its grid track to minmax(0, 1fr) fixed it. All six cards then measured 309 client width and 309 scroll width. Weather conversion, flight disclosure, and note saving verified in-browser. Music loaded a 12-second silent local fixture, played successfully, sought to 10 seconds, and paused; no console errors. The fixture is outside the project, and the preview was reset after testing.

Checks passed: TypeScript; catalog; gallery/detail route rendering; token contract; six focused interaction tests covering temperature conversion, flight disclosure, note state, image preview, event reminder, and audio seeking/object-URL cleanup. Sample weather, flight, and event data are labeled; note/reminder state is local to the preview. No remaining actionable findings in this adaptation.

final result: passed
