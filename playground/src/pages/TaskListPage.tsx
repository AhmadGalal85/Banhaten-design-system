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
  "Book the bus to Al-Qanater",
  "Confirm the team headcount",
  "Order fesikh and colored eggs",
  "Collect EGP 350 per person",
  "Share the pickup point",
]

const arabicLabels = [
  "حجز الحافلة إلى القناطر",
  "تأكيد عدد المشاركين",
  "طلب الفسيخ والبيض الملوّن",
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
  { id: "1", label: labels[0], status: "done" },
  { id: "2", label: labels[1], status: "done" },
  { id: "3", label: labels[2], status: "active" },
  { id: "4", label: labels[3], status: "pending" },
  { id: "5", label: labels[4], status: "pending" },
]

const baseCode = `import { TaskList, type TaskListItem } from "@/components/ui/task-list"

// Update each item status as the agent works.
export function TaskListBase({ items }: { items: TaskListItem[] }) {
  return <TaskList items={items} />
}`

const statesCode = `<TaskList
  items={[
    { id: "1", label: "Book the bus to Al-Qanater", status: "done" },
    { id: "2", label: "Confirm the team headcount", status: "done" },
    { id: "3", label: "Order fesikh and colored eggs", status: "active" },
    { id: "4", label: "Collect EGP 350 per person", status: "pending" },
    { id: "5", label: "Share the pickup point", status: "pending" },
  ]}
/>`

const wellCode = `<TaskListRoot surface="well">
  <TaskListHeader count={steps.length}>To-dos</TaskListHeader>
  <TaskListPreview items={steps} visibleCount={3} />
</TaskListRoot>`

const plainCode = `<TaskListRoot surface="plain">
  <TaskListItems items={items} />
</TaskListRoot>`

const rtlCode = `<div dir="rtl">
  <TaskList
    items={items}
    labels={{
      count: (done, total) => \`\${done} من \${total} مكتملة\`,
    }}
    title="المهام"
  />
</div>`

function ScriptedList({
  dir,
  names,
  ...props
}: Omit<React.ComponentProps<typeof TaskList>, "items"> & {
  dir?: "rtl"
  names: readonly string[]
}) {
  const [run, setRun] = React.useState(0)
  const items = useScriptedTasks(run, names)

  return (
    <div
      className="grid w-full max-w-[var(--bh-space-18xl-320)] gap-[var(--bh-space-3xl-16)]"
      dir={dir}
    >
      <TaskList items={items} key={run} {...props} />
      <div>
        <Button onClick={() => setRun((value) => value + 1)} size="sm" variant="soft">
          {dir === "rtl" ? "إعادة التشغيل" : "Replay"}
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
      description="A collapsible agent progress tracker: rows move from pending to active to done, the header icon crossfades from list to pie to check, and the counter rolls its digits. Its parts compose static and folded lists."
      base={{
        children: <ScriptedList names={labels} />,
        code: baseCode,
        description:
          "Five scripted tasks progress one at a time. The card surface, row scale, icon size, and every motion duration resolve through tokens.",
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
    title: "Row states",
    description:
      "Done rows strike through in the muted color, the active row shimmers in the default color behind an arrow, and pending rows keep the dashed circle.",
    code: statesCode,
    children: (
      <TaskList className="w-full max-w-[var(--bh-space-18xl-320)]" items={staticItems} />
    ),
  },
  {
    id: "well",
    title: "Composed well with preview",
    description:
      "TaskListRoot, TaskListHeader, and TaskListPreview compose a static list: a well surface, a total count, and a fold after the first rows. Approval Card shows plans this way.",
    code: wellCode,
    children: (
      <TaskListRoot className="w-full max-w-[var(--bh-space-18xl-320)]" surface="well">
        <TaskListHeader count={staticItems.length}>To-dos</TaskListHeader>
        <TaskListPreview
          items={staticItems.map((item) => ({ ...item, status: "pending" }))}
          visibleCount={3}
        />
      </TaskListRoot>
    ),
  },
  {
    id: "plain",
    title: "Plain rows",
    description:
      "TaskListItems on a plain root drops the surface, header, and counter, so the rows slot into any card or message bubble that already provides its own chrome.",
    code: plainCode,
    children: (
      <TaskListRoot className="w-full max-w-[var(--bh-space-18xl-320)]" surface="plain">
        <TaskListItems items={staticItems} />
      </TaskListRoot>
    ),
  },
  {
    id: "rtl",
    title: "RTL tasks",
    description:
      "Arabic labels inherit direction; the counter moves to the logical end, the collapse chevron rotates toward the start, and the active arrow mirrors.",
    code: rtlCode,
    children: (
      <ScriptedList
        dir="rtl"
        labels={{
          count: (done, total) => `${done} من ${total} مكتملة`,
        }}
        names={arabicLabels}
        title="المهام"
      />
    ),
  },
]
