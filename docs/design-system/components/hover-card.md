# Hover Card

<!-- component-status:start -->
> **Stable** component, available since 0.1.3. See the [release policy](../release-policy.md) for what each lifecycle promises.
<!-- component-status:end -->

Hover Card wraps Radix HoverCard for rich preview content on hover and focus.

<!-- usage-guidance:start -->
## When to use

Generated from `recommendedFor` and `avoidWhen` in the component's registry contract.

### Use it for

- Previewing a person, link, or record when the pointer rests on it, such as a profile card on a name
- Extra context that is helpful but never required

### Avoid

- Content the user must act on; use Popover
- Touch-first surfaces where hover does not exist
- A short label; use Tooltip
<!-- usage-guidance:end -->

## API

```tsx
<HoverCard>
  <HoverCardTrigger>Workspace profile</HoverCardTrigger>
  <HoverCardContent>Preview content</HoverCardContent>
</HoverCard>
```

| Part | Purpose |
| --- | --- |
| `HoverCard`, `HoverCardTrigger`, `HoverCardPortal` | Radix shell |
| `HoverCardContent` | tokenized preview surface |

## Token Contract

Hover Card uses Banhaten raised background, popover shadow, radius, spacing, and content tokens.

## RTL

Content inherits direction and uses logical text alignment.

## Accessibility

Radix manages hover/focus timing and content relationships.

## Install

```bash
npx banhaten add hover-card
```

## Examples

Primary registry example: `examples/hover-card-demo.tsx`.

Open the live component page or run `npx banhaten docs hover-card` to inspect source files, install command, and examples.

## RTL Rules

- `inheritsDirection`: true
- `textDirection`: Content inherits direction and uses logical text alignment.

<!-- registry-contract:start -->
## Registry Contract

This table is generated from `registry/index.json`; edit the component-owned source under `registry/catalog/components/`, not this table or the compiled index.
`supportedExports` is the exhaustive runtime import contract grouped by source module. `parts` is an ordered, non-exhaustive anatomy list.

| Field | Values |
| --- | --- |
| `lifecycle` | `stable` |
| `since` | `0.1.3` |
| `supportedExports` | `components/hover-card.tsx: HoverCard, HoverCardContent, HoverCardPortal, HoverCardTrigger` |
| `parts` | `HoverCard`, `HoverCardTrigger`, `HoverCardContent`, `HoverCardPortal` |
| `registryDependencies` | None |
| `features` | `hover preview`, `focus preview`, `open delay`, `close delay` |
| `tokens` | `--bh-bg-raised`, `--bh-content-default`, `--bh-radius-2xl-12`, `--bh-space-18xl-320`, `--bh-space-3xl-16`, `--bh-space-md-8`, `--bh-z-popover`, `--elevation-popover` |
<!-- registry-contract:end -->
