# Accordion

<!-- component-status:start -->
> **Stable** component, available since 0.1.1. See the [release policy](../release-policy.md) for what each lifecycle promises.
>
> **Figma:** [library page](https://www.figma.com/design/LVAWtr5A5oEcAvsBmk6vdt/Banhaten-Design-system-3.0?node-id=165-2786), main components [Accordion](https://www.figma.com/design/LVAWtr5A5oEcAvsBmk6vdt/Banhaten-Design-system-3.0?node-id=165-2863).
<!-- component-status:end -->

Accordion is the disclosure primitive for grouped details, settings, FAQs, and compact content sections. It is backed by Radix Accordion and supports single or multiple expansion, size variants, visual treatments, animation, and RTL-safe copy.

<!-- usage-guidance:start -->
## When to use

Generated from `recommendedFor` and `avoidWhen` in the component's registry contract.

### Use it for

- FAQ and help content where readers scan headings and open one or a few answers
- Long settings or detail pages split into named sections that can collapse
- A single show-more section, such as advanced options, as a one-item Accordion

### Avoid

- Content readers need to compare side by side; use Tabs or a Table
- Hiding required form fields or errors the user must see
<!-- usage-guidance:end -->

## API

```tsx
<Accordion type="single" collapsible>
  <AccordionItem value="billing">
    <AccordionTrigger>Opening hours</AccordionTrigger>
    <AccordionContent>Open daily, 9 AM to 5 PM.</AccordionContent>
  </AccordionItem>
</Accordion>
```

| Prop | Values | Default |
| --- | --- | --- |
| `variant` | `default`, `bordered`, `cards` (alias `boxed`), `soft` | `default` |
| `size` | `sm`, `default`, `lg` | `default` |
| `type` | Radix `single`, `multiple` | required |
| `collapsible` | `boolean` | Radix default |

| Size | Row (closed) | Padding | Gap | Icons | Title | Content |
| --- | --- | --- | --- | --- | --- | --- |
| `sm` | 48px | 12px | 8px | 20px | body-md semibold 15/24 | body-sm regular 14/20 |
| `default` | 68px | 20px | 12px | 24px | body-lg semibold 17/28 | body-md regular 15/24 |
| `lg` | 76px | 24px | 12px | 24px | body-lg semibold 17/28 | body-lg regular 17/28 |

The default size matches the Figma Accordion row. An open trigger drops its bottom padding to 6px (4px in `sm`, 8px in `lg`), so the content sits close under the title. The `soft` variant keeps a 12px inline inset at every size. Any `svg` placed in the trigger, such as a leading icon, takes the size's icon size.

## Token Contract

Accordion uses Banhaten spacing, border, radius, content, interactive, typography, and animation tokens. Avoid raw colors or pixel values in local variants.

The `cards` variant is the Figma Boxed style: each item has a `10px` radius, `bg/default`, a `border/subtle` stroke drawn inside, and `--elevation-accordion-item` (now `--elevation-component-default`). `boxed` is the same variant under its Figma name.

`AccordionTrigger` also takes the Figma Icon and Badge slots: `icon` puts a 24px `--bh-content-subtle` glyph before the title and indents the panel so the body lines up under the title, and `badge` sits 6px after the title. Put Figma's Action button inside `AccordionContent`.

## RTL

Accordion inherits direction from its parent. Triggers and content use logical spacing and `text-start`; text labels use `dir="auto"` where the component renders string copy.

<!-- accessibility-status:start -->
## Accessibility status

Generated from the test suite by `npm run a11y:status`. A check reads Tested only when a test case backs it.

| Check | Status | Evidence |
| --- | --- | --- |
| Automated scan | Covered by CI | axe-core scans the component's playground page on every run in `playground/e2e/component-quality.spec.ts`. |
| Keyboard | Not tested | No component test presses keys yet. |
| Roles, names and states | Tested, 1 test | `playground/src/test/overlays-nav-parts.test.tsx` (1) |
| Right to left | Covered by CI | `playground/e2e/component-quality.spec.ts` renders the page right to left at 324px and checks the direction and overflow. |
| Screen reader | Not tested | No manual pass with NVDA, JAWS or VoiceOver is recorded yet. |
<!-- accessibility-status:end -->

## Accessibility

Radix provides button semantics, `aria-expanded`, roving state, and keyboard behavior. Keep trigger content concise and do not put nested interactive controls inside `AccordionTrigger`.

## Install

```bash
npx banhaten add accordion
```

## Examples

Primary registry example: `examples/accordion-demo.tsx`.

Open the live component page or run `npx banhaten docs accordion` to inspect source files, install command, and examples.

## RTL Rules

- `inheritsDirection`: true
- `textAlignment`: Uses text-start and dir="auto" so Arabic and English copy align and punctuate naturally.
- `spacing`: Uses gap and logical inherited direction rather than physical left/right spacing.

<!-- recent-changes:start -->
## Recent changes

Generated from CHANGELOG.md by `npm run changes:build`. The [changelog](../../../CHANGELOG.md) has changes across the system.

### 0.15.1 (2026-12-22)

- **Fixed:** Accordion badges stay beside the chevron when the title wraps.

### 0.15.0 (2026-12-20)

- **Fixed:** `Accordion` `default` and `bordered` variants draw their 1px row dividers again. tailwind-merge read the item's border color class as a border width and dropped the width class, so the dividers were 0px.

### 0.12.0 (2026-11-17)

- **Added:** Accordion triggers take `icon` and `badge`, and `variant="boxed"` is an alias for `cards`.
- **Changed:** **Accordion**'s default size has 68px rows, 20px padding on every side, 24px icons and a 17/28 semibold title. `sm` is 48px and `lg` 76px.
- **Changed:** **Accordion**: the `cards` style uses a 10px radius, the default background and `component/default` elevation.
- **Migration:** Accordion rows grow from 52 to 68px, and the default variant gains 20px side padding.
<!-- recent-changes:end -->

<!-- registry-contract:start -->
## Registry Contract

This table is generated from `registry/index.json`; edit the component-owned source under `registry/catalog/components/`, not this table or the compiled index.
`supportedExports` is the exhaustive runtime import contract grouped by source module. `parts` is an ordered, non-exhaustive anatomy list.

| Field | Values |
| --- | --- |
| `lifecycle` | `stable` |
| `since` | `0.1.1` |
| `supportedExports` | `components/accordion.tsx: Accordion, AccordionContent, AccordionItem, AccordionTrigger, accordionVariants` |
| `parts` | `Accordion`, `AccordionItem`, `AccordionTrigger`, `AccordionContent` |
| `registryDependencies` | None |
| `features` | `boxed variant (Figma style name; same as cards)`, `AccordionTrigger icon: leading glyph, with the panel indented under the title`, `AccordionTrigger badge: badge or count after the title` |
| `sizes` | `sm`, `default`, `lg` |
| `tokens` | `--bh-bg-default`, `--bh-bg-neutral-subtle`, `--bh-bg-raised`, `--bh-border-focus`, `--bh-border-subtle`, `--bh-border-width-default`, `--bh-content-default`, `--bh-content-muted`, `--bh-content-subtle`, `--bh-duration-accordion`, `--bh-duration-default`, `--bh-easing-out`, `--bh-opacity-50`, `--bh-radius-md-6`, `--bh-radius-xl-10`, `--bh-radius-xs-2`, `--bh-space-4xl-20`, `--bh-space-5xl-24`, `--bh-space-md-8`, `--bh-space-sm-6`, `--bh-space-xl-12`, `--bh-space-xs-4`, `--bh-space-xxs-2`, `--bh-space-xxxs-1`, `--bh-text-body-lg-regular-font-size`, `--bh-text-body-lg-regular-line-height`, `--bh-text-body-lg-semibold-font-size`, `--bh-text-body-lg-semibold-font-weight`, `--bh-text-body-lg-semibold-letter-spacing`, `--bh-text-body-lg-semibold-line-height`, `--bh-text-body-md-regular-font-size`, `--bh-text-body-md-regular-font-weight`, `--bh-text-body-md-regular-letter-spacing`, `--bh-text-body-md-regular-line-height`, `--bh-text-body-md-semibold-font-size`, `--bh-text-body-md-semibold-line-height`, `--bh-text-body-sm-regular-font-size`, `--bh-text-body-sm-regular-line-height`, `--elevation-accordion-item`, `--elevation-component-focus-ring` |
| `variants` | `default`, `bordered`, `cards`, `boxed`, `soft` |
<!-- registry-contract:end -->
