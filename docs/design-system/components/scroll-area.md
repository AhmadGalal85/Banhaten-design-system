# Scroll Area

<!-- component-status:start -->
> **Stable** component, available since 0.1.3. See the [release policy](../release-policy.md) for what each lifecycle promises.
<!-- component-status:end -->

Scroll Area wraps Radix ScrollArea with tokenized viewport, scrollbar, thumb, and corner styling.

<!-- usage-guidance:start -->
## When to use

Generated from `recommendedFor` and `avoidWhen` in the component's registry contract.

### Use it for

- Bounded panels, lists, and menus that scroll inside a fixed height with themed scrollbars
- Side panels and code blocks that should not grow the page

### Avoid

- The main page scroll; let the document scroll
- Very long lists of thousands of rows; virtualize them inside the area
- Hiding content that should simply wrap or paginate
<!-- usage-guidance:end -->

## API

```tsx
<ScrollArea className="h-48">
  <div>A month of team updates</div>
</ScrollArea>

<ScrollArea className="h-48" orientation="both">
  <div className="h-max w-max">Banha station timetable</div>
</ScrollArea>
```

| Part | Purpose |
| --- | --- |
| `ScrollArea` | root and viewport; `orientation` accepts `vertical`, `horizontal`, or `both` |
| `ScrollBar` | vertical or horizontal scrollbar |

## Token Contract

Scroll Area uses Banhaten radius, border, and neutral thumb tokens.

## RTL

Scroll Area inherits direction from its parent. Use logical padding inside the viewport content.

<!-- accessibility-status:start -->
## Accessibility status

Generated from the test suite by `npm run a11y:status`. A check reads Tested only when a test case backs it.

| Check | Status | Evidence |
| --- | --- | --- |
| Automated scan | Passes in CI | axe-core scans the component's playground page on every run in `playground/e2e/component-quality.spec.ts`. |
| Keyboard | Not tested | No component test presses keys yet. |
| Roles, names and states | Tested, 1 test | `playground/src/test/component-smoke.test.tsx` (1) |
| Right to left | Passes in CI | `playground/e2e/component-quality.spec.ts` renders the page right to left at 324px and checks the direction and overflow. |
| Screen reader | Not tested | No manual pass with NVDA, JAWS or VoiceOver is recorded yet. |
<!-- accessibility-status:end -->

## Accessibility

Use Scroll Area for visual scrollbars around already accessible content, not for hiding essential controls.

## Install

```bash
npx banhaten add scroll-area
```

## Examples

Primary registry example: `examples/scroll-area-demo.tsx`.

Open the live component page or run `npx banhaten docs scroll-area` to inspect source files, install command, and examples.

## RTL Rules

- `inheritsDirection`: true
- `spacing`: Viewport content should use logical padding so scrollable regions mirror with document direction.

<!-- recent-changes:start -->
## Recent changes

Generated from CHANGELOG.md by `npm run changes:build`. The [changelog](../../../CHANGELOG.md) has changes across the system.

### Next release

- **Fixed:** Scroll Area's viewport and underline Tabs paint `--bh-surface-bg`, attached locally so the fill scrolls with the content. The new `bh-scroll-surface` utility does this for any transparent scroller. Set `--bh-surface-bg` to the solid color behind the scroller, usually on the page or card. Unset, it is transparent and nothing changes. In an underline Tabs row that overflows, the baseline now runs to the end of the scrolled content instead of stopping 6px short of the visible edge.
<!-- recent-changes:end -->

<!-- registry-contract:start -->
## Registry Contract

This table is generated from `registry/index.json`; edit the component-owned source under `registry/catalog/components/`, not this table or the compiled index.
`supportedExports` is the exhaustive runtime import contract grouped by source module. `parts` is an ordered, non-exhaustive anatomy list.

| Field | Values |
| --- | --- |
| `lifecycle` | `stable` |
| `since` | `0.1.3` |
| `supportedExports` | `components/scroll-area.tsx: ScrollArea, ScrollBar` |
| `parts` | `ScrollArea`, `ScrollBar` |
| `registryDependencies` | None |
| `features` | `vertical scrollbar`, `horizontal scrollbar`, `two-axis scrollbar composition`, `viewport clipping`, `keyboard-focusable viewport`, `viewportProps escape hatch` |
| `tokens` | `--bh-border-default`, `--bh-radius-full`, `--bh-space-lg-10`, `--bh-space-xxs-2`, `--elevation-component-focus-stroke` |
<!-- registry-contract:end -->
