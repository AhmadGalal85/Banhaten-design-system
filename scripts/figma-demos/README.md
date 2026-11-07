# Figma component demos

Builds the playground demos (`playground/src/app/demos/entries/*`) in the Banhaten Design system 3.0 Figma file
(`LVAWtr5A5oEcAvsBmk6vdt`), page "Component demos (from code)", out of real library instances.

## Running

1. Open the file in a signed-in Chrome tab and wait for `window.figma`. Select the right Claude in Chrome browser
   first (`list_connected_browsers`, then `select_browser`), and sign in as ahmed@ahmedgalal.com.
2. In the tab: `await figma.loadAllPagesAsync(); window.__p = figma.root.children;` then open the page
   "Component demos (from code)" with `figma.setCurrentPageAsync`.
3. Run, in this order: `helpers.js`, `await __D.init()`, `sheet.js`, `login.js` (or `field.js`), `batch2.js`, `batch3.js`.
   `batch3.js` overrides some helpers (`D.setText`, `D.inst`, `D.sheet`), so run it last.
4. Build a demo with `await __D.demos.<name>()`:
   - `login` (login.js)
   - `pricing`, `empty`, `filters`, `activity`, `command`, `menu`, `onboarding`, `chat`, `revenue` (batch2.js)
   - `tabs`, `header`, `sidebar`, `alerts`, `table`, `modal`, `toast`, `progress`, `booking`, `cards`, `verify`, `prefs` (batch3.js)
   - `field.js` defines `D.buildField(dir, mode)` instead.

Helpers live only in the tab's window and vanish on reload.

## What a demo is

Four frames (LTR/RTL x Light/Dark) inside a Section, placed below everything already on the page. Light/dark comes from
the `Color mode` variable collection set as an explicit mode on the frame, so every instance and bound fill re-resolves.
Padding, gap, radius, fills and strokes are bound to variables; text uses the local text styles. All 23 playground demos
are built.

## Gotchas

- Text layers bound to a component property ignore `characters`; write through the owning instance's property
  (`D.put`). Library RTL variants often use differently named layers and do not mirror item order, so builders reverse
  the order of tabs, breadcrumbs, table columns and rows for RTL.
- `createInstance()` puts the instance on the current page. Never create one just to warm a cache (this once left
  stray `check-line` nodes on the page); build the icon map from components instead (`D.warm`).
- Nested Radio and Toogle inside "Radio Label" / "Toggle label" ignore `isActive` / `Active`. The builders use the
  standalone Radio (197:46439) and Toogle (175:23379) in a list row, which do take those variants.
- Badge RTL variants need every text layer set (`D.setAll`); the `label` prop only reaches the LTR variant.
- `batch2.js` and `batch3.js` were assembled after the demos were built and fold in the by-hand fixes, so they have not
  been re-run end to end.

## Known differences from the playground

- Primary buttons are blue (the library's default Blue theme); the playground renders the neutral theme dark.
- Input Error state shows its value in placeholder gray.
- The Revenue chart is the library's two-series area chart, not the demo's revenue series.
- The password field shows dots instead of the Show/Hide control.
- There is no library Toast, Input OTP, Article card or Modal-with-field; those four are composed from tokens plus
  library buttons, inputs and icons.
