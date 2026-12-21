import * as React from "react"
import {
  CalendarToday as CalendarTodayIcon,
  ChevronRight as ChevronRightIcon,
  Download as DownloadIcon,
  KeyboardArrowDown as KeyboardArrowDownIcon,
  Search as SearchIcon,
  Sync as SyncIcon,
} from "@nine-thirty-five/material-symbols-react/sharp/500"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { StatusDot, type StatusDotColor } from "@/components/ui/status-dot"
import {
  TableBody,
  TableCell,
  TableCellText,
  TableHead,
  TableHeader,
  TableRoot,
  TableRowElement,
} from "@/components/ui/table-elements"
import { TabsList, TabsRoot, TabsTrigger } from "@/components/ui/tabs"
import { Tag } from "@/components/ui/tag"
import { castPortrait } from "@/lib/portraits"
import { blockClass } from "../../shared/block"

export const meta = {
  summary:
    "Workspace settings on the audit log tab: filters, then an expandable event table whose open row shows the raw event.",
  components: ["Tabs", "Input", "Button", "Tag", "Table", "Avatar", "Dot"],
}

type AuditEvent = {
  id: string
  time: string
  actor: string
  system?: boolean
  portrait?: string
  action: string
  dot: StatusDotColor
  target: string
  detail: string[]
}

const events: AuditEvent[] = [
  {
    id: "e1",
    time: "Nov 3, 10:24",
    actor: "Menna Adel",
    portrait: "Menna Hassan",
    action: "api_key.created",
    dot: "success",
    target: "Finance exports",
    detail: [
      "{",
      '  "event": "api_key.created",',
      '  "actor": { "id": "usr_8KQ2", "email": "menna@banhalabs.com" },',
      '  "key": { "name": "Finance exports", "prefix": "mk_live_7Qx2" },',
      '  "scopes": ["questions:read", "dashboards:read", "metrics:read"],',
      '  "expires_at": "2027-02-01T00:00:00Z",',
      '  "user_agent": "Chrome 131 on macOS"',
      "}",
    ],
  },
  { id: "e2", time: "Nov 3, 09:58", actor: "dbt Cloud sync", system: true, action: "api_key.used", dot: "gray", target: "POST /v1/metrics", detail: [] },
  { id: "e3", time: "Nov 2, 17:40", actor: "Seif Mansour", portrait: "Seif Mahmoud", action: "api_key.scopes_changed", dot: "warning", target: "Airflow nightly", detail: [] },
  { id: "e4", time: "Nov 1, 08:12", actor: "Laila Hassan", portrait: "Laila Mansour", action: "api_key.revoked", dot: "danger", target: "Old Hex connector", detail: [] },
  { id: "e5", time: "Oct 30, 14:05", actor: "Staging tests", system: true, action: "api_key.denied", dot: "danger", target: "GET /v1/sources", detail: [] },
  { id: "e6", time: "Oct 29, 11:31", actor: "Menna Adel", portrait: "Menna Hassan", action: "api_key.created", dot: "success", target: "Airflow nightly", detail: [] },
]

function eventDetail(event: AuditEvent) {
  if (event.detail.length) return event.detail
  return ["{", `  "event": "${event.action}",`, `  "actor": "${event.actor}",`, `  "target": "${event.target}"`, "}"]
}

const headCell =
  "h-[44px] px-[var(--bh-space-xl-12)] text-start bh-text-body-sm-medium text-[var(--bh-content-subtle)]"
const cell = "h-[var(--bh-space-8xl-48)] px-[var(--bh-space-xl-12)] bh-text-body-sm-regular text-[var(--bh-content-default)]"

export function Screen() {
  const [tab, setTab] = React.useState("audit")
  const [open, setOpen] = React.useState<string | null>("e1")

  return (
    <div className={`${blockClass} flex flex-1 flex-col items-center bg-[var(--bh-bg-subtle)] py-[var(--bh-space-8xl-48)]`}>
      <main className="flex w-[1040px] flex-col gap-[var(--bh-space-3xl-16)] rounded-[var(--bh-radius-4xl-20)] border border-[var(--bh-border-default)] bg-[var(--bh-bg-default)] p-[var(--bh-space-6xl-32)] max-w-full @max-[640px]/block:p-4">
        <header className="flex flex-col gap-[var(--bh-space-xs-4)]">
          <h1 className="m-0 bh-text-heading-md-semibold text-[var(--bh-content-default)]">Settings</h1>
          <p className="m-0 bh-text-body-sm-regular text-[var(--bh-content-subtle)]">
            Manage your workspace, people and notifications.
          </p>
        </header>

        <TabsRoot onValueChange={setTab} value={tab}>
          <TabsList aria-label="Settings sections" size="md" variant="underline">
            <TabsTrigger value="general">General</TabsTrigger>
            <TabsTrigger value="members">Members</TabsTrigger>
            <TabsTrigger value="api">API keys</TabsTrigger>
            <TabsTrigger value="audit">Audit log</TabsTrigger>
            <TabsTrigger value="notifications">Notifications</TabsTrigger>
          </TabsList>
        </TabsRoot>

        <section aria-labelledby="audit-log-title" className="flex flex-col gap-[var(--bh-space-4xl-20)]">
          <div className="flex flex-col gap-[var(--bh-space-xs-4)]">
            <h2 className="m-0 bh-text-heading-xs-semibold text-[var(--bh-content-default)]" id="audit-log-title">
              Audit log
            </h2>
            <p className="m-0 bh-text-body-sm-regular text-[var(--bh-content-subtle)]">
              Every admin and data access action in this workspace. Kept for 365 days on the Business plan.
            </p>
          </div>

          <div className="flex items-center gap-[var(--bh-space-md-8)] flex-wrap">
            <Input
              aria-label="Search audit log"
              className="w-[300px] @max-[640px]/block:w-full max-w-full"
              hasLabel={false}
              leadingIcon={<SearchIcon aria-hidden="true" />}
              placeholder="Search events, targets, IPs"
              size="md"
              type="search"
            />
            <Button size="md" variant="secondary">
              Actor: Anyone
              <KeyboardArrowDownIcon aria-hidden="true" data-icon="inline-end" />
            </Button>
            <Tag closeLabel="Remove action filter" onClose={() => {}} showCloseButton size="lg">
              Action: api_key.*
            </Tag>
            <Button size="md" variant="secondary">
              <CalendarTodayIcon aria-hidden="true" data-icon="inline-start" />
              Oct 27 to Nov 3
            </Button>
            <span className="flex-1" />
            <Button size="md" variant="ghost">
              <DownloadIcon aria-hidden="true" data-icon="inline-start" />
              Export
            </Button>
          </div>

          <TableRoot aria-label="Audit log events" className="table-fixed @max-5xl/block:hidden">
            <TableHeader>
              <TableRowElement className="border-b border-[var(--bh-border-default)]">
                <TableHead className="w-[44px]">
                  <span className="sr-only">Details</span>
                </TableHead>
                <TableHead className={`${headCell} w-[170px]`}>Time</TableHead>
                <TableHead className={`${headCell} w-[220px]`}>Actor</TableHead>
                <TableHead className={`${headCell} w-[300px]`}>Action</TableHead>
                <TableHead className={headCell}>Target</TableHead>
              </TableRowElement>
            </TableHeader>
            <TableBody>
              {events.map((event) => {
                const expanded = open === event.id
                return (
                  <React.Fragment key={event.id}>
                    <TableRowElement
                      className={
                        expanded ? "bg-[var(--bh-bg-subtle)]" : "border-b border-[var(--bh-border-subtle)]"
                      }
                    >
                      <TableCell className="h-[var(--bh-space-8xl-48)] text-center">
                        <Button
                          aria-expanded={expanded}
                          aria-label={`${expanded ? "Hide" : "Show"} event detail for ${event.time}`}
                          onClick={() => setOpen(expanded ? null : event.id)}
                          size="icon-xs"
                          variant="ghost"
                        >
                          {expanded ? <KeyboardArrowDownIcon aria-hidden="true" /> : <ChevronRightIcon aria-hidden="true" />}
                        </Button>
                      </TableCell>
                      <TableCell className={cell}>
                        <TableCellText tone="subtle">{event.time}</TableCellText>
                      </TableCell>
                      <TableCell className={cell}>
                        <TableCellText
                          leading={
                            event.system ? (
                              <SyncIcon aria-hidden="true" className="size-[18px]" />
                            ) : (
                              <Avatar size="xs">
                                <AvatarImage alt="" src={castPortrait(event.portrait ?? event.actor)} />
                                <AvatarFallback size="xs">{event.actor[0]}</AvatarFallback>
                              </Avatar>
                            )
                          }
                          weight={event.system ? "regular" : "medium"}
                        >
                          {event.actor}
                        </TableCellText>
                      </TableCell>
                      <TableCell className={cell}>
                        <TableCellText leading={<StatusDot color={event.dot} size="sm" />}>{event.action}</TableCellText>
                      </TableCell>
                      <TableCell className={cell}>
                        <TableCellText>{event.target}</TableCellText>
                      </TableCell>
                    </TableRowElement>
                    {expanded ? (
                      <TableRowElement className="border-b border-[var(--bh-border-subtle)] bg-[var(--bh-bg-subtle)]">
                        <TableCell className="pb-[var(--bh-space-4xl-20)] pe-[var(--bh-space-5xl-24)] ps-[var(--bh-space-8xl-48)]" colSpan={5}>
                          <div className="flex flex-col gap-[var(--bh-space-md-8)]">
                            <p className="m-0 bh-text-body-sm-medium text-[var(--bh-content-default)]">Event detail</p>
                            <pre className="m-0 flex flex-col gap-[var(--bh-space-xxs-2)] rounded-[var(--bh-radius-xl-10)] border border-[var(--bh-border-default)] bg-[var(--bh-bg-default)] p-[var(--bh-space-3xl-16)] font-[inherit] whitespace-pre bh-text-body-xs-regular text-[var(--bh-content-success-strong)] @max-5xl/block:whitespace-pre-wrap @max-5xl/block:[overflow-wrap:anywhere]">
                              {eventDetail(event).map((line, index) => (
                                <span key={index}>{line}</span>
                              ))}
                            </pre>
                          </div>
                        </TableCell>
                      </TableRowElement>
                    ) : null}
                  </React.Fragment>
                )
              })}
            </TableBody>
          </TableRoot>
          <ul className="m-0 list-none divide-y divide-[var(--bh-border-subtle)] p-0 @min-5xl/block:hidden">
            {events.map((event) => (
              <li key={event.id} className="py-3">
                <button
                  type="button"
                  aria-expanded={open === event.id}
                  className="flex w-full items-center gap-3 text-start"
                  onClick={() => setOpen(open === event.id ? null : event.id)}
                >
                  <StatusDot color={event.dot} size="sm" />
                  <span className="grid min-w-0 flex-1 gap-1 [overflow-wrap:anywhere]">
                    <span className="bh-text-body-sm-medium">{event.action}</span>
                    <span className="bh-text-body-xs-regular text-[var(--bh-content-subtle)]">{event.actor} · {event.time}</span>
                  </span>
                  <KeyboardArrowDownIcon className={`size-[18px] text-[var(--bh-content-muted)] ${open === event.id ? "rotate-180" : ""}`} />
                </button>
                {open === event.id && (
                  <div className="mt-3 rounded-lg bg-[var(--bh-bg-subtle)] p-3 bh-text-body-xs-regular [overflow-wrap:anywhere]">
                    <p className="mb-2 font-medium">{event.target}</p>
                    <pre className="whitespace-pre-wrap">{eventDetail(event).join("\n")}</pre>
                  </div>
                )}
              </li>
            ))}
          </ul>
        </section>
      </main>
    </div>
  )
}
