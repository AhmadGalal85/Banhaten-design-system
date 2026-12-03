"use client"

import * as React from "react"
import * as CollapsiblePrimitive from "@radix-ui/react-collapsible"
import {
  Block as BlockIcon,
  Checklist as ChecklistIcon,
  Circle as CircleIcon,
  KeyboardArrowDown as KeyboardArrowDownIcon,
  MoreHoriz as MoreHorizIcon,
  Refresh as RefreshIcon,
  Remove as RemoveIcon,
} from "@nine-thirty-five/material-symbols-react/rounded/500"
import {
  CheckCircle as CheckCircleFilledIcon,
  Error as ErrorFilledIcon,
} from "@nine-thirty-five/material-symbols-react/rounded/500/filled"

import { cn } from "@/lib/utils"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { RollingCount } from "@/components/ui/rolling-count"
import { Spinner } from "@/components/ui/spinner"
import { useControllableState } from "@/hooks/use-controllable-state"

import "./task-list.css"

const Collapsible = CollapsiblePrimitive.Root
const CollapsibleTrigger = CollapsiblePrimitive.Trigger

// Folded content animates its height and unmounts once closed, so nothing
// hidden stays focusable. The keyframes live in the shared utilities; tune the
// motion with --collapsible-panel-duration and --collapsible-panel-easing.
const CollapsiblePanel = React.forwardRef<
  React.ElementRef<typeof CollapsiblePrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof CollapsiblePrimitive.Content>
>(function CollapsiblePanel({ className, ...props }, ref) {
  return (
    <CollapsiblePrimitive.Content
      ref={ref}
      className={cn(
        "overflow-hidden data-[state=closed]:animate-[collapsible-up_var(--collapsible-panel-duration,var(--bh-duration-moderate))_var(--collapsible-panel-easing,var(--bh-easing-emphasized))] data-[state=open]:animate-[collapsible-down_var(--collapsible-panel-duration,var(--bh-duration-moderate))_var(--collapsible-panel-easing,var(--bh-easing-emphasized))]",
        className
      )}
      {...props}
    />
  )
})

type TaskStatus = "pending" | "active" | "done" | "failed" | "skipped"

type TaskListItem = {
  id: string
  label: React.ReactNode
  /** Short detail at the end of the row, such as how long the task took. */
  meta?: React.ReactNode
  status?: TaskStatus
}

type TaskListSurface = "card" | "well" | "plain"

type TaskListLabels = {
  /**
   * Accessible summary of the counter, for example "2 of 5 done". The toggle
   * reads it after the title, so its name is "To-dos 2 of 5 done".
   */
  count: (done: number, total: number) => string
  /** Text of the counter badge, for example "2 of 5". */
  progress: (done: number, total: number) => string
  /** Accessible name of the retry button on a failed row. */
  retry: string
}

type TaskListPreviewLabels = {
  /** Label of the control that reveals the remaining items. */
  more: (count: number) => string
  /** Label of the control that hides the remaining items again. */
  less: string
}

type TaskListRootProps = React.ComponentProps<"div"> & {
  surface?: TaskListSurface
}

type TaskListHeaderProps = React.ComponentProps<"div"> & {
  /** Shown in the badge at the end of the header. Defaults to the progress of `items`. */
  count?: React.ReactNode
  /** Rows the header summarizes: they fill the counter badge and the progress bar. */
  items?: readonly TaskListItem[]
  labels?: Partial<Pick<TaskListLabels, "progress">>
}

type TaskListItemsProps = Omit<React.ComponentProps<"ul">, "children"> & {
  items: readonly TaskListItem[]
  labels?: Partial<Pick<TaskListLabels, "retry">>
  /** Shows a retry button on failed rows and receives the row it belongs to. */
  onRetry?: (item: TaskListItem) => void
}

type TaskListPreviewProps = Omit<React.ComponentProps<"div">, "children"> & {
  items: readonly TaskListItem[]
  labels?: Partial<TaskListPreviewLabels>
  /** Rows shown before the rest fold behind a "more" control. */
  visibleCount?: number
}

type TaskListProps = Omit<React.ComponentProps<"div">, "children" | "title"> & {
  defaultOpen?: boolean
  items: readonly TaskListItem[]
  labels?: Partial<TaskListLabels>
  onOpenChange?: (open: boolean) => void
  /** Shows a retry button on failed rows and receives the row it belongs to. */
  onRetry?: (item: TaskListItem) => void
  open?: boolean
  surface?: TaskListSurface
  title?: React.ReactNode
}

const defaultLabels: TaskListLabels = {
  count: (done, total) => `${done} of ${total} done`,
  progress: (done, total) => `${done} of ${total}`,
  retry: "Retry",
}

const defaultPreviewLabels: TaskListPreviewLabels = {
  less: "Show less",
  more: (count) => `${count} more`,
}

type TaskListState = "idle" | "running" | "done"

function summarize(items: readonly TaskListItem[]) {
  const total = items.length
  const done = items.filter((item) => item.status === "done").length
  // A failed or skipped row means work has started, even with nothing done yet.
  const started = items.some(
    (item) => item.status !== undefined && item.status !== "pending"
  )
  const state: TaskListState =
    total > 0 && done === total ? "done" : started ? "running" : "idle"

  return {
    done,
    progress: total > 0 ? Math.round((done / total) * 100) : 0,
    state,
    total,
  }
}

type TaskListContextValue = {
  setTitleId: (id: string | undefined) => void
  titleId: string | undefined
}

/** Lets the rows of a list take their name from its header. */
const TaskListContext = React.createContext<TaskListContextValue | null>(null)

type TaskListHeaderContentProps = {
  chevron?: boolean
  count?: React.ReactNode
  state: TaskListState
  title: React.ReactNode
}

/** Icon, title, and counter badge shared by the toggle header and the static one. */
function TaskListHeaderContent({
  chevron = false,
  count,
  state,
  title,
}: TaskListHeaderContentProps) {
  const titleId = React.useId()
  const register = React.useContext(TaskListContext)?.setTitleId

  React.useEffect(() => {
    if (!register) return
    register(titleId)
    return () => register(undefined)
  }, [register, titleId])

  return (
    <>
      <span aria-hidden="true" data-slot="task-list-header-icon">
        <ChecklistIcon data-icon="list" />
        {chevron ? <KeyboardArrowDownIcon data-icon="chevron" /> : null}
      </span>
      <span data-slot="task-list-title" dir="auto" id={titleId}>
        {title}
      </span>
      {count === undefined || count === null ? null : (
        <>
          {/* Keeps title and count apart in the toggle's accessible name.
              Flex layout drops the space, so nothing moves on screen. */}{" "}
          <span data-slot="task-list-count" data-state={state}>
            {count}
          </span>
        </>
      )}
    </>
  )
}

/** The thin bar under the header. The header already announces the count. */
/**
 * The "2 of 5" label. Only the numbers roll; the words between them stay plain
 * text, so their spaces survive and the phrase follows the reading direction.
 */
function TaskListProgressText({ value }: { value: string }) {
  return (
    <span data-slot="task-list-progress-text">
      {value.split(/(\p{Nd}+)/u).map((part, index) =>
        part === "" ? null : index % 2 === 1 ? (
          <RollingCount key={index} value={part} />
        ) : (
          <React.Fragment key={index}>{part}</React.Fragment>
        )
      )}
    </span>
  )
}

function TaskListProgress({ value }: { value: number }) {
  return (
    <div aria-hidden="true" data-slot="task-list-progress">
      <Progress labelPosition="none" size="sm" value={value} />
    </div>
  )
}

type TaskListRowProps = {
  index: number
  item: TaskListItem
  onRetry?: (item: TaskListItem) => void
  retryLabel: string
}

function TaskListRow({ index, item, onRetry, retryLabel }: TaskListRowProps) {
  const status = item.status ?? "pending"
  const labelId = React.useId()

  return (
    <li
      data-slot="task-list-item"
      data-status={status}
      style={{ "--task-list-index": index } as React.CSSProperties}
    >
      <span aria-hidden="true" data-slot="task-list-item-icon">
        <CircleIcon data-icon="pending" />
        <Spinner data-icon="active" />
        <CheckCircleFilledIcon data-icon="done" />
        <ErrorFilledIcon data-icon="failed" />
        <BlockIcon data-icon="skipped" />
      </span>
      <span data-slot="task-list-label" dir="auto" id={labelId}>
        {item.label}
      </span>
      {item.meta === undefined || item.meta === null ? null : (
        <span data-slot="task-list-item-meta">{item.meta}</span>
      )}
      {status === "failed" && onRetry ? (
        <Button
          aria-describedby={labelId}
          aria-label={retryLabel}
          data-slot="task-list-item-retry"
          onClick={() => onRetry(item)}
          size="icon-xs"
          type="button"
          variant="ghost"
        >
          <RefreshIcon aria-hidden="true" />
        </Button>
      ) : null}
    </li>
  )
}

/** Surface of a composed list. Its header names the rows inside it. */
const TaskListRoot = React.forwardRef<HTMLDivElement, TaskListRootProps>(
  function TaskListRoot({ className, surface = "card", ...props }, ref) {
    const [titleId, setTitleId] = React.useState<string>()
    const context = React.useMemo(() => ({ setTitleId, titleId }), [titleId])

    return (
      <TaskListContext.Provider value={context}>
        <div
          data-slot="task-list"
          data-surface={surface}
          ref={ref}
          className={cn(
            "min-w-0 max-w-full",
            surface === "card" && "relative",
            className
          )}
          {...props}
        />
      </TaskListContext.Provider>
    )
  }
)

/**
 * Static header: icon, title, and a counter badge. With `items` it also shows
 * their progress, in the badge and in a bar underneath.
 */
const TaskListHeader = React.forwardRef<HTMLDivElement, TaskListHeaderProps>(
  function TaskListHeader({ children, count, items, labels: labelOverrides, ...props }, ref) {
    const labels = { ...defaultLabels, ...labelOverrides }
    const summary = items ? summarize(items) : null

    return (
      <>
        <div data-slot="task-list-header" ref={ref} {...props}>
          <TaskListHeaderContent
            count={
              count === undefined || count === null ? (
                summary ? (
                  <Badge
                    badgeStyle="light"
                    color={summary.state === "done" ? "green" : "neutral"}
                    size="sm"
                  >
                    {labels.progress(summary.done, summary.total)}
                  </Badge>
                ) : undefined
              ) : (
                <Badge badgeStyle="light" color="neutral" size="sm">
                  {count}
                </Badge>
              )
            }
            state={summary?.state ?? "idle"}
            title={children}
          />
        </div>
        {summary ? <TaskListProgress value={summary.progress} /> : null}
      </>
    )
  }
)

/** Rows moving between pending, active, done, failed, and skipped. */
const TaskListItems = React.forwardRef<HTMLUListElement, TaskListItemsProps>(
  function TaskListItems(
    { "aria-labelledby": labelledBy, items, labels: labelOverrides, onRetry, ...props },
    ref
  ) {
    const titleId = React.useContext(TaskListContext)?.titleId
    const retryLabel = labelOverrides?.retry ?? defaultLabels.retry

    return (
      <ul
        aria-labelledby={labelledBy ?? titleId}
        data-slot="task-list-items"
        ref={ref}
        {...props}
      >
        {items.map((item, index) => (
          <TaskListRow
            index={index}
            item={item}
            key={item.id}
            onRetry={onRetry}
            retryLabel={retryLabel}
          />
        ))}
      </ul>
    )
  }
)

/** Shows the first rows and folds the rest behind a "more" control. */
const TaskListPreview = React.forwardRef<HTMLDivElement, TaskListPreviewProps>(
  function TaskListPreview(
    { items, labels: labelOverrides, visibleCount = 3, ...props },
    ref
  ) {
    const labels = { ...defaultPreviewLabels, ...labelOverrides }
    const [expanded, setExpanded] = React.useState(false)
    const split = Math.max(0, visibleCount)
    const rest = items.slice(split)

    return (
      <div data-slot="task-list-preview" ref={ref} {...props}>
        <TaskListItems items={items.slice(0, split)} />
        {rest.length > 0 ? (
          <Collapsible onOpenChange={setExpanded} open={expanded}>
            <CollapsiblePanel data-slot="task-list-collapsible">
              <TaskListItems data-rest="true" items={rest} />
            </CollapsiblePanel>
            <CollapsibleTrigger asChild>
              <button data-slot="task-list-more" type="button">
                <span aria-hidden="true" data-slot="task-list-more-icon">
                  {expanded ? <RemoveIcon /> : <MoreHorizIcon />}
                </span>
                {expanded ? labels.less : labels.more(rest.length)}
              </button>
            </CollapsibleTrigger>
          </Collapsible>
        ) : null}
      </div>
    )
  }
)

/**
 * Agent progress tracker: a collapsible to-do list with a counter badge, a
 * progress bar, and rows that move between pending, active, done, failed, and
 * skipped as work completes. Compose the parts instead for a static or folded
 * list.
 */
const TaskList = React.forwardRef<HTMLDivElement, TaskListProps>(
  function TaskList(
    {
      defaultOpen = true,
      items,
      labels: labelOverrides,
      onOpenChange,
      onRetry,
      open: controlledOpen,
      title = "To-dos",
      ...props
    },
    ref
  ) {
    const labels = { ...defaultLabels, ...labelOverrides }
    const [open, setOpen] = useControllableState({
      defaultValue: defaultOpen,
      onChange: onOpenChange,
      value: controlledOpen,
    })
    const { done, progress, state, total } = summarize(items)

    // Collapsible wires the toggle's ARIA and unmounts folded rows once they
    // have animated away, so nothing hidden stays focusable. The toggle is
    // named by what it shows: the title, then the progress summary.
    return (
      <Collapsible asChild onOpenChange={setOpen} open={open}>
        <TaskListRoot
          data-open={open ? "true" : "false"}
          data-state={state}
          ref={ref}
          {...props}
        >
          <CollapsibleTrigger asChild>
            <button data-slot="task-list-header" type="button">
              <TaskListHeaderContent
                chevron
                count={
                  <>
                    <span className="sr-only">{labels.count(done, total)}</span>
                    <Badge
                      aria-hidden="true"
                      badgeStyle="light"
                      color={state === "done" ? "green" : "neutral"}
                      size="sm"
                    >
                      <TaskListProgressText
                        value={labels.progress(done, total)}
                      />
                    </Badge>
                  </>
                }
                state={state}
                title={title}
              />
            </button>
          </CollapsibleTrigger>
          <TaskListProgress value={progress} />
          <CollapsiblePanel data-slot="task-list-collapsible">
            <TaskListItems
              items={items}
              labels={{ retry: labels.retry }}
              onRetry={onRetry}
            />
          </CollapsiblePanel>
        </TaskListRoot>
      </Collapsible>
    )
  }
)

export { TaskList, TaskListHeader, TaskListItems, TaskListPreview, TaskListRoot }
export type {
  TaskListHeaderProps,
  TaskListItem,
  TaskListItemsProps,
  TaskListLabels,
  TaskListPreviewLabels,
  TaskListPreviewProps,
  TaskListProps,
  TaskListRootProps,
  TaskListSurface,
  TaskStatus,
}
