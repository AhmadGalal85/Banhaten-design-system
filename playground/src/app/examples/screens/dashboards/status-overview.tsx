import * as React from "react"
import {
  Build as BuildIcon,
  DockToRight as DockToRightIcon,
  GridView as GridViewIcon,
  InsertChart as InsertChartIcon,
  KeyboardArrowDown as KeyboardArrowDownIcon,
  LocationOn as LocationOnIcon,
  MoreHoriz as MoreHorizIcon,
  Notifications as NotificationsIcon,
  Search as SearchIcon,
  SmartToy as SmartToyIcon,
  StarsTwo as StarsIcon,
  Verified as VerifiedIcon,
  VitalSigns as VitalSignsIcon,
  Warning as WarningIcon,
  WebAsset as WebAssetIcon,
} from "@nine-thirty-five/material-symbols-react/sharp/500"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ButtonGroup, ButtonGroupItem } from "@/components/ui/button-group"
import { ActivityHeatmap, type ActivityHeatmapItem } from "@/components/ui/expanded/ActivityHeatmap"
import { Breadcrumbs } from "@/components/ui/expanded/Breadcrumbs"
import { Kbd } from "@/components/ui/kbd"
import {
  SidebarBody,
  SidebarFooter,
  SidebarFooterUser,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"
import { StatusDot } from "@/components/ui/status-dot"
import { castPortrait } from "@/lib/portraits"
import { ResponsiveShell } from "../../shared/responsive-shell"
import { WorkspaceSidebar } from "../../shared/workspace-sidebar"

export const meta = {
  summary:
    "A status page's home: a year of incidents and maintenance on a heatmap, the event that needs attention, scheduled windows and what was resolved this week.",
  components: [
    "Sidebar",
    "Breadcrumbs",
    "Kbd",
    "Button Group",
    "Activity heatmap",
    "Badge",
    "Button",
    "Avatar",
    "Status dot",
  ],
}

type NavItem = { label: string; icon: React.ReactNode; active?: boolean; support?: string; dot?: "success" | "warning" }

const navGroups: { label?: string; items: NavItem[] }[] = [
  {
    items: [
      { label: "Search", icon: <SearchIcon />, support: "⌘K" },
      { label: "Overview", icon: <GridViewIcon />, active: true },
    ],
  },
  {
    label: "Monitor",
    items: [
      { label: "Monitors", icon: <VitalSignsIcon />, dot: "success" },
      { label: "Maintenance windows", icon: <BuildIcon /> },
      { label: "Notifications", icon: <NotificationsIcon /> },
      { label: "Private locations", icon: <LocationOnIcon /> },
    ],
  },
  {
    label: "Communicate",
    items: [
      { label: "Incidents", icon: <WarningIcon />, support: "New" },
      { label: "Status pages", icon: <WebAssetIcon />, dot: "warning" },
    ],
  },
  {
    label: "Report",
    items: [
      { label: "SLAs", icon: <VerifiedIcon /> },
      { label: "Insights", icon: <InsertChartIcon />, support: "Soon" },
    ],
  },
  {
    label: "AI",
    items: [
      { label: "Assistant", icon: <StarsIcon /> },
      { label: "Agents", icon: <SmartToyIcon /> },
    ],
  },
]

const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov"]

// Week:day cells from the Figma heatmap. Level 1 Low, 2 Mid, 3 High, 4 Upcoming.
const marked: Record<string, ActivityHeatmapItem["level"]> = {
  "25:6": 2,
  "27:0": 3,
  "29:0": 2,
  "29:3": 1,
  "30:5": 3,
  "31:1": 1,
  "33:5": 1,
  "35:2": 1,
  "36:3": 2,
  "37:1": 3,
  "40:2": 3,
  "40:5": 3,
  "48:3": 3,
  "51:2": 4,
  "51:4": 4,
  "51:5": 4,
  "52:3": 4,
  "52:4": 4,
  "52:5": 4,
  "52:6": 4,
}

const heatmapItems: ActivityHeatmapItem[] = Array.from({ length: 53 * 7 }, (_, index) => {
  const key = `${Math.floor(index / 7)}:${index % 7}`
  return { id: key, level: marked[key] ?? 0 }
})

const heatmapStyle = {
  "--activity-heatmap-cell-size": "calc((100cqw - 52 * var(--activity-heatmap-gap)) / 53)",
  "--activity-heatmap-gap": "clamp(1px, 0.25cqw, 2px)",
  "--activity-heatmap-level-0": "var(--bh-bg-muted)",
  "--activity-heatmap-level-1": "var(--bh-bg-accent-amber-soft)",
  "--activity-heatmap-level-2": "var(--bh-bg-accent-amber-default)",
  "--activity-heatmap-level-3": "var(--bh-bg-danger-default)",
  "--activity-heatmap-level-4": "var(--bh-bg-accent-blue-soft)",
  "--activity-heatmap-radius": "var(--bh-radius-xs-2)",
} as React.CSSProperties

const legend = [
  { label: "Low", color: "bg-[var(--bh-bg-accent-amber-soft)]" },
  { label: "Mid", color: "bg-[var(--bh-bg-accent-amber-default)]" },
  { label: "High", color: "bg-[var(--bh-bg-danger-default)]" },
  { label: "Unrated", color: "bg-[var(--bh-bg-neutral-medium)]" },
  { label: "Maintenance", color: "bg-[var(--bh-bg-accent-blue-default)]" },
  { label: "Upcoming", color: "bg-[var(--bh-bg-accent-blue-soft)]" },
]

type Kind = "Report" | "Window" | "Maintenance" | "Incident" | "Downtime"

const kindColor: Record<Kind, "neutral" | "blue" | "amber" | "danger"> = {
  Downtime: "danger",
  Incident: "amber",
  Maintenance: "blue",
  Report: "neutral",
  Window: "blue",
}

type Event = {
  date: string
  kind: Kind
  title: string
  detail: string
  duration: string
  person?: string
  actions?: string[]
}

const attention: Event[] = [
  {
    date: "Nov 14",
    kind: "Report",
    title: "Search results are stale",
    detail: "identified · untriaged · 2 updates · Search",
    duration: "20h 3m",
    actions: ["Add update", "Resolve"],
  },
]

const scheduled: Event[] = [
  {
    date: "Wed 18",
    kind: "Window",
    title: "Another db upgrade",
    detail: "in 2d 22h · Pause checks · API, Website",
    duration: "1h",
    person: "Seif Mahmoud",
    actions: ["Edit"],
  },
  {
    date: "Fri 20",
    kind: "Maintenance",
    title: "Database failover drill",
    detail: "21:06 – 22:36 · in 5d 6h",
    duration: "1h 30m",
    actions: ["Edit"],
  },
]

const resolved: Event[] = [
  { date: "12:50", kind: "Window", title: "Testing now", detail: "12:50 – 13:50 · Pause checks · Website, Checkout", duration: "1h", person: "Malek Adel" },
  { date: "Nov 14", kind: "Window", title: "DB upgrade", detail: "21:37 – 21:38 · Pause checks · API", duration: "20s", person: "Salma Nabil" },
  { date: "Nov 14", kind: "Incident", title: "Search results are stale", detail: "resolution met in 3h 3m · 17:46 – 21:09 · postmortem pending", duration: "3h 23m", person: "Wesam Tarek" },
  { date: "Nov 14", kind: "Incident", title: "Webhook deliveries delayed", detail: "response met 1h 32m late · 18:31 – 21:09 · postmortem pending", duration: "2h 37m" },
  { date: "Nov 11", kind: "Downtime", title: "API", detail: "21:06 – 21:15", duration: "9m" },
]

function StatusSidebar() {
  return (
    <WorkspaceSidebar label="Banha Status">
      <SidebarBody>
        {navGroups.map((group, index) => (
          <SidebarGroup key={group.label ?? index} className={group.label ? "pt-[var(--bh-space-3xl-16)] pb-0" : "py-0"}>
            {group.label && <SidebarGroupLabel>{group.label}</SidebarGroupLabel>}
            <SidebarMenu>
              {group.items.map((item) => (
                <SidebarMenuItem key={item.label}>
                  <SidebarMenuButton
                    active={item.active}
                    badge={item.dot ? <StatusDot color={item.dot} size="sm" /> : undefined}
                    icon={item.icon}
                    supportText={item.support}
                  >
                    {item.label}
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroup>
        ))}
      </SidebarBody>
      <SidebarFooter>
        <SidebarFooterUser
          avatar={
            <Avatar aria-label="Ahmed Galal" className="size-full" size="sm">
              <AvatarImage alt="" src={castPortrait("Ahmed Galal")} />
              <AvatarFallback size="sm">AG</AvatarFallback>
            </Avatar>
          }
          name="Ahmed Galal"
          supportText="ahmed@ahmedgalal.com"
        />
      </SidebarFooter>
    </WorkspaceSidebar>
  )
}

function EventList({ events, footer }: { events: Event[]; footer?: React.ReactNode }) {
  return (
    <ul className="m-0 flex list-none flex-col overflow-hidden rounded-[var(--bh-radius-xl-10)] border border-[var(--bh-border-default)] p-0">
      {events.map((event) => (
        <li
          key={`${event.date}-${event.title}`}
          className={`flex items-center gap-[var(--bh-space-xl-12)] border-b border-[var(--bh-border-subtle)] px-[var(--bh-space-3xl-16)] py-[var(--bh-space-md-8)] ${event.actions ? "min-h-[49px]" : "min-h-[45px]"} flex-wrap @max-[640px]/block:gap-2`}
        >
          <span className="w-[56px] shrink-0 bh-text-body-2xs-regular text-[var(--bh-content-subtle)]">{event.date}</span>
          <span className="flex w-[120px] shrink-0 items-center @max-md/block:w-auto">
            <Badge badgeStyle="light" color={kindColor[event.kind]} size="sm" type="dot">
              {event.kind}
            </Badge>
          </span>
          <span className="shrink-0 bh-text-body-xs-semibold text-[var(--bh-content-default)] @max-5xl/block:w-full @max-5xl/block:shrink">{event.title}</span>
          <span className="min-w-0 flex-1 truncate bh-text-body-2xs-regular text-[var(--bh-content-subtle)] @max-5xl/block:basis-full @max-5xl/block:whitespace-normal">
            {event.detail}
          </span>
          {event.actions?.map((action) => (
            <Button key={action} size="sm" variant="secondary">
              {action}
            </Button>
          ))}
          {event.person && (
            <Avatar aria-label={event.person} size="sm">
              <AvatarImage alt="" src={castPortrait(event.person)} />
            </Avatar>
          )}
          <span className="shrink-0 text-end bh-text-body-2xs-regular text-[var(--bh-content-subtle)]">
            {event.duration}
          </span>
          <Button aria-label={`More for ${event.title}`} size="icon-xs" variant="ghost">
            <MoreHorizIcon aria-hidden="true" />
          </Button>
        </li>
      ))}
      {footer}
    </ul>
  )
}

function SectionHeading({ title, count, note }: { title: string; count: number; note?: string }) {
  return (
    <div className="flex items-center gap-[var(--bh-space-md-8)]">
      <h2 className="m-0 bh-text-body-xs-medium text-[var(--bh-content-default)]">{title}</h2>
      <span className="bh-text-body-2xs-regular text-[var(--bh-content-subtle)]">{count}</span>
      <span className="flex-1" />
      {note && <span className="bh-text-body-2xs-regular text-[var(--bh-content-subtle)]">{note}</span>}
    </div>
  )
}

export function Screen() {
  return (
    <ResponsiveShell sidebar={<StatusSidebar />} className="overflow-hidden rounded-[var(--bh-radius-4xl-20)] border border-[var(--bh-border-default)] bg-[var(--bh-bg-subtle)]">
      <SidebarInset className="flex min-w-0 flex-1 flex-col bg-[var(--bh-bg-subtle)] py-[var(--bh-space-md-8)] pe-[var(--bh-space-md-8)]">
        <div className="flex flex-1 flex-col overflow-hidden rounded-[var(--bh-radius-2xl-12)] border border-[var(--bh-border-default)] bg-[var(--bh-bg-default)]">
          <div className="flex items-center gap-[var(--bh-space-md-8)] border-b border-[var(--bh-border-subtle)] px-[var(--bh-space-3xl-16)] py-[var(--bh-space-xl-12)] flex-wrap">
            <DockToRightIcon aria-hidden="true" className="size-[18px] text-[var(--bh-content-subtle)]" />
            <Breadcrumbs items={[{ label: "Overview", current: true }]} separator="chevron" size="sm" />
            <span className="flex-1" />
            <span className="bh-text-body-xs-regular text-[var(--bh-content-subtle)]">Feedback</span>
            <Kbd>F</Kbd>
          </div>

          <main className="flex flex-1 justify-center py-[var(--bh-space-6xl-32)] min-w-0">
            <div className="flex w-[920px] flex-col gap-[var(--bh-space-6xl-32)] max-w-full @max-6xl/block:px-6 @max-[640px]/block:px-4">
              <div className="flex items-start gap-[var(--bh-space-3xl-16)] flex-wrap">
                <div className="flex flex-1 flex-col gap-[var(--bh-space-xs-4)] min-w-[205px]">
                  <h1 className="m-0 bh-text-heading-sm-medium text-[var(--bh-content-default)]">Overview</h1>
                  <p className="m-0 bh-text-body-xs-regular text-[var(--bh-content-subtle)]">
                    Sunday, Nov 15 · 1 event needs your attention
                  </p>
                </div>
                <ButtonGroup aria-label="Create status report" size="md">
                  <ButtonGroupItem>Create status report</ButtonGroupItem>
                  <ButtonGroupItem aria-label="More report types">
                    <KeyboardArrowDownIcon aria-hidden="true" />
                  </ButtonGroupItem>
                </ButtonGroup>
              </div>

              <section aria-label="Last 12 months" className="flex flex-col gap-[var(--bh-space-md-8)]">
                <p className="m-0 text-end bh-text-body-2xs-regular text-[var(--bh-content-subtle)]">
                  Last 12 months · next 1 week
                </p>
                <div className="@container">
                  <div className="min-w-0">
                    <div className="flex justify-between px-[var(--bh-space-6xl-32)] @max-lg/block:px-1 @max-lg/block:[&>span:nth-child(even)]:hidden bh-text-body-2xs-regular text-[var(--bh-content-subtle)]">
                      {months.map((month) => (
                        <span key={month}>{month}</span>
                      ))}
                    </div>
                    <ActivityHeatmap
                      ariaLabel="Incidents and maintenance over the last 12 months"
                      className="w-full"
                      style={heatmapStyle}
                      items={heatmapItems}
                    />
                  </div>
                </div>
                <ul className="m-0 flex list-none gap-[var(--bh-space-xl-12)] p-0 flex-wrap">
                  {legend.map((entry) => (
                    <li
                      key={entry.label}
                      className="flex items-center gap-[var(--bh-space-xs-4)] bh-text-body-2xs-regular text-[var(--bh-content-subtle)]"
                    >
                      <span aria-hidden="true" className={`size-[10px] rounded-[var(--bh-radius-xs-2)] ${entry.color}`} />
                      {entry.label}
                    </li>
                  ))}
                </ul>
              </section>

              <section aria-label="Needs attention" className="flex flex-col gap-[var(--bh-space-md-8)]">
                <SectionHeading count={1} note="Stays here until resolved" title="Needs attention" />
                <EventList events={attention} />
              </section>

              <section aria-label="Scheduled" className="flex flex-col gap-[var(--bh-space-md-8)]">
                <SectionHeading count={2} title="Scheduled" />
                <EventList events={scheduled} />
              </section>

              <section aria-label="Resolved" className="flex flex-col gap-[var(--bh-space-md-8)]">
                <SectionHeading count={5} note="Last 7 days" title="Resolved" />
                <EventList
                  events={resolved}
                  footer={
                    <li className="flex justify-center py-[var(--bh-space-xs-4)]">
                      <Button size="sm" variant="ghost">
                        Show older
                      </Button>
                    </li>
                  }
                />
              </section>
            </div>
          </main>
        </div>
      </SidebarInset>
    </ResponsiveShell>
  )
}
