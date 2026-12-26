# Task List

<!-- component-status:start -->
> **Stable** component, available since 0.5.0. See the [release policy](../release-policy.md) for what each lifecycle promises.
>
> **Figma:** [library page](https://www.figma.com/design/LVAWtr5A5oEcAvsBmk6vdt/Banhaten-Design-system-3.0?node-id=6780-106383), main components [Task list](https://www.figma.com/design/LVAWtr5A5oEcAvsBmk6vdt/Banhaten-Design-system-3.0?node-id=6782-107370).
<!-- component-status:end -->

`TaskList` is an agent progress tracker. The header shows a checklist icon, the title, and a badge that counts finished tasks ("2 of 5"), with a thin progress bar underneath. Each row is 32px high with one 20px icon per status: a circle for pending, a spinner for the task being worked on, a filled check for done, a filled error mark for failed, and a slashed circle for skipped. A row can show a short detail at its end, such as how long it took, and a failed row can offer a retry button. The badge rolls its digits as work completes through [Rolling Count](./rolling-count.md).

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
  { id: "1", label: "Book the bus for the trip", meta: "12s", status: "done" },
  { id: "2", label: "Confirm the team headcount", status: "active" },
  { id: "3", label: "Collect EGP 350 per person", status: "pending" },
]

<TaskList items={items} onRetry={retryTask} />

<TaskListRoot surface="well">
  <TaskListHeader items={items}>To-dos</TaskListHeader>
  <TaskListPreview items={items} visibleCount={2} />
</TaskListRoot>
```

### TaskList

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `readonly TaskListItem[]` | – | Rows with `id`, `label`, an optional `meta`, and a `pending`, `active`, `done`, `failed`, or `skipped` status. |
| `title` | `React.ReactNode` | `"To-dos"` | Header label. |
| `surface` | `"card" \| "well" \| "plain"` | `"card"` | Raised card, subtle well for embedding, or no surface. |
| `open` / `defaultOpen` / `onOpenChange` | `boolean` | `true` | Fold state. |
| `onRetry` | `(item: TaskListItem) => void` | – | Shows a retry button on failed rows. |
| `labels` | `Partial<TaskListLabels>` | English | `count(done, total)` for the toggle's name, `progress(done, total)` for the badge, and `retry` for the retry button. |

`meta` sits at the end of its row in small text. Use it for something short, such as "12s"; put it on done rows so the running row stays the one that stands out.

### Parts

| Part | Props | Description |
| --- | --- | --- |
| `TaskListRoot` | `surface` | Surface of a composed list. A header inside it names the rows. |
| `TaskListHeader` | `children`, `items`, `count`, `labels` | Static header. With `items` the badge counts them and a progress bar shows under the header. With only `count` the badge shows that value and there is no bar. |
| `TaskListItems` | `items`, `onRetry`, `labels` | Rows. They start flush when no header sits above them. |
| `TaskListPreview` | `items`, `visibleCount` (`3`), `labels` | The first rows, then a fold for the rest with `more(count)` and `less` copy. |

## Install

```bash
npx banhaten add task-list
```

## Examples

Primary registry example: `examples/task-list-demo.tsx`.

## Token Contract

Surfaces use `--bh-bg-raised` with `--elevation-02` (card) or `--bh-bg-subtle` (well), both with `--bh-radius-2xl-12` and `--bh-space-3xl-16` padding. Text uses the `body-sm` scale, semibold for the title. Rows are `--bh-space-6xl-32` high with `--bh-task-list-icon-size` icons and a `--bh-space-lg-10` gap; they touch, so a list reads as one block. Labels use `--bh-content-subtle`, and `--bh-content-default` on the active and failed rows. Icons use `--bh-content-brand-default` (active), `--bh-content-success-default` (done), and `--bh-content-danger-default` (failed). Row meta uses `body-2xs`. The badge is a light Badge, neutral or green when everything is done, and the bar is the small Progress. Motion uses the `--bh-duration-*` foundation tokens and rows enter `--bh-task-list-stagger` apart.

Covered source files: `components/task-list.tsx`, `components/task-list.css`, and the `badge`, `button`, `progress`, `rolling-count`, and `spinner` registry dependencies.

## RTL Rules

- Rows, the counter badge, row meta, and the collapse chevron use logical placement.
- The progress bar fills from the reading start. Status icons are symmetric and do not mirror.

<!-- accessibility-status:start -->
## Accessibility status

Generated from the test suite by `npm run a11y:status`. A check reads Tested only when a test case backs it.

| Check | Status | Evidence |
| --- | --- | --- |
| Automated scan | Covered by CI | axe-core scans the component's playground page on every run in `playground/e2e/component-quality.spec.ts`. |
| Keyboard | Not tested | No component test presses keys yet. |
| Roles, names and states | Tested, 10 tests | `playground/src/test/ai/task-list.test.tsx` (10) |
| Right to left | Covered by CI | `playground/e2e/component-quality.spec.ts` renders the page right to left at 324px and checks the direction and overflow. |
| Screen reader | Not tested | No manual pass with NVDA, JAWS or VoiceOver is recorded yet. |
<!-- accessibility-status:end -->

## Accessibility

The collapsible header and the "more" control are Radix Collapsible triggers with `aria-expanded` and `aria-controls`, named by what they show: the header by its title and progress, for example "To-dos 2 of 5 done". The badge and the progress bar are hidden from assistive technology because that name already carries the count. Folded rows unmount after their closing animation, so nothing hidden can be focused. Rows are labelled by the header title of their list, including a `TaskListHeader` composed inside `TaskListRoot`. Each status has its own icon shape, never color alone, and row text keeps one weight so a status change cannot reflow it. Done and skipped rows use `--bh-content-subtle`, which meets AA on the card. The retry button is named by `labels.retry` and described by the task it belongs to. Rolling digits, the spinner, and row entrances stop under `prefers-reduced-motion`.

<!-- recent-changes:start -->
## Recent changes

Generated from CHANGELOG.md by `npm run changes:build`. The [changelog](../../../CHANGELOG.md) has changes across the system.

### 0.14.0 (2026-11-30)

- **Added:** `TaskList` rows take two more statuses, `failed` and `skipped`, and a `meta` shown at the end of the row, such as how long a task took. `onRetry` shows a retry button on failed rows. `labels` gains `progress(done, total)` for the badge and `retry`.
- **Changed:** **Task List** is redesigned, in code and in the Figma library (AI page, Task list). The header shows a checklist icon, the title, and a badge that counts finished tasks ("2 of 5", green when all are done) with a small progress bar underneath. Rows are 32px high and touch, with 20px icons: a circle for pending, a spinner for the active task, a filled check for done. Text is 14/20. What changes for an existing integration:
  - The counter reads "2 of 5" instead of "2/5".
  - Done rows are no longer struck through, and the active row no longer shimmers or gets heavier: it takes `--bh-content-default` while the others stay `--bh-content-subtle`.
  - The header icon no longer turns into a pie or a check. `data-slot="task-list-progress"` is now the bar under the header.
  - `TaskListHeader` shows the progress of `items` in a badge and a bar; with only `count` it shows that value in a badge.
  - Card and well padding is 16px. `--bh-task-list-icon-size` is 20px.
  - Registry dependencies are now `badge`, `button`, `progress`, `rolling-count` and `spinner`; `shimmer-text` is no longer needed.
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
| `registryDependencies` | `badge`, `button`, `progress`, `rolling-count`, `spinner` |
| `props.items` | `readonly TaskListItem[]; default null; Rows with id, label, an optional meta shown at the end (such as how long the task took), and a pending, active, done, failed, or skipped status.` |
| `props.surface` | `"card" \| "well" \| "plain"; default "card"; Raised card, subtle well for embedding, or no surface.` |
| `props.labels` | `Partial<TaskListLabels>; default "English"; Localized copy: count for the toggle's name, progress for the badge, and retry for the button on failed rows.` |
| `props.visibleCount` | `number; default "3"; TaskListPreview: rows shown before the rest fold behind a more control.` |
| `props.onRetry` | `(item: TaskListItem) => void; default null; Shows a retry button on failed rows and receives the row it belongs to.; since 0.14.0` |
| `features` | `controlled state`, `uncontrolled state`, `composable parts`, `preview fold`, `retry`, `reduced motion`, `RTL` |
| `states` | `pending`, `active`, `done`, `failed`, `skipped` |
| `tokens` | `--bh-bg-raised`, `--bh-bg-subtle`, `--bh-border-focus`, `--bh-border-width-default`, `--bh-content-brand-default`, `--bh-content-danger-default`, `--bh-content-default`, `--bh-content-muted`, `--bh-content-subtle`, `--bh-content-success-default`, `--bh-duration-accordion`, `--bh-duration-default`, `--bh-duration-fast`, `--bh-duration-moderate`, `--bh-duration-slow`, `--bh-duration-state`, `--bh-easing-emphasized`, `--bh-easing-standard`, `--bh-font-family`, `--bh-opacity-0`, `--bh-opacity-100`, `--bh-radius-2xl-12`, `--bh-radius-sm-4`, `--bh-space-3xl-16`, `--bh-space-5xl-24`, `--bh-space-6xl-32`, `--bh-space-lg-10`, `--bh-space-md-8`, `--bh-space-sm-6`, `--bh-space-xl-12`, `--bh-space-xs-4`, `--bh-task-list-icon-size`, `--bh-task-list-stagger`, `--bh-text-body-2xs-regular-font-size`, `--bh-text-body-2xs-regular-font-weight`, `--bh-text-body-sm-regular-font-size`, `--bh-text-body-sm-regular-font-weight`, `--bh-text-body-sm-regular-letter-spacing`, `--bh-text-body-sm-regular-line-height`, `--bh-text-body-sm-semibold-font-weight`, `--elevation-02`, `--elevation-02-ring`, `--elevation-02-shadow`, `--elevation-component-focus-outline-halo` |
| `variants` | `card`, `well`, `plain` |
<!-- registry-contract:end -->
