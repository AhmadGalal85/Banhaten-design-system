# Aspect Ratio

<!-- component-status:start -->
> **Stable** component, available since 0.1.3. See the [release policy](../release-policy.md) for what each lifecycle promises.
<!-- component-status:end -->

Aspect Ratio wraps Radix AspectRatio for fixed-format media, screenshots, and preview surfaces.

<!-- usage-guidance:start -->
## When to use

Generated from `recommendedFor` and `avoidWhen` in the component's registry contract.

### Use it for

- Images, video, maps, and screenshots that must keep a fixed shape while the layout resizes
- Media slots inside Card, Carousel, and preview grids

### Avoid

- Text content whose height should follow its length
- Charts that size themselves; use Chart with its responsive container
<!-- usage-guidance:end -->

## API

```tsx
<AspectRatio ratio={16 / 9}>
  <img src="/preview.png" alt="Banha University art show painting" />
</AspectRatio>
```

| Prop | Values |
| --- | --- |
| `ratio` | any positive number |

## Token Contract

Aspect Ratio uses Banhaten neutral background and radius tokens by default.

## RTL

Aspect Ratio is direction-neutral.

<!-- accessibility-status:start -->
## Accessibility status

Generated from the test suite by `npm run a11y:status`. A check reads Tested only when a test case backs it.

| Check | Status | Evidence |
| --- | --- | --- |
| Automated scan | Passes in CI | axe-core scans the component's playground page on every run in `playground/e2e/component-quality.spec.ts`. |
| Keyboard | Not tested | No component test presses keys yet. |
| Roles, names and states | Not tested | No component test checks roles, accessible names or ARIA states yet. |
| Right to left | Passes in CI | `playground/e2e/component-quality.spec.ts` renders the page right to left at 324px and checks the direction and overflow. |
| Screen reader | Not tested | No manual pass with NVDA, JAWS or VoiceOver is recorded yet. |
<!-- accessibility-status:end -->

## Accessibility

Provide accessible names for media rendered inside the ratio box.

## Install

```bash
npx banhaten add aspect-ratio
```

## Examples

Primary registry example: `examples/aspect-ratio-demo.tsx`.

Open the live component page or run `npx banhaten docs aspect-ratio` to inspect source files, install command, and examples.

## RTL Rules

- `inheritsDirection`: false
- `geometry`: Aspect Ratio controls media geometry and does not alter text direction.

<!-- recent-changes:start -->
## Recent changes

Generated from CHANGELOG.md by `npm run changes:build`. No changelog entry is about this component yet; see the [changelog](../../../CHANGELOG.md) for changes across the system.
<!-- recent-changes:end -->

<!-- registry-contract:start -->
## Registry Contract

This table is generated from `registry/index.json`; edit the component-owned source under `registry/catalog/components/`, not this table or the compiled index.
`supportedExports` is the exhaustive runtime import contract grouped by source module. `parts` is an ordered, non-exhaustive anatomy list.

| Field | Values |
| --- | --- |
| `lifecycle` | `stable` |
| `since` | `0.1.3` |
| `supportedExports` | `components/aspect-ratio.tsx: AspectRatio` |
| `parts` | `AspectRatio` |
| `registryDependencies` | None |
| `features` | `fixed media ratios`, `preview surfaces`, `responsive sizing` |
| `tokens` | `--bh-bg-neutral-subtle`, `--bh-radius-xl-10` |
<!-- registry-contract:end -->
