# Collapsible

<!-- component-status:start -->
> **Deprecated** component, available since 0.1.3. See the [release policy](../release-policy.md) for what each lifecycle promises.
<!-- component-status:end -->

Collapsible wraps Radix Collapsible for disclosure sections with Banhaten trigger and content styling.

## Deprecation

Collapsible remains available in 0.15.0 for existing projects. Use one Accordion item for new code. The planned removal has been deferred.

Move each Collapsible to an Accordion with one item:

```tsx
// Before
<Collapsible defaultOpen>
  <CollapsibleTrigger>Trip details</CollapsibleTrigger>
  <CollapsibleContent>Train to Cairo, seat 14.</CollapsibleContent>
</Collapsible>

// After
<Accordion type="single" collapsible defaultValue="trip">
  <AccordionItem value="trip">
    <AccordionTrigger>Trip details</AccordionTrigger>
    <AccordionContent>Train to Cairo, seat 14.</AccordionContent>
  </AccordionItem>
</Accordion>
```

For `open` and `onOpenChange`, use the Accordion's `value` and `onValueChange` (`"trip"` when open, `""` when closed). If you used `CollapsiblePanel` for a custom animated panel, use Radix Collapsible (`@radix-ui/react-collapsible`) directly, as Task List and Thinking Reasoning now do.

<!-- usage-guidance:start -->
## When to use

Generated from `recommendedFor` and `avoidWhen` in the component's registry contract.

### Use it for

- Maintaining existing projects while migrating to one Accordion item

### Avoid

- Any new show-more region; use Accordion with a single item
- A stacked set of related sections; use Accordion
- Switching between peer views; use Tabs
<!-- usage-guidance:end -->

## API

```tsx
<Collapsible defaultOpen>
  <CollapsibleTrigger>Trip details</CollapsibleTrigger>
  <CollapsibleContent>Train to Cairo, seat 14.</CollapsibleContent>
</Collapsible>
```

| Part | Purpose |
| --- | --- |
| `Collapsible` | Radix root |
| `CollapsibleTrigger` | disclosure button; with `asChild` your own element becomes the unstyled trigger |
| `CollapsibleContent` | expandable content region |
| `CollapsiblePanel` | unstyled content that animates its height open and closed |

Components with their own disclosure design compose the unstyled pieces:

```tsx
<Collapsible open={open} onOpenChange={setOpen}>
  <CollapsibleTrigger asChild>
    <button type="button">Show details</button>
  </CollapsibleTrigger>
  <CollapsiblePanel>…</CollapsiblePanel>
</Collapsible>
```

`CollapsibleContent` and `CollapsiblePanel` animate with `--bh-duration-accordion` and `--bh-easing-emphasized`. Set `--collapsible-panel-duration` and `--collapsible-panel-easing` on the root to tune the content and chevron together. Keep extra spacing inside the content so it collapses with the panel.

## Token Contract

Collapsible uses Banhaten spacing, radius, body typography, ghost hover, focus, and content tokens.

## RTL

The trigger and content use logical text alignment and inherit document direction.

<!-- accessibility-status:start -->
## Accessibility status

Generated from the test suite by `npm run a11y:status`. A check reads Tested only when a test case backs it.

| Check | Status | Evidence |
| --- | --- | --- |
| Automated scan | Covered by CI | axe-core scans the component's playground page on every run in `playground/e2e/component-quality.spec.ts`. |
| Keyboard | Not tested | No component test presses keys yet. |
| Roles, names and states | Not tested | No component test checks roles, accessible names or ARIA states yet. |
| Right to left | Covered by CI | `playground/e2e/component-quality.spec.ts` renders the page right to left at 324px and checks the direction and overflow. |
| Screen reader | Not tested | No manual pass with NVDA, JAWS or VoiceOver is recorded yet. |
<!-- accessibility-status:end -->

## Accessibility

Radix manages expanded state, trigger attributes, and content relationships. Closed content unmounts after its closing animation, so nothing inside a closed section can be focused or read.

## Install

```bash
npx banhaten add collapsible
```

## Examples

Primary registry example: `examples/collapsible-demo.tsx`.

Open the live component page or run `npx banhaten docs collapsible` to inspect source files, install command, and examples.

## RTL Rules

- `inheritsDirection`: true
- `textAlignment`: Trigger and content use logical text alignment and inherit direction.
- `spacing`: Icon and label spacing uses flex gap so it mirrors with document direction.

<!-- recent-changes:start -->
## Recent changes

Generated from CHANGELOG.md by `npm run changes:build`. The [changelog](../../../CHANGELOG.md) has changes across the system.

### 0.15.0 (2026-12-20)

- **Migration:** `Collapsible` remains available in 0.15.0. Use one Accordion item for new disclosures.

### 0.14.0 (2026-11-30)

- **Deprecated:** `Collapsible` (`Collapsible`, `CollapsibleTrigger`, `CollapsibleContent`, `CollapsiblePanel`) is deprecated and will be removed in 0.15.0. It duplicated a one-item Accordion. It keeps working until then; its docs page has moved out of the Components list to the Internal group. Migration: replace `<Collapsible>` with `<Accordion type="single" collapsible>` holding one `AccordionItem`, map `open`/`onOpenChange` to `value`/`onValueChange`, and use `@radix-ui/react-collapsible` directly where you relied on `CollapsiblePanel`.

### 0.5.0 (2026-10-16)

- **Added:** `CollapsiblePanel`, an unstyled Collapsible part that animates its height open and closed, and `asChild` support on `CollapsibleTrigger` for components with their own disclosure design.
<!-- recent-changes:end -->

<!-- registry-contract:start -->
## Registry Contract

This table is generated from `registry/index.json`; edit the component-owned source under `registry/catalog/components/`, not this table or the compiled index.
`supportedExports` is the exhaustive runtime import contract grouped by source module. `parts` is an ordered, non-exhaustive anatomy list.

| Field | Values |
| --- | --- |
| `lifecycle` | `deprecated` |
| `since` | `0.1.3` |
| `supportedExports` | `components/collapsible.tsx: Collapsible, CollapsibleContent, CollapsiblePanel, CollapsibleTrigger` |
| `parts` | `Collapsible`, `CollapsibleTrigger`, `CollapsibleContent`, `CollapsiblePanel` |
| `registryDependencies` | None |
| `features` | `controlled state`, `uncontrolled state`, `keyboard trigger`, `RTL`, `animated panel`, `custom trigger with asChild` |
| `tokens` | `--bh-border-focus`, `--bh-border-width-default`, `--bh-content-default`, `--bh-content-subtle`, `--bh-duration-accordion`, `--bh-easing-emphasized`, `--bh-interactive-ghost-hover`, `--bh-radius-lg-8`, `--bh-space-3xl-16`, `--bh-space-lg-10`, `--bh-space-md-8`, `--bh-space-xl-12`, `--bh-text-body-md-medium-font-size`, `--bh-text-body-md-medium-font-weight`, `--bh-text-body-md-medium-letter-spacing`, `--bh-text-body-md-medium-line-height`, `--bh-text-body-sm-regular-font-size`, `--bh-text-body-sm-regular-font-weight`, `--bh-text-body-sm-regular-letter-spacing`, `--bh-text-body-sm-regular-line-height`, `--elevation-component-focus-ring` |
<!-- registry-contract:end -->
