# Activity Feed

<!-- component-status:start -->
> **Stable** pattern, available since 0.1.1. See the [release policy](../release-policy.md) for what each lifecycle promises.
>
> **Figma:** [library page](https://www.figma.com/design/LVAWtr5A5oEcAvsBmk6vdt/Banhaten-Design-system-3.0?node-id=587-27778), main components [ActivityFeed](https://www.figma.com/design/LVAWtr5A5oEcAvsBmk6vdt/Banhaten-Design-system-3.0?node-id=587-19445), [ActivityFeedItem](https://www.figma.com/design/LVAWtr5A5oEcAvsBmk6vdt/Banhaten-Design-system-3.0?node-id=584-11163).
<!-- component-status:end -->

`ActivityFeed` renders a vertical timeline of activity items with avatars, status dots, captions or slot content, timestamps, and action buttons.

Figma reference: `Design system 3.0 Copy / ActivityFeed`, component set node `587:19445`.

<!-- usage-guidance:start -->
## When to use

Generated from `recommendedFor` and `avoidWhen` in the component's registry contract.

### Use it for

- A record's history of who did what and when, such as comments, approvals, and status changes
- Notification and audit lists with avatars, captions, and actions

### Avoid

- Planned milestones or dated events without people; use Timeline
- Progress through a flow; use Steps
<!-- usage-guidance:end -->

## Variants

The Figma component defines these top-level variants:

| Direction | Node |
| --- | --- |
| LTR | `587:19381` |
| RTL | `587:19711` |

`ActivityFeedItem` also supports `caption` and `slot` item types through the `type` prop.

## API

```tsx
<ActivityFeed
  dir="ltr"
  items={[
    {
      label: "Farida Mostafa",
      supportText: "resolved ticket",
      link: "#SUP-2186",
      caption: "Support",
      timestamp: "Oct 27, 2026",
      type: "caption",
    },
  ]}
/>
```

| Prop | Values | Default |
| --- | --- | --- |
| `dir` | `ltr`, `rtl` | `ltr` |
| `items` | `ActivityFeedItemProps[]` | ten caption items |
| `avatarSrc` | `string` | local Figma avatar asset |
| `type` | `caption`, `slot` | `caption` |
| `hasStatus` | `boolean` | `true` |
| `hasActionButtons` | `boolean` | `true` |
| `hasTwoActionButtons` | `boolean` | `true` |
| `showLine` | `boolean` | `true` |
| `showPaddingBottom` | `boolean` | `true` |

## Token Contract

The component consumes Banhaten semantic tokens and component aliases. Do not hard-code Figma fallback literals in component source; promote any Figma value into its owned `tokens/source/` fragment as a `--bh-*` token or alias first.

- Backgrounds: `--bh-bg-raised`, `--bh-bg-success-default`
- Borders: `--bh-border-default`, `--bh-border-subtle`
- Content: `--bh-content-default`, `--bh-content-link`, `--bh-content-on-brand`, `--bh-content-subtle`
- Interactive: `--bh-interactive-brand-default`, `--bh-interactive-secondary-default`
- Shape: `--bh-radius-full`, `--bh-radius-sm-4`, `--bh-control-default`
- Space: `--bh-space-xxs-2`, `--bh-space-xs-4`, `--bh-space-md-8`, `--bh-space-lg-10`, `--bh-space-xl-12`

## Pixel Rules

- Feed width is `576px` (`--bh-width-xl-576`).
- Items use a `12px` gap between the indicator rail and content.
- Avatar is `32px` square with a full radius and subtle border.
- The status dot renders in a `16px` box with a `6px` success fill.
- Body text is Inter `15px / 24px`; timestamps are `14px / 20px`.
- Captions use `12px` padding, subtle border, white raised fill, and `4px` radius.
- Slot content is `76px` high with purple dashed border and subtle purple fill.
- Actions use `8px` top padding, `8px` button gap, and `36px` tall buttons.
- The repeated-item default uses a `22px` decorative bottom spacer so ten items fit the `2000px` Figma feed frame.
- RTL mirrors the avatar rail to the right and right-aligns text content.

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

- The feed uses a labelled `section`; provide `ariaLabel` when the surrounding context is not explicit.
- Status dots and connector lines are decorative. Use item copy or parent-level announcements for meaningful state.
- Action buttons are real `button` or `a` elements and support `ariaLabel`, `disabled`, `href`, and `onClick`.

## Install

```bash
npx banhaten add activity-feed
```

## Examples

Primary registry example: `examples/expanded/activity-feed-demo.tsx`.

Open the live component page or run `npx banhaten docs activity-feed` to inspect source files, install command, and examples.

## RTL Rules

This component has no special RTL contract beyond inherited document direction and logical spacing.

<!-- recent-changes:start -->
## Recent changes

Generated from CHANGELOG.md by `npm run changes:build`. The [changelog](../../../CHANGELOG.md) has changes across the system.

### 0.13.0 (2026-11-19)

- **Changed:** `ActivityFeed` lines its first text line up with the avatar, matching the Figma library: the content starts 6px lower, so the line's center and the 32px avatar's center both sit 18px from the top. The first line now wraps in narrow containers instead of running under the status dot, and the dot stays on the first line. The feed fills its container up to 600px (`max-width: --bh-activity-feed-compact-width`); before, it was a fixed 600px wide.
- **Changed:** `ActivityFeed` slot items draw the dashed purple placeholder only when `slotContent` is plain text. Real content, such as images or a file list, sits as-is at its own height. Before, every slot was a fixed 76px dashed box. Pass a fixed-height element to keep the old size.
<!-- recent-changes:end -->

<!-- registry-contract:start -->
## Registry Contract

This table is generated from `registry/index.json`; edit the component-owned source under `registry/catalog/components/`, not this table or the compiled index.
`supportedExports` is the exhaustive runtime import contract grouped by source module. `parts` is an ordered, non-exhaustive anatomy list.

| Field | Values |
| --- | --- |
| `lifecycle` | `stable` |
| `since` | `0.1.1` |
| `supportedExports` | `components/expanded/ActivityFeed.tsx: ActivityFeed, ActivityFeedItem` |
| `parts` | `ActivityFeed`, `ActivityFeedItem` |
| `registryDependencies` | `button` |
| `states` | `default`, `with-status`, `with-link`, `with-actions` |
| `tokens` | `--bh-activity-feed-compact-width`, `--bh-bg-accent-purple-subtle`, `--bh-bg-raised`, `--bh-bg-success-default`, `--bh-border-accent-purple-strong`, `--bh-border-default`, `--bh-border-subtle`, `--bh-content-default`, `--bh-content-link`, `--bh-content-on-brand`, `--bh-content-subtle`, `--bh-control-default`, `--bh-font-family`, `--bh-font-weight-medium`, `--bh-font-weight-regular`, `--bh-font-weight-semibold`, `--bh-interactive-brand-default`, `--bh-interactive-secondary-default`, `--bh-radius-full`, `--bh-radius-sm-4`, `--bh-space-3xl-16`, `--bh-space-4xl-20`, `--bh-space-6xl-32`, `--bh-space-8xl-48`, `--bh-space-9xl-64`, `--bh-space-lg-10`, `--bh-space-md-8`, `--bh-space-sm-6`, `--bh-space-xl-12`, `--bh-space-xs-4`, `--bh-space-xxs-2`, `--bh-space-xxxs-1`, `--bh-text-base-letter-spacing`, `--bh-text-body-md-font-size`, `--bh-text-body-md-line-height`, `--bh-text-body-sm-regular-font-size`, `--bh-text-body-sm-regular-line-height`, `--bh-text-body-xs-regular-font-size`, `--elevation-button-raised`, `--elevation-component-default` |
| `variants` | `caption`, `slot` |
<!-- registry-contract:end -->
