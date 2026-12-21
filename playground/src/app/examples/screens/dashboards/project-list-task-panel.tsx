import * as React from "react"
import {
  Add as AddIcon,
  BarChart as BarChartIcon,
  CalendarMonth as CalendarMonthIcon,
  Circle as CircleIcon,
  Contrast as ContrastIcon,
  FolderData as FolderDataIcon,
  KeyboardArrowDown as KeyboardArrowDownIcon,
  List as ListIcon,
  Pending as PendingIcon,
  Sort as SortIcon,
  ViewKanban as ViewKanbanIcon,
} from "@nine-thirty-five/material-symbols-react/sharp/500"
import { Error as ErrorFilledIcon } from "@nine-thirty-five/material-symbols-react/sharp/500/filled"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { CheckboxField } from "@/components/ui/checkbox"
import { ActivityFeed } from "@/components/ui/expanded/ActivityFeed"
import { Breadcrumbs } from "@/components/ui/expanded/Breadcrumbs"
import { Item, ItemMedia } from "@/components/ui/item"
import { Progress } from "@/components/ui/progress"
import {
  Slideout,
  SlideoutBody,
  SlideoutContent,
  SlideoutHeader,
  SlideoutTitle,
} from "@/components/ui/slideout"
import { TabsList, TabsRoot, TabsTrigger } from "@/components/ui/tabs"
import { castPortrait } from "@/lib/portraits"
import { blockClass } from "../../shared/block"

export const meta = {
  summary:
    "A project's task list grouped by status, with the selected task open in a floating slideout: properties, subtasks and activity.",
  components: [
    "Breadcrumbs",
    "Item",
    "Badge",
    "Progress",
    "Tabs",
    "Button",
    "Slideout",
    "Avatar",
    "Checkbox",
    "Activity feed",
  ],
}

type Task = { id: string; title: string; urgent?: boolean }
type Group = { name: string; icon: React.ReactNode; tasks: Task[]; canAdd?: boolean }

// Status icons carry their status colour; the Figma rows use raw icons, so these stay plain icons too.
const statusIcon = {
  backlog: <CircleIcon aria-hidden="true" className="size-[var(--bh-space-3xl-16)] text-[var(--bh-content-subtle)]" />,
  progress: <ContrastIcon aria-hidden="true" className="size-[var(--bh-space-3xl-16)] text-[var(--bh-content-brand-default)]" />,
  review: <PendingIcon aria-hidden="true" className="size-[var(--bh-space-3xl-16)] text-[var(--bh-content-warning-default)]" />,
}

const groups: (Group & { key: keyof typeof statusIcon })[] = [
  {
    key: "progress",
    name: "In progress",
    icon: statusIcon.progress,
    canAdd: true,
    tasks: [
      { id: "DAT-118", title: "Rebuild churn dashboard with weekly cohorts" },
      { id: "DAT-131", title: "Weekly exec digest workflow" },
      { id: "DAT-127", title: "Model trial to paid funnel" },
      { id: "DAT-140", title: "BigQuery cost alert over $500 a day", urgent: true },
    ],
  },
  {
    key: "review",
    name: "Review",
    icon: statusIcon.review,
    tasks: [
      { id: "DAT-109", title: "Revenue by region report for finance" },
      { id: "DAT-122", title: "Freshness checks for dbt models" },
      { id: "DAT-136", title: "Document net revenue edge cases" },
    ],
  },
  {
    key: "backlog",
    name: "Backlog",
    icon: statusIcon.backlog,
    tasks: [
      { id: "DAT-142", title: "Define net revenue metric" },
      { id: "DAT-145", title: "Backfill Snowflake events for Q3", urgent: true },
      { id: "DAT-147", title: "Audit PII columns in Postgres" },
    ],
  },
]

const groupCounts: Record<string, number> = { Backlog: 6, "In progress": 4, Review: 3 }

const priorityIcon = (urgent?: boolean) =>
  urgent ? (
    <ErrorFilledIcon aria-label="Urgent" className="size-[var(--bh-space-3xl-16)] text-[var(--bh-content-warning-default)]" />
  ) : (
    <BarChartIcon aria-label="Normal priority" className="size-[var(--bh-space-3xl-16)] text-[var(--bh-content-subtle)]" />
  )

const subtasks = [
  { label: "Export Jul to Sep partitions from S3", done: true, owner: "Seif Mahmoud" },
  { label: "Create staging table with the new schema", done: true, owner: "Laila Mansour" },
  { label: "Replay events in daily batches", done: false, owner: "Seif Mahmoud", running: true },
  { label: "Reconcile row counts against the source", done: false, owner: "Farida Mostafa" },
  { label: "Swap staging into analytics_prod.events", done: false },
]

function PersonAvatar({ name }: { name: string }) {
  return (
    <Avatar aria-label={name} size="xs">
      <AvatarImage alt="" src={castPortrait(name)} />
      <AvatarFallback size="xs">{name[0]}</AvatarFallback>
    </Avatar>
  )
}

const propertyLabel = "w-[120px] shrink-0 bh-text-body-sm-regular text-[var(--bh-content-subtle)]"
const propertyValue = "bh-text-body-sm-regular text-[var(--bh-content-default)]"
const tabLabel = "inline-flex items-center gap-[var(--bh-space-md-8)]"
const tabIcon = "size-[18px]"

export function Screen() {
  const [container, setContainer] = React.useState<HTMLDivElement | null>(null)
  const [open, setOpen] = React.useState(true)
  const [view, setView] = React.useState("list")
  const [done, setDone] = React.useState(() => subtasks.map((task) => task.done))

  return (
    <div className={`${blockClass} relative flex min-h-[1024px] flex-1 flex-col bg-[var(--bh-bg-default)] [contain:layout]`} ref={setContainer}>
      <div className="border-b border-[var(--bh-border-subtle)] px-[var(--bh-space-6xl-32)] py-[var(--bh-space-xl-12)] @max-md/block:px-4">
        <Breadcrumbs
          items={[{ label: "Projects" }, { label: "Q4 data platform", current: true }]}
          separator="chevron"
        />
      </div>

      <main className="flex flex-col gap-[var(--bh-space-5xl-24)] px-[var(--bh-space-6xl-32)] py-[var(--bh-space-5xl-24)] @max-[640px]/block:p-4">
        <header className="flex flex-col gap-[var(--bh-space-xl-12)]">
          <div className="flex items-center gap-[var(--bh-space-xl-12)] flex-wrap">
            {/* ItemMedia only takes its size from an Item, so a padding-free Item hosts the tile. */}
            <Item className="p-0" size="md">
              <ItemMedia variant="tile">
                <FolderDataIcon aria-hidden="true" />
              </ItemMedia>
            </Item>
            <h1 className="m-0 bh-text-heading-md-semibold text-[var(--bh-content-default)]">Q4 data platform</h1>
            <Badge badgeStyle="light" color="green" size="sm" type="dot">
              On track
            </Badge>
          </div>
          <p className="m-0 bh-text-body-sm-regular text-[var(--bh-content-subtle)]">
            Warehouse backfills, the metrics layer and the dashboards that depend on them.
          </p>
          <div className="flex items-center gap-[var(--bh-space-xl-12)] flex-wrap">
            <Progress aria-label="Project progress" className="w-[176px]" labelPosition="none" size="sm" tone="green" value={60} />
            <span className="bh-text-body-sm-semibold text-[var(--bh-content-default)]">62%</span>
            <span className="bh-text-body-sm-regular text-[var(--bh-content-subtle)]">24 of 39 tasks</span>
          </div>
        </header>

        <TabsRoot onValueChange={setView} value={view}>
          <TabsList aria-label="Project views" size="md" variant="underline">
            <TabsTrigger value="board">
              <span className={tabLabel}>
                <ViewKanbanIcon aria-hidden="true" className={tabIcon} />
                Board
              </span>
            </TabsTrigger>
            <TabsTrigger value="list">
              <span className={tabLabel}>
                <ListIcon aria-hidden="true" className={tabIcon} />
                List
              </span>
            </TabsTrigger>
            <TabsTrigger value="timeline">
              <span className={tabLabel}>
                <SortIcon aria-hidden="true" className={tabIcon} />
                Timeline
              </span>
            </TabsTrigger>
            <TabsTrigger value="calendar">
              <span className={tabLabel}>
                <CalendarMonthIcon aria-hidden="true" className={tabIcon} />
                Calendar
              </span>
            </TabsTrigger>
          </TabsList>
        </TabsRoot>

        <div className="flex items-center gap-[var(--bh-space-md-8)] flex-wrap">
          {["Assignee", "Label", "Priority", "Due date"].map((name) => (
            <Button key={name} size="sm" variant="secondary">
              <AddIcon aria-hidden="true" data-icon="inline-start" />
              {name}
            </Button>
          ))}
        </div>

        <div className="flex flex-col gap-[var(--bh-space-3xl-16)]">
          {groups.map((group) => (
            <section aria-label={group.name} className="flex flex-col" key={group.name}>
              <div className="flex items-center gap-[var(--bh-space-md-8)] rounded-[var(--bh-radius-lg-8)] border border-[var(--bh-border-default)] bg-[var(--bh-bg-subtle)] px-[var(--bh-space-xl-12)] py-[var(--bh-space-md-8)]">
                <KeyboardArrowDownIcon aria-hidden="true" className="size-[18px] text-[var(--bh-content-subtle)]" />
                {group.icon}
                <h2 className="m-0 bh-text-body-sm-medium text-[var(--bh-content-default)]">{group.name}</h2>
                <span className="bh-text-body-sm-regular text-[var(--bh-content-subtle)]">{groupCounts[group.name]}</span>
              </div>
              {group.tasks.map((task) => (
                <div
                  className={`flex flex-wrap items-center gap-[var(--bh-space-xl-12)] border-b border-[var(--bh-border-subtle)] px-[var(--bh-space-3xl-16)] py-[var(--bh-space-xl-12)] ${
                    open && task.id === "DAT-145" ? "bg-[var(--bh-bg-subtle)]" : ""
                  }`}
                  key={task.id}
                  onClick={() => task.id === "DAT-145" && setOpen(true)}
                >
                  {priorityIcon(task.urgent)}
                  <span className="w-[64px] bh-text-body-2xs-regular text-[var(--bh-content-subtle)]">{task.id}</span>
                  {group.icon}
                  <span className="bh-text-body-sm-medium text-[var(--bh-content-default)] @max-md/block:w-full">{task.title}</span>
                </div>
              ))}
              {group.canAdd ? (
                <div className="px-[var(--bh-space-md-8)] py-[var(--bh-space-xs-4)]">
                  <Button size="sm" variant="ghost">
                    <AddIcon aria-hidden="true" data-icon="inline-start" />
                    Add task
                  </Button>
                </div>
              ) : null}
            </section>
          ))}
        </div>
      </main>

      {/* Figma "Backdrop" frame; the slideout runs non-modal so it stays inside the example frame. */}
      {open ? <div aria-hidden="true" className="absolute inset-0 bg-[var(--bh-bg-backdrop)]" /> : null}

      {container ? (
        <Slideout modal={false} onOpenChange={setOpen} open={open}>
          <SlideoutContent
            aria-describedby={undefined}
            container={container}
            onInteractOutside={(event) => event.preventDefault()}
            onOpenAutoFocus={(event) => event.preventDefault()}
            size="lg"
          >
            <SlideoutHeader>
              <SlideoutTitle>Backfill Snowflake events for Q3</SlideoutTitle>
            </SlideoutHeader>
            <SlideoutBody className="gap-[var(--bh-space-5xl-24)]">
              <p className="m-0 bh-text-body-2xs-regular text-[var(--bh-content-subtle)]">DAT-145 · in Q4 data platform</p>

              <dl className="m-0 flex flex-col gap-[var(--bh-space-md-8)]">
                <div className="flex min-h-[28px] flex-wrap items-center gap-[var(--bh-space-xl-12)]">
                  <dt className={propertyLabel}>Status</dt>
                  <dd className="m-0 flex items-center gap-[var(--bh-space-xl-12)]">
                    {statusIcon.backlog}
                    <span className={propertyValue}>Backlog</span>
                  </dd>
                </div>
                <div className="flex min-h-[28px] flex-wrap items-center gap-[var(--bh-space-xl-12)]">
                  <dt className={propertyLabel}>Priority</dt>
                  <dd className="m-0 flex items-center gap-[var(--bh-space-xl-12)]">
                    {priorityIcon(true)}
                    <span className={propertyValue}>Urgent</span>
                  </dd>
                </div>
                <div className="flex min-h-[28px] flex-wrap items-center gap-[var(--bh-space-xl-12)]">
                  <dt className={propertyLabel}>Assignee</dt>
                  <dd className="m-0 flex items-center gap-[var(--bh-space-xl-12)]">
                    <PersonAvatar name="Seif Mahmoud" />
                    <span className={propertyValue}>Seif Mansour</span>
                  </dd>
                </div>
                <div className="flex min-h-[28px] flex-wrap items-center gap-[var(--bh-space-xl-12)]">
                  <dt className={propertyLabel}>Labels</dt>
                  <dd className="m-0 flex items-center gap-[var(--bh-space-xl-12)]">
                    <Badge badgeStyle="light" color="green" size="sm">
                      Pipeline
                    </Badge>
                    <Badge badgeStyle="light" color="neutral" size="sm">
                      Backfill
                    </Badge>
                  </dd>
                </div>
                <div className="flex min-h-[28px] flex-wrap items-center gap-[var(--bh-space-xl-12)]">
                  <dt className={propertyLabel}>Due date</dt>
                  <dd className="m-0 flex items-center gap-[var(--bh-space-xl-12)]">
                    <span className={propertyValue}>Nov 18</span>
                    <span className="bh-text-body-sm-regular text-[var(--bh-content-subtle)]">in 15 days</span>
                  </dd>
                </div>
                <div className="flex min-h-[28px] flex-wrap items-center gap-[var(--bh-space-xl-12)]">
                  <dt className={propertyLabel}>Blocks</dt>
                  <dd className="m-0 flex items-center gap-[var(--bh-space-xl-12)]">
                    <span className="bh-text-body-2xs-regular text-[var(--bh-content-subtle)]">DAT-142</span>
                    <span className={propertyValue}>Define net revenue metric</span>
                  </dd>
                </div>
              </dl>

              <section className="flex flex-col gap-[var(--bh-space-md-8)]">
                <h3 className="m-0 bh-text-body-sm-semibold text-[var(--bh-content-default)]">Description</h3>
                <p className="m-0 bh-text-body-sm-regular text-[var(--bh-content-subtle)]">
                  Replay raw events from the S3 archive into analytics_prod.events for Jul 1 to Sep 30. The metrics
                  layer reads Q3 revenue from this table, so net revenue stays blocked until row counts match the source.
                </p>
              </section>

              <section className="flex flex-col gap-[var(--bh-space-xs-4)]">
                <div className="flex items-center gap-[var(--bh-space-md-8)] flex-wrap">
                  <h3 className="m-0 bh-text-body-sm-semibold text-[var(--bh-content-default)]">Subtasks</h3>
                  <span className="flex-1 bh-text-body-sm-regular text-[var(--bh-content-subtle)]">
                    {done.filter(Boolean).length} of {subtasks.length}
                  </span>
                  <Progress
                    aria-label="Subtasks done"
                    className="w-[104px] max-w-full"
                    labelPosition="none"
                    size="sm"
                    tone="green"
                    value={(done.filter(Boolean).length / subtasks.length) * 100}
                  />
                </div>
                <div className="flex flex-col">
                  {subtasks.map((task, index) => (
                    <div
                      className="flex items-center gap-[var(--bh-space-md-8)] border-b border-[var(--bh-border-subtle)] py-[var(--bh-space-md-8)]"
                      key={task.label}
                    >
                      <CheckboxField
                        checked={done[index]}
                        className="min-w-0 flex-1"
                        label={task.label}
                        onCheckedChange={(checked) =>
                          setDone((current) => current.map((value, i) => (i === index ? checked === true : value)))
                        }
                      />
                      {task.running ? (
                        <Badge badgeStyle="light" color="blue" size="sm">
                          Running
                        </Badge>
                      ) : null}
                      {task.owner ? <PersonAvatar name={task.owner} /> : null}
                    </div>
                  ))}
                </div>
                <div>
                  <Button size="sm" variant="ghost">
                    <AddIcon aria-hidden="true" data-icon="inline-start" />
                    Add subtask
                  </Button>
                </div>
              </section>

              <section className="flex flex-col gap-[var(--bh-space-xl-12)]">
                <h3 className="m-0 bh-text-body-sm-semibold text-[var(--bh-content-default)]">Activity</h3>
                <ActivityFeed
                  ariaLabel="Task activity"
                  items={[
                    {
                      avatarSrc: castPortrait("Laila Mansour"),
                      caption:
                        "September is 4% short after the first pass. Looks like late events from the mobile SDK, I will rerun with a 72 hour window.",
                      hasActionButtons: false,
                      hasLink: false,
                      hasStatus: false,
                      hasTimestamp: false,
                      label: "Laila Hassan",
                      supportText: "commented · 2h",
                    },
                    {
                      avatarSrc: castPortrait("Seif Mahmoud"),
                      hasActionButtons: false,
                      hasCaption: false,
                      hasLink: false,
                      hasStatus: false,
                      hasTimestamp: false,
                      label: "Seif Mansour",
                      supportText: "set priority to Urgent · Yesterday",
                    },
                    {
                      avatarSrc: castPortrait("Farida Mostafa"),
                      hasActionButtons: false,
                      hasCaption: false,
                      hasLink: false,
                      hasStatus: false,
                      hasTimestamp: false,
                      label: "Farida Nabil",
                      showLine: false,
                      showPaddingBottom: false,
                      supportText: "created the task from Q3 revenue gaps · Oct 28",
                    },
                  ]}
                />
              </section>
            </SlideoutBody>
          </SlideoutContent>
        </Slideout>
      ) : null}
    </div>
  )
}
