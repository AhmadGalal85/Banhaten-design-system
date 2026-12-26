# Hover Card

<!-- component-status:start -->
> **Stable** component, available since 0.1.3. See the [release policy](../release-policy.md) for what each lifecycle promises.
>
> **Figma:** [library page](https://www.figma.com/design/LVAWtr5A5oEcAvsBmk6vdt/Banhaten-Design-system-3.0?node-id=7771-12431), main components [Hover Card](https://www.figma.com/design/LVAWtr5A5oEcAvsBmk6vdt/Banhaten-Design-system-3.0?node-id=7771-13390).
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
  <HoverCardTrigger asChild>
    <Button inline size="lg" underline variant="link">@menna</Button>
  </HoverCardTrigger>
  <HoverCardContent>
    <HoverCardHeader>
      <Avatar size="xl">…</Avatar>
      <HoverCardHeading>
        <HoverCardTitle>Menna Hassan</HoverCardTitle>
        <HoverCardSubtitle>Engineering manager · Web team</HoverCardSubtitle>
      </HoverCardHeading>
    </HoverCardHeader>
    <HoverCardMeta>
      <HoverCardMetaItem><LocationOnIcon aria-hidden="true" />Banha, Egypt</HoverCardMetaItem>
    </HoverCardMeta>
    <HoverCardFooter>
      <Button asChild inline size="sm" variant="link"><a href="/people/menna">View profile</a></Button>
    </HoverCardFooter>
  </HoverCardContent>
</HoverCard>
```

| Part | Purpose |
| --- | --- |
| `HoverCard`, `HoverCardPortal` | Radix shell; `openDelay` (700) and `closeDelay` (300) |
| `HoverCardTrigger` | The link or element that opens the card. Use an inline underlined Link Button (`asChild`) or a real link with `href` |
| `HoverCardContent` | Popover's surface: `size` `sm` 224, `md` 288 (default), `lg` 384 or `auto`; `showArrow` (off by default); `side`, `align`, `sideOffset` (8) |
| `HoverCardHeader` | One row: an Avatar, the heading, an optional trailing Badge |
| `HoverCardHeading` | Stacks the title and subtitle and takes the free width |
| `HoverCardTitle` | 14/20 medium, the same as `PopoverTitle` |
| `HoverCardSubtitle`, `HoverCardDescription` | 13/20 subtle, the same as `PopoverDescription` |
| `HoverCardMeta`, `HoverCardMetaItem` | A list of two to four icon + text facts; the 16px icon is muted, one step quieter than the text |
| `HoverCardFooter` | At most two small Link Buttons. Never destructive actions |

Sections sit 12px apart. For stats such as Following and Followers, put an `AttributeList` (`layout="two-column"`, `density="comfortable"`) between the header and the footer.

## Token Contract

Hover Card shares Popover's surface tokens: `--bh-popover-bg`, `--bh-popover-padding` (12), `--bh-popover-radius` (10), the `--bh-popover-sm|md|lg-width` scale, `--bh-popover-max-width` and the arrow tokens, on `--elevation-popover-shadow` with the `--elevation-popover-ring` outline.

## RTL

Content inherits direction and uses logical text alignment.

<!-- accessibility-status:start -->
## Accessibility status

Generated from the test suite by `npm run a11y:status`. A check reads Tested only when a test case backs it.

| Check | Status | Evidence |
| --- | --- | --- |
| Automated scan | Covered by CI | axe-core scans the component's playground page on every run in `playground/e2e/component-quality.spec.ts`. |
| Keyboard | Tested, 1 test | `playground/src/test/hover-card.test.tsx` (1) |
| Roles, names and states | Tested, 5 tests | `playground/src/test/hover-card.test.tsx` (5) |
| Right to left | Covered by CI | `playground/e2e/component-quality.spec.ts` renders the page right to left at 324px and checks the direction and overflow. |
| Screen reader | Not tested | No manual pass with NVDA, JAWS or VoiceOver is recorded yet. |
<!-- accessibility-status:end -->

## Accessibility

Radix manages the hover and focus timing. Banhaten adds the rest:

- A text trigger with no `href` and no `asChild` joins the tab order, shows the small focus ring and opens on focus. On touch screens a tap focuses it, so the card opens there too. A trigger with an `href` stays a normal link, and a tap follows it.
- While the card is open, the trigger points `aria-describedby` at it, so screen readers read the preview as the trigger's description.
- Escape closes the card and focus stays on the trigger.
- Clicking the trigger with a mouse closes the card, and it stays closed until the pointer comes back or the trigger is focused from the keyboard.
- Keyboard users cannot Tab into the card. Radix takes links inside it out of the tab order. Never put anything only in a hover card: anything in it must also be on the page the trigger leads to, or reachable another way.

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

<!-- recent-changes:start -->
## Recent changes

Generated from CHANGELOG.md by `npm run changes:build`. The [changelog](../../../CHANGELOG.md) has changes across the system.

### Next release

- **Fixed:** **Hover Card**: clicking the trigger closes the card and it stays closed. It used to open again after the open delay, because the click also focused the trigger. Keyboard focus and taps still open it.

### 0.14.0 (2026-11-30)

- **Added:** `HoverCard` has parts for a structured preview: `HoverCardHeader` (an Avatar, the heading and an optional Badge in one row), `HoverCardHeading`, `HoverCardTitle` (14/20 medium, like `PopoverTitle`), `HoverCardSubtitle` and `HoverCardDescription` (13/20 subtle), `HoverCardMeta` with `HoverCardMetaItem` (icon + text rows; the 16px icon is muted, one step quieter than its text) and `HoverCardFooter` for up to two small Link Buttons. `HoverCardContent` takes `size` (`sm` 224, `md` 288, the default, `lg` 384 or `auto`) and `showArrow` (Popover's arrow, off by default). The docs page shows a profile, a profile with Following and Followers as Attribute items, a link preview and a plan, with inline Link Button triggers.
- **Changed:** `HoverCardContent` uses Popover's surface, so the two floating cards match: padding 12 (was 16), radius 10 (was 12), width 288 by default (was 320) from Popover's width tokens, a max width of the viewport minus 32 (there was none), and 8px collision padding. Content you put in it keeps its own styles; for the old size pass `className="w-[var(--bh-space-18xl-320)] p-[var(--bh-space-3xl-16)] rounded-[var(--bh-radius-2xl-12)]"`.
- **Fixed:** `HoverCard` opens from the keyboard and on touch. Radix renders the trigger as an `<a>`, and without an `href` that link cannot take focus, so plain text triggers only ever opened for a mouse. A text `HoverCardTrigger` with no `href` and no `asChild` now joins the tab order (`tabIndex={0}`) and shows the small focus ring when focused from the keyboard. A tap focuses it on a phone, so the card opens there too. Triggers with an `href` or `asChild` keep their own focus behaviour. While the card is open, the trigger points `aria-describedby` at it, so a screen reader reads the preview as the trigger's description. Your own `aria-describedby` is kept.
<!-- recent-changes:end -->

<!-- registry-contract:start -->
## Registry Contract

This table is generated from `registry/index.json`; edit the component-owned source under `registry/catalog/components/`, not this table or the compiled index.
`supportedExports` is the exhaustive runtime import contract grouped by source module. `parts` is an ordered, non-exhaustive anatomy list.

| Field | Values |
| --- | --- |
| `lifecycle` | `stable` |
| `since` | `0.1.3` |
| `supportedExports` | `components/hover-card.tsx: HoverCard, HoverCardContent, HoverCardDescription, HoverCardFooter, HoverCardHeader, HoverCardHeading, HoverCardMeta, HoverCardMetaItem, HoverCardPortal, HoverCardSubtitle, HoverCardTitle, HoverCardTrigger, hoverCardContentVariants` |
| `parts` | `HoverCard`, `HoverCardTrigger`, `HoverCardContent`, `HoverCardHeader`, `HoverCardHeading`, `HoverCardTitle`, `HoverCardSubtitle`, `HoverCardDescription`, `HoverCardMeta`, `HoverCardMetaItem`, `HoverCardFooter`, `HoverCardPortal` |
| `registryDependencies` | None |
| `features` | `hover preview`, `focus preview`, `open delay`, `close delay`, `sizes`, `optional arrow`, `structured parts` |
| `tokens` | `--bh-border-width-default`, `--bh-content-default`, `--bh-content-muted`, `--bh-content-subtle`, `--bh-font-family`, `--bh-popover-arrow-depth`, `--bh-popover-arrow-width`, `--bh-popover-bg`, `--bh-popover-lg-width`, `--bh-popover-max-width`, `--bh-popover-md-width`, `--bh-popover-offset-default`, `--bh-popover-padding`, `--bh-popover-radius`, `--bh-popover-sm-width`, `--bh-radius-sm-4`, `--bh-shadow-behind`, `--bh-space-3xl-16`, `--bh-space-sm-6`, `--bh-space-xl-12`, `--bh-space-xs-4`, `--bh-surface-ring`, `--bh-text-base-letter-spacing`, `--bh-text-body-sm-medium-font-size`, `--bh-text-body-sm-medium-font-weight`, `--bh-text-body-sm-medium-letter-spacing`, `--bh-text-body-sm-medium-line-height`, `--bh-text-body-xs-regular-font-size`, `--bh-text-body-xs-regular-font-weight`, `--bh-text-body-xs-regular-letter-spacing`, `--bh-text-body-xs-regular-line-height`, `--bh-z-overlay`, `--elevation-component-focus-ring-sm`, `--elevation-popover-ring`, `--elevation-popover-shadow` |
<!-- registry-contract:end -->
