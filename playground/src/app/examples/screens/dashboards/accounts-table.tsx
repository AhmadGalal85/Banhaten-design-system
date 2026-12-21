import * as React from "react"
import {
  Add as AddIcon,
  BarChart as BarChartIcon,
  Bolt as BoltIcon,
  Chat as ChatIcon,
  Description as DescriptionIcon,
  GridView as GridViewIcon,
  KeyboardArrowDown as KeyboardArrowDownIcon,
  MenuBook as MenuBookIcon,
  MoreHoriz as MoreHorizIcon,
  StickyNoteTwo as StickyNoteIcon,
  Table as TableIcon,
  TrendingUp as TrendingUpIcon,
  ViewKanban as ViewKanbanIcon,
  Widgets as WidgetsIcon,
} from "@nine-thirty-five/material-symbols-react/sharp/500"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Divider } from "@/components/ui/divider"
import type { TableColumn, TableRowBase } from "@/components/ui/expanded/Table"
import { RecordTable } from "../../shared/record-table"
import { Progress } from "@/components/ui/progress"
import {
  Sidebar,
  SidebarBody,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"
import { StatusDot } from "@/components/ui/status-dot"
import { TabsList, TabsRoot, TabsTrigger } from "@/components/ui/tabs"
import { accountLogos } from "@/lib/brands/account-logos"
import { castPortrait } from "@/lib/portraits"

import { ExampleAppShell } from "../../shared/app-shell"
import { WorkspaceSidebar } from "../../shared/workspace-sidebar"

export const meta = {
  summary:
    "A CRM accounts table sorted by fit score, with filter buttons, stage badges, owners and a view switch.",
  components: ["Sidebar", "Tabs", "Button", "Badge", "Divider", "Table", "Progress", "Dot"],
}

type Stage = "Closed won" | "Negotiation" | "Proposal" | "Discovery" | "Qualified"

type AccountRow = TableRowBase & {
  id: keyof typeof accountLogos
  account: string
  unread: boolean
  fit: number
  stage: Stage
  owner: string
  lastTouch: string
  arr: string
}

const accounts: AccountRow[] = [
  { id: "perplexity", account: "Perplexity", unread: true, fit: 99, stage: "Closed won", owner: "Tom B.", lastTouch: "12 min ago", arr: "$120k" },
  { id: "cursor", account: "Cursor", unread: true, fit: 99, stage: "Negotiation", owner: "Maja O.", lastTouch: "1 h ago", arr: "$96k" },
  { id: "linear", account: "Linear", unread: true, fit: 96, stage: "Negotiation", owner: "Ola N.", lastTouch: "2 h ago", arr: "$84k" },
  { id: "supabase", account: "Supabase", unread: true, fit: 92, stage: "Proposal", owner: "Kuba L.", lastTouch: "5 h ago", arr: "$72k" },
  { id: "resend", account: "Resend", unread: false, fit: 88, stage: "Proposal", owner: "Tom B.", lastTouch: "Yesterday", arr: "$41k" },
  { id: "framer", account: "Framer", unread: true, fit: 86, stage: "Discovery", owner: "Maja O.", lastTouch: "Yesterday", arr: "$58k" },
  { id: "figma", account: "Figma", unread: false, fit: 81, stage: "Discovery", owner: "Ola N.", lastTouch: "2 days ago", arr: "$110k" },
  { id: "vercel", account: "Vercel", unread: false, fit: 78, stage: "Proposal", owner: "Kuba L.", lastTouch: "3 days ago", arr: "$46k" },
  { id: "notion", account: "Notion", unread: false, fit: 72, stage: "Discovery", owner: "Tom B.", lastTouch: "4 days ago", arr: "$64k" },
  { id: "clerk", account: "Clerk", unread: false, fit: 59, stage: "Qualified", owner: "Ola N.", lastTouch: "1 week ago", arr: "$22k" },
  { id: "raycast", account: "Raycast", unread: false, fit: 54, stage: "Qualified", owner: "Maja O.", lastTouch: "1 week ago", arr: "$18k" },
  { id: "arc", account: "Arc", unread: false, fit: 47, stage: "Qualified", owner: "Kuba L.", lastTouch: "2 weeks ago", arr: "$12k" },
]

// Owners are not in the Banha cast, so each keeps one fixed portrait.
const ownerPortrait: Record<string, number> = { "Kuba L.": 8, "Maja O.": 1, "Ola N.": 5, "Tom B.": 6 }

function fitTone(fit: number) {
  if (fit >= 90) return "green" as const
  if (fit >= 70) return "default" as const
  return "amber" as const
}

const columns: TableColumn<AccountRow>[] = [
  {
    id: "account",
    header: "Account",
    renderCell: (row) => (
      <span className="flex items-center gap-[var(--bh-space-md-8)]">
        <img alt="" src={accountLogos[row.id]} className="size-5 shrink-0 rounded-md bg-[var(--bh-bg-always-white)] object-contain p-0.5 shadow-[var(--elevation-01)]" />
        <span className="min-w-0 flex-1 truncate bh-text-body-sm-medium text-[var(--bh-content-default)]">
          {row.account}
        </span>
        {row.unread ? <StatusDot aria-label="Unread" color="blue" size="sm" /> : null}
      </span>
    ),
    width: "fill",
  },
  {
    id: "fit",
    header: "Fit score",
    renderCell: (row) => (
      <span className="flex items-center gap-[var(--bh-space-xl-12)]">
        <span className="w-[var(--bh-space-4xl-20)] bh-text-body-xs-semibold text-[var(--bh-content-default)]">
          {row.fit}
        </span>
        <Progress
          aria-label={`Fit score ${row.fit}`}
          className="w-[72px]"
          labelPosition="none"
          size="sm"
          tone={fitTone(row.fit)}
          value={row.fit}
        />
      </span>
    ),
    width: 200,
  },
  {
    id: "stage",
    header: "Stage",
    renderCell: (row) => (
      <Badge badgeStyle="light" color="neutral" size="sm" type="dot">
        {row.stage}
      </Badge>
    ),
    width: 170,
  },
  {
    id: "owner",
    header: "Owner",
    item: (row) => ({ type: "avatarText", name: row.owner, src: castPortrait(row.owner, ownerPortrait[row.owner]) }),
    width: 170,
  },
  {
    id: "lastTouch",
    header: "Last touch",
    item: (row) => ({ type: "text", tone: "subtle", value: row.lastTouch }),
    width: 150,
  },
  { id: "arr", header: "ARR", item: (row) => ({ type: "text", value: row.arr }), width: 110 },
]

const filters = ["Sort by: Fit score", "Owner: All owners", "Stage: Any", "ARR: Any", "Fit: Any", "Last touch: Any time"]

const tabLabel = "inline-flex items-center gap-[var(--bh-space-sm-6)]"
const tabIcon = "size-[18px]"

function FieldnoteSidebar() {
  const [section, setSection] = React.useState("overview")

  return (
    <WorkspaceSidebar label="Fieldnote" showSearch>
      <SidebarBody>
        <TabsRoot onValueChange={setSection} value={section}>
          <TabsList className="group-data-[collapsed=true]/sidebar:hidden" aria-label="Sidebar section" fullWidth size="sm" variant="segment">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="signals">Signals</TabsTrigger>
          </TabsList>
        </TabsRoot>
        <SidebarGroup className="pt-[var(--bh-space-xl-12)] pb-0">
          <SidebarMenu>
            {[
              { icon: <ChatIcon />, label: "Copilot" },
              { icon: <TableIcon />, label: "Tables" },
              { icon: <StickyNoteIcon />, label: "Notes" },
              { icon: <BarChartIcon />, label: "Insights" },
              { icon: <MenuBookIcon />, label: "Playbooks" },
              { icon: <WidgetsIcon />, label: "Apps" },
              { icon: <MoreHorizIcon />, label: "More" },
            ].map((item) => (
              <SidebarMenuItem key={item.label}>
                <SidebarMenuButton icon={item.icon}>{item.label}</SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarGroup>
        <SidebarGroup className="pt-7 pb-0">
          <SidebarGroupLabel>Pipelines</SidebarGroupLabel>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton icon={<DescriptionIcon />}>Q1 Expansion Plan</SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton active icon={<GridViewIcon />}>
                Accounts
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarGroup>
        <SidebarGroup className="pt-7 pb-0 group-data-[collapsed=true]/sidebar:hidden [&_[data-slot=sidebar-menu-label]]:ps-0">
          <SidebarGroupLabel>Threads</SidebarGroupLabel>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton className="font-medium text-[var(--bh-content-default)]" trailingIcon={<StatusDot aria-label="Unread" color="blue" size="sm" />}>
                Draft outbound for top-fit accounts
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton className="text-[var(--bh-content-default)]">Summarize last week’s calls</SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton className="text-[var(--bh-content-muted)]">Why did Arc’s score drop</SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarGroup>
      </SidebarBody>
    </WorkspaceSidebar>
  )
}

export function Screen() {
  const [view, setView] = React.useState("table")

  return (
    <ExampleAppShell sidebar={<FieldnoteSidebar />}>
      <div className="flex flex-1 flex-col bg-[var(--bh-bg-subtle)] py-[var(--bh-space-md-8)] pe-[var(--bh-space-md-8)] min-w-0 @max-[640px]/block:ps-2">
        <main className="flex flex-1 flex-col overflow-hidden rounded-[var(--bh-radius-2xl-12)] border border-[var(--bh-border-default)] bg-[var(--bh-bg-default)]">
          <header className="flex items-center gap-[var(--bh-space-md-8)] border-b border-[var(--bh-border-subtle)] px-[var(--bh-space-3xl-16)] py-[var(--bh-space-md-8)] flex-wrap">
            <GridViewIcon aria-hidden="true" className="size-[18px] text-[var(--bh-content-subtle)]" />
            <h1 className="m-0 bh-text-body-sm-semibold text-[var(--bh-content-default)]">Accounts</h1>
            <Badge badgeStyle="light" color="green" size="sm">
              6 new
            </Badge>
            <Divider className="h-[var(--bh-space-3xl-16)]" direction="vertical" />
            <p className="m-0 bh-text-body-xs-regular text-[var(--bh-content-subtle)]">12 accounts · sorted by fit score</p>
            <span className="flex-1" />
            <TabsRoot onValueChange={setView} value={view}>
              <TabsList aria-label="Layout" size="sm" variant="segment">
                <TabsTrigger value="table">
                  <span className={tabLabel}>
                    <TableIcon aria-hidden="true" className={tabIcon} />
                    Table
                  </span>
                </TabsTrigger>
                <TabsTrigger value="board">
                  <span className={tabLabel}>
                    <ViewKanbanIcon aria-hidden="true" className={tabIcon} />
                    Board
                  </span>
                </TabsTrigger>
              </TabsList>
            </TabsRoot>
            <Button size="sm" variant="ghost">
              <TrendingUpIcon aria-hidden="true" data-icon="inline-start" />
              Forecast
            </Button>
            <Button size="sm" variant="ghost">
              <BoltIcon aria-hidden="true" data-icon="inline-start" />
              Enrich
            </Button>
            <Button size="sm">
              <AddIcon aria-hidden="true" data-icon="inline-start" />
              New account
            </Button>
          </header>

          <div className="flex items-center gap-[var(--bh-space-md-8)] border-b border-[var(--bh-border-subtle)] px-[var(--bh-space-3xl-16)] py-[var(--bh-space-xl-12)] flex-wrap @max-md/block:gap-1">
            {filters.map((filter) => (
              <Button key={filter} size="sm" variant="secondary">
                {filter}
                <KeyboardArrowDownIcon aria-hidden="true" data-icon="inline-end" />
              </Button>
            ))}
          </div>

          <RecordTable
            columns={columns}
            framed={false}
            rows={accounts}
            size="sm"
            summarize={(row) => ({
              title: row.account,
              caption: row.stage,
              value: row.arr,
              details: [["Fit score", row.fit], ["Owner", row.owner], ["Last touch", row.lastTouch]],
            })}
          />

          <div className="border-b border-[var(--bh-border-subtle)] px-[var(--bh-space-md-8)] py-[var(--bh-space-xs-4)]">
            <Button size="sm" variant="ghost">
              <AddIcon aria-hidden="true" data-icon="inline-start" />
              Add account
            </Button>
          </div>
        </main>
      </div>
    </ExampleAppShell>
  )
}
