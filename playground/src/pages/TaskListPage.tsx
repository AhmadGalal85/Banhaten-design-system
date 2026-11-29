import * as React from "react"

import { Button } from "@/components/ui/button"
import {
  TaskList,
  TaskListHeader,
  TaskListItems,
  TaskListPreview,
  TaskListRoot,
  type TaskListItem,
} from "@/components/ui/task-list"

import { ComponentDocPage, type DocAlternative } from "./shared/component-doc-page"

const labels = [
  "Book the bus for the trip",
  "Confirm the team headcount",
  "Order lunch for everyone",
  "Collect EGP 350 per person",
  "Share the pickup point",
]

const arabicLabels = [
  "حجز الحافلة للرحلة",
  "تأكيد عدد المشاركين",
  "طلب الغداء للجميع",
  "جمع 350 ج.م من كل فرد",
  "مشاركة نقطة التجمع",
]

const startDelay = 700
const stepDuration = 2250

function useScriptedTasks(run: number, names: readonly string[]): TaskListItem[] {
  const [current, setCurrent] = React.useState(-1)

  React.useEffect(() => {
    setCurrent(-1)

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setCurrent(names.length)
      return
    }

    const timers = [window.setTimeout(() => setCurrent(0), startDelay)]
    names.forEach((_, index) => {
      timers.push(
        window.setTimeout(
          () => setCurrent(index + 1),
          startDelay + (index + 1) * stepDuration
        )
      )
    })

    return () => timers.forEach((timer) => window.clearTimeout(timer))
  }, [names, run])

  return names.map((label, index) => ({
    id: String(index),
    label,
    status:
      current >= 0 && index < current
        ? "done"
        : index === current && current < names.length
          ? "active"
          : "pending",
  }))
}

const staticItems: TaskListItem[] = [
  { id: "1", label: labels[0], meta: "12s", status: "done" },
  { id: "2", label: labels[1], meta: "48s", status: "done" },
  { id: "3", label: labels[2], status: "active" },
  { id: "4", label: labels[3], status: "pending" },
  { id: "5", label: labels[4], status: "pending" },
]

const baseCode = `import { TaskList, type TaskListItem } from "@/components/ui/task-list"

// Update each item status as the agent works.
export function TaskListBase({ items }: { items: TaskListItem[] }) {
  return <TaskList items={items} />
}`

const itemsCode = `const items: TaskListItem[] = [
  { id: "1", label: "Book the bus for the trip", meta: "12s", status: "done" },
  { id: "2", label: "Confirm the team headcount", meta: "48s", status: "done" },
  { id: "3", label: "Order lunch for everyone", status: "active" },
  { id: "4", label: "Collect EGP 350 per person", status: "pending" },
  { id: "5", label: "Share the pickup point", status: "pending" },
]`

const statesCode = `<TaskList
  className="w-full max-w-[var(--bh-space-18xl-320)]"
  items={[
    { id: "1", label: "Book the bus for the trip", meta: "12s", status: "done" },
    { id: "2", label: "Confirm the team headcount", meta: "48s", status: "done" },
    { id: "3", label: "Order lunch for everyone", status: "active" },
    { id: "4", label: "Collect EGP 350 per person", status: "pending" },
    { id: "5", label: "Share the pickup point", status: "pending" },
  ]}
/>`

const surfacesCode = `${itemsCode}

return (
  <div className="grid w-full max-w-[var(--bh-space-18xl-320)] gap-6">
    {(["card", "well", "plain"] as const).map((surface) => (
      <div key={surface} className="grid gap-2">
        <p className="text-sm text-[var(--bh-content-subtle)]">{surface}</p>
        <TaskList items={items.slice(0, 3)} surface={surface} />
      </div>
    ))}
  </div>
)`

const titleCode = `${itemsCode}

return (
  <TaskList
    className="w-full max-w-[var(--bh-space-18xl-320)]"
    items={items}
    title="Trip checklist"
  />
)`

const collapsedCode = `${itemsCode}

return (
  <TaskList
    className="w-full max-w-[var(--bh-space-18xl-320)]"
    defaultOpen={false}
    items={items}
  />
)`

const controlledCode = `${itemsCode}

const [open, setOpen] = React.useState(false)

return (
  <div className="grid w-full max-w-[var(--bh-space-18xl-320)] gap-3">
    <TaskList items={items} onOpenChange={setOpen} open={open} />
    <div>
      <Button onClick={() => setOpen((value) => !value)} size="sm" variant="soft">
        {open ? "Hide tasks" : "Show tasks"}
      </Button>
    </div>
  </div>
)`

const failedCode = `const [items, setItems] = React.useState<TaskListItem[]>([
  { id: "1", label: "Book the bus for the trip", meta: "12s", status: "done" },
  { id: "2", label: "Confirm the team headcount", status: "failed" },
  { id: "3", label: "Order lunch for everyone", status: "skipped" },
  { id: "4", label: "Collect EGP 350 per person", status: "pending" },
])

return (
  <TaskList
    className="w-full max-w-[var(--bh-space-18xl-320)]"
    items={items}
    onRetry={(failed) =>
      setItems((current) =>
        current.map((item) => (item.id === failed.id ? { ...item, status: "active" } : item))
      )
    }
  />
)`

const previewCode = `const plan: TaskListItem[] = [
  { id: "1", label: "Book the bus for the trip" },
  { id: "2", label: "Confirm the team headcount" },
  { id: "3", label: "Order lunch for everyone" },
  { id: "4", label: "Collect EGP 350 per person" },
  { id: "5", label: "Share the pickup point" },
]

return (
  <TaskListRoot className="w-full max-w-[var(--bh-space-18xl-320)]">
    <TaskListHeader count={plan.length}>To-dos</TaskListHeader>
    <TaskListPreview items={plan} visibleCount={3} />
  </TaskListRoot>
)`

const plainCode = `${itemsCode}

return (
  <TaskListRoot className="w-full max-w-[var(--bh-space-18xl-320)]" surface="plain">
    <TaskListItems items={items} />
  </TaskListRoot>
)`

const rtlCode = `<div dir="rtl" className="w-full max-w-[var(--bh-space-18xl-320)]">
  <TaskList
    items={[
      { id: "1", label: "حجز الحافلة للرحلة", status: "done" },
      { id: "2", label: "تأكيد عدد المشاركين", status: "done" },
      { id: "3", label: "طلب الغداء للجميع", status: "active" },
      { id: "4", label: "جمع 350 ج.م من كل فرد", status: "pending" },
      { id: "5", label: "مشاركة نقطة التجمع", status: "pending" },
    ]}
    labels={{
      count: (done, total) => \`\${done} من \${total} مكتملة\`,
      progress: (done, total) => \`\${done} من \${total}\`,
    }}
    title="المهام"
  />
</div>`

const planItems: TaskListItem[] = labels.map((label, index) => ({
  id: String(index + 1),
  label,
}))

const arabicItems: TaskListItem[] = arabicLabels.map((label, index) => ({
  id: String(index + 1),
  label,
  status: staticItems[index].status,
}))

function ScriptedList({
  names,
  ...props
}: Omit<React.ComponentProps<typeof TaskList>, "items"> & {
  names: readonly string[]
}) {
  const [run, setRun] = React.useState(0)
  const items = useScriptedTasks(run, names)

  return (
    <div className="grid w-full max-w-[var(--bh-space-18xl-320)] gap-[var(--bh-space-3xl-16)]">
      <TaskList items={items} key={run} {...props} />
      <div>
        <Button onClick={() => setRun((value) => value + 1)} size="md" variant="soft">
          Replay
        </Button>
      </div>
    </div>
  )
}

function FailedExample() {
  const [items, setItems] = React.useState<TaskListItem[]>([
    { id: "1", label: labels[0], meta: "12s", status: "done" },
    { id: "2", label: labels[1], status: "failed" },
    { id: "3", label: labels[2], status: "skipped" },
    { id: "4", label: labels[3], status: "pending" },
  ])

  return (
    <TaskList
      className="w-full max-w-[var(--bh-space-18xl-320)]"
      items={items}
      onRetry={(failed) =>
        setItems((current) =>
          current.map((item) => (item.id === failed.id ? { ...item, status: "active" } : item))
        )
      }
    />
  )
}

function ControlledExample() {
  const [open, setOpen] = React.useState(false)

  return (
    <div className="grid w-full max-w-[var(--bh-space-18xl-320)] gap-3">
      <TaskList items={staticItems} onOpenChange={setOpen} open={open} />
      <div>
        <Button onClick={() => setOpen((value) => !value)} size="sm" variant="soft">
          {open ? "Hide tasks" : "Show tasks"}
        </Button>
      </div>
    </div>
  )
}

export function TaskListPage() {
  return (
    <ComponentDocPage
      componentId="task-list"
      title="Task List"
      description="A checklist that tracks an agent's progress through its tasks."
      base={{
        children: <ScriptedList names={labels} />,
        code: baseCode,
        description:
          "Five scripted tasks progress one at a time. The badge counts them, the bar fills, and each row moves from a circle to a spinner to a check.",
      }}
      anatomy={{
        description:
          "The list is measured at its root so surface padding and radius show per variant; rows share one icon size and the body-xs scale.",
        measureSelector: '[data-slot="task-list"]',
        options: [
          {
            id: "surface",
            label: "Surface",
            values: [
              { id: "card", label: "card" },
              { id: "well", label: "well" },
              { id: "plain", label: "plain" },
            ],
          },
        ],
        render: (selection) => (
          <TaskList
            items={staticItems.slice(0, 3)}
            surface={selection.surface as "card" | "well" | "plain"}
          />
        ),
      }}
      alternatives={alternatives}
    />
  )
}

const alternatives: DocAlternative[] = [
  {
    id: "states",
    title: "Statuses",
    code: statesCode,
    children: (
      <TaskList className="w-full max-w-[var(--bh-space-18xl-320)]" items={staticItems} />
    ),
  },
  {
    id: "failed",
    title: "Failed and skipped",
    code: failedCode,
    children: <FailedExample />,
  },
  {
    id: "surfaces",
    title: "Surfaces",
    code: surfacesCode,
    children: (
      <div className="grid w-full max-w-[var(--bh-space-18xl-320)] gap-6">
        {(["card", "well", "plain"] as const).map((surface) => (
          <div key={surface} className="grid gap-2">
            <p className="text-sm text-[var(--bh-content-subtle)]">{surface}</p>
            <TaskList items={staticItems.slice(0, 3)} surface={surface} />
          </div>
        ))}
      </div>
    ),
  },
  {
    id: "title",
    title: "Custom title",
    code: titleCode,
    children: (
      <TaskList
        className="w-full max-w-[var(--bh-space-18xl-320)]"
        items={staticItems}
        title="Trip checklist"
      />
    ),
  },
  {
    id: "collapsed",
    title: "Collapsed",
    code: collapsedCode,
    children: (
      <TaskList
        className="w-full max-w-[var(--bh-space-18xl-320)]"
        defaultOpen={false}
        items={staticItems}
      />
    ),
  },
  {
    id: "controlled",
    title: "Controlled",
    code: controlledCode,
    children: <ControlledExample />,
  },
  {
    id: "well",
    title: "Folded preview",
    code: previewCode,
    children: (
      <TaskListRoot className="w-full max-w-[var(--bh-space-18xl-320)]">
        <TaskListHeader count={planItems.length}>To-dos</TaskListHeader>
        <TaskListPreview items={planItems} visibleCount={3} />
      </TaskListRoot>
    ),
  },
  {
    id: "plain",
    title: "Rows only",
    code: plainCode,
    children: (
      <TaskListRoot className="w-full max-w-[var(--bh-space-18xl-320)]" surface="plain">
        <TaskListItems items={staticItems} />
      </TaskListRoot>
    ),
  },
  {
    id: "rtl",
    title: "Right to left",
    code: rtlCode,
    children: (
      <div dir="rtl" className="w-full max-w-[var(--bh-space-18xl-320)]">
        <TaskList
          items={arabicItems}
          labels={{
            count: (done, total) => `${done} من ${total} مكتملة`,
            progress: (done, total) => `${done} من ${total}`,
          }}
          title="المهام"
        />
      </div>
    ),
  },
]
