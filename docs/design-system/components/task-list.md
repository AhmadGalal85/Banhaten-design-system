# Task List

<!-- component-status:start -->
> **Stable** component, available since 0.5.0. See the [release policy](../release-policy.md) for what each lifecycle promises.
>
> **Figma:** [library page](https://www.figma.com/design/LVAWtr5A5oEcAvsBmk6vdt/Banhaten-Design-system-3.0?node-id=6780-106383), main components [Task list](https://www.figma.com/design/LVAWtr5A5oEcAvsBmk6vdt/Banhaten-Design-system-3.0?node-id=6782-107370).
<!-- component-status:end -->

`TaskList` is an agent progress tracker. Rows move from a dashed pending circle to an arrow while active (with a shimmering label) to a check when done. The header icon crossfades from a list to a determinate pie to a filled check, and the counter rolls its digits as work completes through [Rolling Count](./rolling-count.md).

For any other list, compose the parts instead of configuring the tracker: `TaskListRoot` draws the surface, `TaskListHeader` is a static header, `TaskListItems` renders rows, and `TaskListPreview` shows the first rows and folds the rest. [Approval Card](./approval-card.md) builds its plan this way.

<!-- usage-guidance:start -->
## When to use

Generated from `recommendedFor` and `avoidWhen` in the component's registry contract.

### Use it for

- Showing an agent's plan and progress as pending, active, and done tasks
- Long-running jobs broken into named steps the user can fold away

### Avoid

- User-owned to-dos with checkboxes; use Checkbox in a list
- A fixed wizard the user steps through; use Steps
<!-- usage-guidance:end -->

## API

```tsx
import {
  TaskList,
  TaskListHeader,
  TaskListPreview,
  TaskListRoot,
  type TaskListItem,
} from "@/components/ui/task-list"

const items: TaskListItem[] = [
  { id: "1", label: "Book the bus for the trip", status: "done" },
  { id: "2", label: "Confirm the team headcount", status: "active" },
  { id: "3", label: "Collect EGP 350 per person", status: "pending" },
]

<TaskList items={items} />

<TaskListRoot surface="well">
  <TaskListHeader count={items.length}>To-dos</TaskListHeader>
  <TaskListPreview items={items} visibleCount={2} />
</TaskListRoot>
```

### TaskList

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `readonly TaskListItem[]` | – | Rows with `id`, `label`, and `pending`, `active`, or `done` status. |
| `title` | `React.ReactNode` | `"To-dos"` | Header label. |
| `surface` | `"card" \| "well" \| "plain"` | `"card"` | Raised card, subtle well for embedding, or no surface. |
| `open` / `defaultOpen` / `onOpenChange` | `boolean` | `true` | Fold state. |
| `labels` | `Partial<TaskListLabels>` | English | `count(done, total)` copy, which the toggle reads after its title. |

### Parts

| Part | Props | Description |
| --- | --- | --- |
| `TaskListRoot` | `surface` | Surface of a composed list. A header inside it names the rows. |
| `TaskListHeader` | `children`, `count`, `items` | Static header. `items` drives the icon from list to progress pie to check; `count` renders at the end. |
| `TaskListItems` | `items` | Rows. They start flush when no header sits above them. |
| `TaskListPreview` | `items`, `visibleCount` (`3`), `labels` | The first rows, then a fold for the rest with `more(count)` and `less` copy. |

## Install

```bash
npx banhaten add task-list
```

## Examples

Primary registry example: `examples/task-list-demo.tsx`.

## Token Contract

Surfaces use `--bh-bg-raised` with `--elevation-02` and `--bh-radius-2xl-12` (card) or `--bh-bg-subtle` with `--bh-radius-lg-8` (well). Rows use the `body-xs` scale, `--bh-task-list-icon-size` icons, `--bh-content-subtle` for muted rows, `--bh-content-default` for the active row, and `--bh-content-success-default` for the finished check. Motion uses the `--bh-duration-*` foundation tokens, rows enter `--bh-task-list-stagger` apart, and the active row uses the shared shimmer.

Covered source files: `components/task-list.tsx`, `components/task-list.css`, and the `rolling-count` and `shimmer-text` registry dependencies.

## RTL Rules

- Rows, counters, and the collapse chevron use logical placement.
- The active arrow icon mirrors horizontally in RTL; the check and dashed circle are symmetric.

<!-- accessibility-status:start -->
## Accessibility status

Generated from the test suite by `npm run a11y:status`. A check reads Tested only when a test case backs it.

| Check | Status | Evidence |
| --- | --- | --- |
| Automated scan | Passes in CI | axe-core scans the component's playground page on every run in `playground/e2e/component-quality.spec.ts`. |
| Keyboard | Not tested | No component test presses keys yet. |
| Roles, names and states | Tested, 7 tests | `playground/src/test/ai/task-list.test.tsx` (7) |
| Right to left | Passes in CI | `playground/e2e/component-quality.spec.ts` renders the page right to left at 324px and checks the direction and overflow. |
| Screen reader | Not tested | No manual pass with NVDA, JAWS or VoiceOver is recorded yet. |
<!-- accessibility-status:end -->

## Accessibility

The collapsible header and the "more" control are Radix Collapsible triggers with `aria-expanded` and `aria-controls`, named by what they show: the header by its title and progress, for example "To-dos 2 of 5 done". Folded rows unmount after their closing animation, so nothing hidden can be focused. Rows are labelled by the header title of their list, including a `TaskListHeader` composed inside `TaskListRoot`. Status changes are expressed through icons plus strikethrough, never color alone, and the counter carries an accessible "done of total" summary. Rolling digits, crossfades, and shimmer collapse to instant changes under `prefers-reduced-motion`.

<!-- recent-changes:start -->
## Recent changes

Generated from CHANGELOG.md by `npm run changes:build`. The [changelog](../../../CHANGELOG.md) has changes across the system.

### Next release

- **Deprecated:** `TaskList` and `ThinkingReasoning` no longer depend on the `collapsible` registry item. They use `@radix-ui/react-collapsible` directly with the same height animation and the same `--collapsible-panel-duration` / `--collapsible-panel-easing` hooks, so `npx banhaten add task-list` or `thinking-reasoning` no longer installs Collapsible. Nothing changes in how they look or behave.
<!-- recent-changes:end -->

<!-- registry-contract:start -->
## Registry Contract

This table is generated from `registry/index.json`; edit the component-owned source under `registry/catalog/components/`, not this table or the compiled index.
`supportedExports` is the exhaustive runtime import contract grouped by source module. `parts` is an ordered, non-exhaustive anatomy list.

| Field | Values |
| --- | --- |
| `lifecycle` | `stable` |
| `since` | `0.5.0` |
| `supportedExports` | `components/task-list.tsx: TaskList, TaskListHeader, TaskListItems, TaskListPreview, TaskListRoot` |
| `parts` | `TaskList`, `TaskListRoot`, `TaskListHeader`, `TaskListItems`, `TaskListPreview` |
| `registryDependencies` | `rolling-count`, `shimmer-text` |
| `props.items` | `readonly TaskListItem[]; default null; Rows with id, label, and pending, active, or done status.` |
| `props.surface` | `"card" \| "well" \| "plain"; default "card"; Raised card, subtle well for embedding, or no surface.` |
| `props.labels` | `Partial<TaskListLabels>; default "English"; Localized counter copy, read after the title in the toggle's name.` |
| `props.visibleCount` | `number; default "3"; TaskListPreview: rows shown before the rest fold behind a more control.` |
| `features` | `controlled state`, `uncontrolled state`, `composable parts`, `preview fold`, `reduced motion`, `RTL` |
| `states` | `pending`, `active`, `done` |
| `tokens` | `--bh-bg-raised`, `--bh-bg-subtle`, `--bh-content-default`, `--bh-content-subtle`, `--bh-content-success-default`, `--bh-duration-default`, `--bh-duration-fast`, `--bh-duration-moderate`, `--bh-duration-slow`, `--bh-easing-standard`, `--bh-font-family`, `--bh-icon-stroke-180`, `--bh-icon-stroke-200`, `--bh-opacity-0`, `--bh-opacity-100`, `--bh-radius-2xl-12`, `--bh-radius-full`, `--bh-radius-lg-8`, `--bh-radius-sm-4`, `--bh-space-4xl-20`, `--bh-space-lg-10`, `--bh-space-md-8`, `--bh-space-sm-6`, `--bh-space-xl-12`, `--bh-space-xs-4`, `--bh-space-xxs-2`, `--bh-space-xxxs-1`, `--bh-task-list-icon-size`, `--bh-task-list-stagger`, `--bh-text-body-xs-medium-font-weight`, `--bh-text-body-xs-regular-font-size`, `--bh-text-body-xs-regular-font-weight`, `--bh-text-body-xs-regular-letter-spacing`, `--bh-text-body-xs-regular-line-height`, `--elevation-02`, `--elevation-component-focus-outline` |
| `variants` | `card`, `well`, `plain` |
<!-- registry-contract:end -->
