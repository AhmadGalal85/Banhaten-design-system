# Page Header

<!-- component-status:start -->
> **Stable** pattern, available since 0.1.1. See the [release policy](../release-policy.md) for what each lifecycle promises.
>
> **Figma:** [library page](https://www.figma.com/design/LVAWtr5A5oEcAvsBmk6vdt/Banhaten-Design-system-3.0?node-id=242-1407), main components [Page Header](https://www.figma.com/design/LVAWtr5A5oEcAvsBmk6vdt/Banhaten-Design-system-3.0?node-id=1154-2816), [Page Header / RTL](https://www.figma.com/design/LVAWtr5A5oEcAvsBmk6vdt/Banhaten-Design-system-3.0?node-id=6713-105101).
<!-- component-status:end -->

Page headers introduce a page or section with optional hierarchy, title metadata, actions, description, and local tabs.

Figma reference: `Page Header`, node `1154:2816` in `Design system 3.0 Copy`.

<!-- usage-guidance:start -->
## When to use

Generated from `recommendedFor` and `avoidWhen` in the component's registry contract.

### Use it for

- The top of a page with its title, breadcrumbs, description, metadata, and primary actions
- Pages that switch views through local tabs under the title

### Avoid

- The workspace bar above every page; use App Header
- Section headings inside a page; use plain headings
<!-- usage-guidance:end -->

## API

```tsx
<PageHeader
  title="Team members"
  metaInfo="Updated today at 09:30"
  description="24 people in our Banha studio."
  breadcrumbs={[{ label: "Atrib Labs" }, { label: "People" }]}
  actions={[{ label: "Export" }, { label: "Invite people" }]}
  tabs={{ items: ["All", "Design", "Engineering"] }}
/>
```

| Prop | Type | Default |
| --- | --- | --- |
| `title` | `ReactNode` (inline content) | `Section Tile` |
| `metaInfo` | `string` | `Meta info` |
| `description` | `ReactNode` (inline content) | `Section description` |
| `icon` | `ReactNode` or `false` | home icon; none in `comfortable` unless passed |
| `breadcrumbs` | `PageHeaderBreadcrumb[]` or `false` | four `Home` items |
| `actions` | `PageHeaderAction[]`, your own nodes, or `false` | four `Button` actions |
| `children` | `ReactNode` | none; supporting content under the description, such as a status badge |
| `size` | `default` or `comfortable` | `default` |
| `tabs` | `PageHeaderTabs` or `false` | underline `Tabs`; none in `comfortable` unless passed |
| `tabs.fullWidth` | `boolean` | `true`; set `false` for content-width triggers |
| `dir` | `ltr` or `rtl` | `ltr` |

### Comfortable size

`size="comfortable"` is the page heading inside an app shell whose header already carries the breadcrumbs. This is the `Page heading` frame in the ATS360 product files.

- **Spacing:** the title and description sit `8px` apart, and actions sit `24px` from the copy and `12px` from each other.
- **Action data** render as `40px` (`density="comfortable"`) secondary Buttons.
- **Action widths:** Buttons in the actions keep a minimum width of `160px`, or `176px` for primary Buttons. Longer labels grow past it, and icon-only Buttons keep their own size.
- **Icon and tabs** appear only when you pass them.

When a page needs a primary action, pass your own nodes instead of action data. The page's Buttons keep their own variants:

```tsx
<PageHeader
  size="comfortable"
  title="Leave requests"
  description="Track leave requests, balances, and who approves each one."
  actions={<>
    <Button variant="outline">Balances</Button>
    <Button>New request</Button>
  </>}
/>
```

`description` takes inline content, for example a record ID followed by its status text. `children` render under it in a wrapping row, for badges or other supporting content.

## Structure

The implementation follows the Figma hierarchy:

- Breadcrumb navigation above the section body.
- Title row with optional icon, title, and meta text.
- Action group aligned to the end of the title row.
- Optional body description below the title row.
- Underline `Tabs` spanning the full header width. Triggers take equal shares by default and can opt into content width with `tabs.fullWidth: false`.

The title and description each resolve their own content direction. This keeps punctuation attached to the content when its script opposes the surrounding page direction, without changing the mirrored header layout.

`PageHeader` reuses the existing `Button` and `Tabs` components instead of duplicating their behavior or visual contracts. Action descriptors render as `secondary`, default-density Buttons; PageHeader owns only their grouping and placement.

Breadcrumb items retain Breadcrumbs' icon-slot contract: populated slots use the canonical icon geometry, while empty slots collapse instead of reserving space inside the header.

## Token Contract

The component consumes Banhaten semantic tokens and component aliases. Do not hard-code Figma fallback literals in component source; promote any Figma value into its owned `tokens/source/` fragment as a `--bh-*` token or alias first.

- Content: `--bh-content-brand-default`, `--bh-content-default`, `--bh-content-heading`, `--bh-content-muted`, `--bh-content-subtle`
- Actions inherit Button's secondary surface, border, typography, focus, and disabled tokens instead of redeclaring them in PageHeader.
- Breadcrumb icon visibility and geometry remain owned by Breadcrumbs.

## Pixel Rules

- Header root has no block padding in either size: it hugs its content, and the page layout sets the space above and below it.
- Breadcrumbs use `14px / 20px` (body-sm); the description uses `15px / 24px` (body-md).
- Title uses `24px / 28px` at weight `600`.
- Meta text uses `12px / 16px`.
- Title row and action group are separated by `40px`; `24px` in `comfortable`.
- Title and description are `4px` apart; `8px` in `comfortable`. Actions are `8px` apart; `12px` in `comfortable`.
- Populated breadcrumb icon slots remain `20px`; empty slots collapse to `0px`.
- Actions use Button's `secondary`, `density="default"` contract (`36px` high, resolving to `sm`); PageHeader owns only action-group placement and gap.
- Tabs use the existing `underline`, `md`, `fullWidth` treatment by default. Full-width triggers keep equal shares while labels fit; both full and content-width modes preserve intrinsic label width and scroll horizontally when the row is narrower than its labels.

<!-- accessibility-status:start -->
## Accessibility status

Generated from the test suite by `npm run a11y:status`. A check reads Tested only when a test case backs it.

| Check | Status | Evidence |
| --- | --- | --- |
| Automated scan | Covered by CI | axe-core scans the component's playground page on every run in `playground/e2e/component-quality.spec.ts`. |
| Keyboard | Tested, 1 test | `playground/e2e/page-header-actions.spec.ts` (1) |
| Roles, names and states | Tested, 14 tests | `playground/e2e/page-header-actions.spec.ts` (1), `playground/e2e/page-header-breadcrumb-icons.spec.ts` (1), `playground/e2e/page-header-direction.spec.ts` (1), `playground/e2e/page-header-tabs-overflow.spec.ts` (1), `playground/src/test/component-smoke.test.tsx` (1), `playground/src/test/page-header-actions.test.tsx` (1), `playground/src/test/page-header-breadcrumb-icons.test.tsx` (1), `playground/src/test/page-header-comfortable.test.tsx` (5), `playground/src/test/page-header-direction.test.tsx` (1), `playground/src/test/page-header-tabs-overflow.test.tsx` (1) |
| Right to left | Covered by CI | `playground/e2e/component-quality.spec.ts` renders the page right to left at 324px and checks the direction and overflow. Plus `playground/e2e/page-header-breadcrumb-icons.spec.ts` (1), `playground/e2e/page-header-direction.spec.ts` (1), `playground/src/test/page-header-direction.test.tsx` (1). |
| Screen reader | Not tested | No manual pass with NVDA, JAWS or VoiceOver is recorded yet. |
<!-- accessibility-status:end -->

## Accessibility

- Breadcrumbs render as `<nav aria-label="Breadcrumb">` with an ordered list.
- Mark the current breadcrumb with `current: true` so it receives `aria-current="page"`.
- Separators are decorative and hidden from assistive technology.
- Action items render as real buttons or anchors.
- Action focus and disabled states come from Button; breadcrumb focus remains visible for keyboard users.
- Tab labels remain complete and non-overlapping; constrained rows scroll locally instead of truncating or painting one label over another.

## Install

```bash
npx banhaten add page-header
```

## Examples

Primary registry example: `examples/expanded/page-header-demo.tsx`.

Open the live component page or run `npx banhaten docs page-header` to inspect source files, install command, and examples.

## RTL Rules

The header layout inherits document direction and uses logical spacing. The title and description independently use `dir="auto"`, so Latin copy in an RTL header (and Arabic copy in an LTR header) keeps neutral punctuation at its content end while breadcrumbs, actions, metadata, and tabs retain the header direction. Horizontal tab overflow follows that inherited direction without changing or truncating label copy.

<!-- recent-changes:start -->
## Recent changes

Generated from CHANGELOG.md by `npm run changes:build`. The [changelog](../../../CHANGELOG.md) has changes across the system.

### 0.15.0 (2026-12-20)

- **Changed:** Page Header has no block padding in either size. The default size used to add 20px above and below the header (16px under 640px); now it hugs its content like `size="comfortable"`, and the page layout sets the space around it, about 24px above and 16 to 24px below. The Figma library's Page Header matches.

### 0.14.0 (2026-11-30)

- **Changed:** Page Header stacks its actions below 768px and compacts below 640px, matching the shared breakpoints. It used one-off 820px and 560px breakpoints. The deprecated `--bh-expanded-breakpoint-xs|sm|md|lg` and `--bh-catalog-showcase-breakpoint-*` variables now point at the matching `--bh-breakpoint-*` token; use those instead.

### 0.6.0 (2026-10-28)

- **Added:** PageHeader `size="comfortable"` for the page heading inside an app shell whose header carries the breadcrumbs.
  - No block padding; 8px between title and description, 24px between copy and actions, 12px between actions.
  - 40px action Buttons with a 160px minimum width (176px for primary Buttons), and no icon or tabs unless passed.
  - New tokens `--bh-page-header-comfortable-action-min-width` and `--bh-page-header-comfortable-primary-action-min-width`.
  - `actions` also accepts your own nodes, `description` accepts inline content, and `children` add supporting content, such as a status badge, under the description.

### 0.3.0 (2026-08-21)

- **Changed:** Page Header accepts `headingLevel`; Timeline labels and captions accept React nodes; horizontal timelines are keyboard-scrollable and standalone `TimelineItem` semantics are now caller-controlled.
<!-- recent-changes:end -->

<!-- registry-contract:start -->
## Registry Contract

This table is generated from `registry/index.json`; edit the component-owned source under `registry/catalog/components/`, not this table or the compiled index.
`supportedExports` is the exhaustive runtime import contract grouped by source module. `parts` is an ordered, non-exhaustive anatomy list.

| Field | Values |
| --- | --- |
| `lifecycle` | `stable` |
| `since` | `0.1.1` |
| `supportedExports` | `components/expanded/PageHeader.tsx: PageHeader` |
| `parts` | `PageHeader` |
| `registryDependencies` | `breadcrumbs`, `button`, `tabs` |
| `props.PageHeader.size` | `"default" \| "comfortable"; default "default"; comfortable is the page heading inside an app shell whose header carries the breadcrumbs: 8px between title and description, 24px between copy and actions, 12px between actions, 40px action Buttons with a 160px minimum width (176px for primary), and no icon or tabs unless passed.` |
| `props.PageHeader.actions` | `PageHeaderAction[] \| ReactNode \| false; default "[]"; Action data renders secondary Buttons at the header density; pass your own nodes for primary actions or other controls.` |
| `props.PageHeader.description` | `ReactNode; default null; Inline description content under the title, in body-md and content/subtle.` |
| `props.PageHeader.children` | `ReactNode; default null; Supporting content under the description, such as status badges, in a wrapping row with 8px gaps.` |
| `props.PageHeader.title` | `ReactNode; default null; Heading content in heading-md semibold (24/28); inline content such as a record name and its type is allowed.` |
| `features` | `Breadcrumb-owned icon-slot visibility`, `Button-owned default-density secondary action styling`, `content-safe horizontal tab overflow`, `full-width tab opt-out`, `comfortable size for app-shell page headings`, `custom action nodes and rich descriptions` |
| `modes` | `breadcrumbs`, `metadata`, `description`, `actions`, `tabs` |
| `sizes` | `default`, `comfortable` |
| `states` | `default`, `without-icon`, `without-actions`, `without-tabs` |
| `tokens` | `--bh-border-focus`, `--bh-border-width-default`, `--bh-button-label-padding-x`, `--bh-content-brand-default`, `--bh-content-default`, `--bh-content-muted`, `--bh-content-subtle`, `--bh-duration-default`, `--bh-duration-state`, `--bh-easing-standard`, `--bh-font-family`, `--bh-page-header-comfortable-action-min-width`, `--bh-page-header-comfortable-primary-action-min-width`, `--bh-radius-sm-4`, `--bh-space-2xl-14`, `--bh-space-3xl-16`, `--bh-space-5xl-24`, `--bh-space-7xl-40`, `--bh-space-lg-10`, `--bh-space-md-8`, `--bh-space-xl-12`, `--bh-space-xs-4`, `--bh-space-xxs-2`, `--bh-text-body-2xs-regular-font-size`, `--bh-text-body-2xs-regular-font-weight`, `--bh-text-body-2xs-regular-line-height`, `--bh-text-body-md-regular-font-size`, `--bh-text-body-md-regular-font-weight`, `--bh-text-body-md-regular-letter-spacing`, `--bh-text-body-md-regular-line-height`, `--bh-text-body-sm-medium-font-size`, `--bh-text-body-sm-medium-font-weight`, `--bh-text-body-sm-medium-line-height`, `--bh-text-heading-md-semibold-font-size`, `--bh-text-heading-md-semibold-font-weight`, `--bh-text-heading-md-semibold-line-height`, `--elevation-component-focus-outline-halo` |
<!-- registry-contract:end -->
