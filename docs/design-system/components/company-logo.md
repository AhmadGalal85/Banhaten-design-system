# Company Logo

<!-- component-status:start -->
> **Beta** component, not released yet. See the [release policy](../release-policy.md) for what each lifecycle promises.
>
> **Figma:** [library page](https://www.figma.com/design/LVAWtr5A5oEcAvsBmk6vdt/Banhaten-Design-system-3.0?node-id=165-9550), main components [Company Icon Placeholder](https://www.figma.com/design/LVAWtr5A5oEcAvsBmk6vdt/Banhaten-Design-system-3.0?node-id=172-7535).
<!-- component-status:end -->

`CompanyLogo` draws one of ten fictional company marks, or a neutral building placeholder, for vendors, customers and workspaces in demos, templates and empty data. It matches the Company Icon Placeholder component on the Assets page of the Figma library.

The marks are artwork, so their colors stay the same in every theme. For a real company, use its own logo in an `img` or an [Avatar](./avatar.md).

<!-- usage-guidance:start -->
## When to use

Generated from `recommendedFor` and `avoidWhen` in the component's registry contract.

### Use it for

- A company mark before its name in tables, lists, menus, and workspace switchers in demos and templates
- The neutral placeholder for a real company that has no logo yet

### Avoid

- A real company's logo; use an img or Avatar with the actual artwork
- A person; use Avatar
- A card network or wallet; use Payment Icon
<!-- usage-guidance:end -->

## API

```tsx
import { CompanyLogo } from "@/components/ui/company-logo"

<CompanyLogo logo="logo01" size="lg" />
```

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `logo` | `"default" \| "logo01" \| "logo02" \| "logo03" \| "logo04" \| "logo05" \| "logo07" \| "logo08" \| "logo09" \| "logo10" \| "logo11"` | `"default"` | Which mark to draw. `default` is the neutral placeholder. |
| `size` | `"xs" \| "sm" \| "md" \| "lg" \| "xl"` | `"md"` | 16, 20, 24, 32 or 40px. |
| `aria-label` | `string` | – | Names the logo and gives it `role="img"`. |

There is no `logo06`, as in the Figma set.

## Install

Preview only. Installation will be available after the first npm release.

## Examples

Primary registry example: `examples/company-logo-demo.tsx`.

## Token Contract

Sizes use `--bh-space-3xl-16`, `--bh-space-4xl-20`, `--bh-space-5xl-24`, `--bh-space-6xl-32` and `--bh-space-7xl-40`. The mark colors are fixed artwork, not tokens.

Covered source files: `components/company-logo.tsx`.

## RTL Rules

- Marks never mirror. They sit at the start of the company name in either direction.

<!-- accessibility-status:start -->
## Accessibility status

Generated from the test suite by `npm run a11y:status`. A check reads Tested only when a test case backs it.

| Check | Status | Evidence |
| --- | --- | --- |
| Automated scan | Covered by CI | axe-core scans the component's playground page on every run in `playground/e2e/component-quality.spec.ts`. |
| Keyboard | Not tested | No component test presses keys yet. |
| Roles, names and states | Tested, 2 tests | `playground/src/test/company-logo.test.tsx` (2) |
| Right to left | Covered by CI | `playground/e2e/component-quality.spec.ts` renders the page right to left at 324px and checks the direction and overflow. |
| Screen reader | Not tested | No manual pass with NVDA, JAWS or VoiceOver is recorded yet. |
<!-- accessibility-status:end -->

## Accessibility

The logo is `aria-hidden` by default, because the company name sits beside it. When the logo stands alone, pass `aria-label` with the company name: it then renders as `role="img"`.

<!-- recent-changes:start -->
## Recent changes

Generated from CHANGELOG.md by `npm run changes:build`. The [changelog](../../../CHANGELOG.md) has changes across the system.

### Next release

- **Added:** `CompanyLogo` (beta): ten fictional company marks (`logo01` to `logo11`, no `logo06`) and a neutral building placeholder (`default`) in five sizes from 16 to 40px, for vendors, customers and workspaces in demos and templates. It is decorative unless it gets an `aria-label`. It matches the Company Icon Placeholder component on the Figma Assets page.
<!-- recent-changes:end -->

<!-- registry-contract:start -->
## Registry Contract

This table is generated from `registry/index.json`; edit the component-owned source under `registry/catalog/components/`, not this table or the compiled index.
`supportedExports` is the exhaustive runtime import contract grouped by source module. `parts` is an ordered, non-exhaustive anatomy list.

| Field | Values |
| --- | --- |
| `lifecycle` | `beta` |
| `since` | `unreleased` |
| `supportedExports` | `components/company-logo.tsx: CompanyLogo, companyLogoVariants` |
| `parts` | `CompanyLogo` |
| `registryDependencies` | None |
| `props.logo` | `"default" \| "logo01" \| "logo02" \| "logo03" \| "logo04" \| "logo05" \| "logo07" \| "logo08" \| "logo09" \| "logo10" \| "logo11"; default "default"; Which mark to draw. default is a neutral building on a gray circle, for a company with no logo.` |
| `props.size` | `"xs" \| "sm" \| "md" \| "lg" \| "xl"; default "md"; 16, 20, 24, 32, or 40px square.` |
| `props.aria-label` | `string; default null; Names the logo and gives it role="img". Without it the logo is aria-hidden, as a decoration beside the company name.` |
| `sizes` | `xs`, `sm`, `md`, `lg`, `xl` |
| `tokens` | `--bh-space-3xl-16`, `--bh-space-4xl-20`, `--bh-space-5xl-24`, `--bh-space-6xl-32`, `--bh-space-7xl-40` |
| `types` | `default`, `logo01`, `logo02`, `logo03`, `logo04`, `logo05`, `logo07`, `logo08`, `logo09`, `logo10`, `logo11` |
<!-- registry-contract:end -->
