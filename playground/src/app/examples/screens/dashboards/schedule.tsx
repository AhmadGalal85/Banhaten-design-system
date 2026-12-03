import * as React from "react"
import {
  ArrowForward as ArrowForwardIcon,
  Bolt as BoltIcon,
  CalendarToday as CalendarTodayIcon,
  Description as DescriptionIcon,
  Fingerprint as FingerprintIcon,
  Folder as FolderIcon,
  History as HistoryIcon,
  KeyboardArrowDown as KeyboardArrowDownIcon,
  ReceiptLong as ReceiptLongIcon,
  Search as SearchIcon,
  Settings as SettingsIcon,
  Speed as SpeedIcon,
  VitalSigns as VitalSignsIcon,
} from "@nine-thirty-five/material-symbols-react/rounded/500"
import { Warning as WarningFilledIcon } from "@nine-thirty-five/material-symbols-react/rounded/500/filled"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { FeaturedIcon } from "@/components/ui/featured-icon"
import { Input } from "@/components/ui/input"
import {
  Sidebar,
  SidebarBody,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarHeaderWorkspaceSwitch,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"
import { Tag } from "@/components/ui/tag"
import { castPortrait } from "@/lib/portraits"

import { ExampleAppShell } from "../../shared/app-shell"

export const meta = {
  summary:
    "A shared execution calendar for people and AI agents: counts, a reconnect prompt and the next three days of scheduled payment work.",
  components: ["Sidebar", "Input", "Avatar", "Button", "Badge", "Tag", "Featured icon"],
}

type ItemStatus = "Completed" | "Scheduled" | "Needs review"

const statusColor: Record<ItemStatus, "green" | "blue" | "amber"> = {
  Completed: "green",
  "Needs review": "amber",
  Scheduled: "blue",
}

const days: { label: string; items: { time: string; title: string; status: ItemStatus; amount: string }[] }[] = [
  {
    label: "Today · Wednesday, Sep 16",
    items: [
      { time: "08:00", title: "Check Northstar payment promise", status: "Completed", amount: "$9,350.00" },
      { time: "13:30", title: "Call Coburn Studio", status: "Scheduled", amount: "$7,250.87" },
      { time: "15:30", title: "Charge Acme card", status: "Scheduled", amount: "$6,172" },
      { time: "17:00", title: "Post Greenline payment match", status: "Needs review", amount: "$3,865" },
    ],
  },
  {
    label: "Tomorrow · Thursday, Sep 17",
    items: [
      { time: "09:30", title: "Arcadia payment-plan call", status: "Scheduled", amount: "$6,533" },
      { time: "14:00", title: "Retry Arcadia card charge", status: "Needs review", amount: "$9,612" },
      { time: "15:00", title: "Cotter payment check", status: "Scheduled", amount: "$6,984" },
    ],
  },
  {
    label: "Sep 18 · Friday, Sep 18",
    items: [{ time: "10:00", title: "Resubmit Cedar invoice portal", status: "Scheduled", amount: "$5,922" }],
  },
]

const stats = [
  { label: "Upcoming items", value: "21" },
  { label: "Blocked for review", value: "4", warning: true },
  { label: "Human-owned", value: "5" },
  { label: "AI / system-owned", value: "16" },
]

const agents = [
  { name: "Salma", amount: "$24.9k" },
  { name: "Seif", amount: "$19.3k" },
  { name: "Zeina", amount: "$7.2k" },
  { name: "Naguib", amount: "$5.4k" },
  { name: "Malek", amount: "$119.8k" },
]

function PersonAvatar({ name, size }: { name: string; size: "xs" | "sm" }) {
  return (
    <Avatar aria-label={name} className="size-full" size={size}>
      <AvatarImage alt="" src={castPortrait(name)} />
      <AvatarFallback size={size}>{name[0]}</AvatarFallback>
    </Avatar>
  )
}

function ScheduleSidebar() {
  return (
    <Sidebar className="h-auto self-stretch">
      <SidebarHeader className="flex flex-col gap-[var(--bh-space-md-8)]">
        <SidebarHeaderWorkspaceSwitch
          image={<img alt="" src={new URL("../../../../assets/images/art-05.jpg", import.meta.url).href} />}
          label="Design Season"
          searchAction={false}
          variant="actions"
        />
        <Input
          aria-label="Search or ask"
          className="w-full"
          hasLabel={false}
          leadingIcon={<SearchIcon aria-hidden="true" />}
          placeholder="Search or ask…"
          size="sm"
          type="search"
          variant="soft"
        />
      </SidebarHeader>
      <SidebarBody className="flex flex-col">
        <SidebarMenu>
          {[
            { label: "Overview", icon: <SpeedIcon /> },
            { label: "Schedule", icon: <CalendarTodayIcon />, active: true },
            { label: "Activity", icon: <VitalSignsIcon /> },
            { label: "Invoices", icon: <ReceiptLongIcon /> },
          ].map((item) => (
            <SidebarMenuItem key={item.label}>
              <SidebarMenuButton active={item.active} icon={item.icon}>
                {item.label}
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
        <SidebarGroup>
          <SidebarGroupLabel>Agents</SidebarGroupLabel>
          <SidebarMenu>
            {agents.map((agent) => (
              <SidebarMenuItem key={agent.name}>
                <SidebarMenuButton
                  badge={<span className="bh-text-body-xs-medium text-[var(--bh-content-default)]">{agent.amount}</span>}
                  icon={<PersonAvatar name={agent.name} size="xs" />}
                  variant="avatar"
                >
                  {agent.name}
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarGroup>
        <div className="mt-auto pt-[var(--bh-space-3xl-16)]">
          <Button className="w-full" size="md" variant="secondary">
            <BoltIcon aria-hidden="true" data-icon="inline-start" />
            Upgrade plan
          </Button>
        </div>
      </SidebarBody>
      <SidebarFooter className="flex items-center justify-between" divider={false}>
        <span className="flex items-center gap-[var(--bh-space-xs-4)] text-[var(--bh-content-subtle)]">
          <span className="size-[var(--bh-space-5xl-24)]">
            <PersonAvatar name="Ahmed Galal" size="sm" />
          </span>
          <KeyboardArrowDownIcon aria-hidden="true" className="size-[var(--bh-space-3xl-16)]" />
        </span>
        <Badge badgeStyle="outline" color="neutral" size="sm">
          What’s new
        </Badge>
        <Button aria-label="Settings" size="icon-xs" variant="ghost">
          <SettingsIcon aria-hidden="true" />
        </Button>
      </SidebarFooter>
    </Sidebar>
  )
}

const cardClass =
  "rounded-[var(--bh-radius-2xl-12)] border border-[var(--bh-border-default)] bg-[var(--bh-bg-default)]"

export function Screen() {
  const [chips, setChips] = React.useState(["Hartwell Health", "Last quarter"])

  return (
    <ExampleAppShell sidebar={<ScheduleSidebar />}>
      <div className="flex flex-1 flex-col bg-[var(--bh-bg-subtle)] py-[var(--bh-space-md-8)] pe-[var(--bh-space-md-8)]">
        <div className={`${cardClass} flex flex-1 flex-col`}>
          <div className="flex items-center gap-[var(--bh-space-md-8)] border-b border-[var(--bh-border-subtle)] px-[var(--bh-space-3xl-16)] py-[var(--bh-space-md-8)]">
            <HistoryIcon aria-hidden="true" className="size-[var(--bh-space-4xl-20)] text-[var(--bh-content-subtle)]" />
            {chips.map((chip) => (
              <Tag
                closeLabel={`Remove ${chip}`}
                icon={chip === "Hartwell Health" ? <DescriptionIcon aria-hidden="true" /> : <FolderIcon aria-hidden="true" />}
                key={chip}
                onClose={() => setChips((current) => current.filter((value) => value !== chip))}
                showCloseButton
                size="md"
                type="icon"
              >
                {chip}
              </Tag>
            ))}
          </div>

          <main className="flex justify-center py-[var(--bh-space-8xl-48)]">
            <div className="flex w-[720px] flex-col gap-[var(--bh-space-5xl-24)]">
              <header className="flex items-end">
                <div className="flex flex-1 flex-col gap-[var(--bh-space-xs-4)]">
                  <h1 className="m-0 bh-text-heading-sm-semibold text-[var(--bh-content-default)]">Schedule</h1>
                  <p className="m-0 bh-text-body-sm-regular text-[var(--bh-content-subtle)]">
                    Shared execution calendar for humans and AI agents
                  </p>
                </div>
                <Button size="sm">Add new</Button>
              </header>

              <section aria-label="Schedule totals" className="grid grid-cols-4 gap-[var(--bh-space-md-8)]">
                {stats.map((stat) => (
                  <div className={`${cardClass} flex flex-col gap-[var(--bh-space-5xl-24)] p-[var(--bh-space-3xl-16)]`} key={stat.label}>
                    <p className="m-0 bh-text-body-xs-regular text-[var(--bh-content-subtle)]">{stat.label}</p>
                    <div className="flex items-center justify-between">
                      <p className="m-0 bh-text-body-md-semibold text-[var(--bh-content-default)]">{stat.value}</p>
                      {stat.warning ? (
                        <WarningFilledIcon
                          aria-label="Needs attention"
                          className="size-[var(--bh-space-3xl-16)] text-[var(--bh-content-warning-default)]"
                        />
                      ) : null}
                    </div>
                  </div>
                ))}
              </section>

              <div className="flex items-center gap-[var(--bh-space-xl-12)] rounded-[var(--bh-radius-2xl-12)] bg-[var(--bh-bg-brand-soft)] px-[var(--bh-space-3xl-16)] py-[var(--bh-space-xl-12)]">
                <FeaturedIcon color="brand" size="sm" variant="circle-light">
                  <FingerprintIcon aria-hidden="true" />
                </FeaturedIcon>
                <div className="flex flex-1 flex-col">
                  <p className="m-0 bh-text-body-xs-medium text-[var(--bh-content-default)]">Reconnect Mercury</p>
                  <p className="m-0 bh-text-body-xs-regular text-[var(--bh-content-subtle)]">
                    Mercury integration needs additional authorization
                  </p>
                </div>
                <Button size="sm" variant="white">
                  Reconnect
                  <ArrowForwardIcon aria-hidden="true" data-icon="inline-end" />
                </Button>
              </div>

              {days.map((day) => (
                <section
                  aria-label={day.label}
                  className="flex flex-col rounded-[var(--bh-radius-3xl-16)] bg-[var(--bh-bg-subtle)] p-[var(--bh-space-xs-4)]"
                  key={day.label}
                >
                  <h2 className="m-0 flex items-center gap-[var(--bh-space-md-8)] px-[var(--bh-space-xl-12)] py-[var(--bh-space-lg-10)] bh-text-body-xs-regular text-[var(--bh-content-subtle)]">
                    <CalendarTodayIcon aria-hidden="true" className="size-[var(--bh-space-3xl-16)]" />
                    {day.label}
                  </h2>
                  <ul className="m-0 flex list-none flex-col rounded-[var(--bh-radius-2xl-12)] border border-[var(--bh-border-subtle)] bg-[var(--bh-bg-default)] p-[var(--bh-space-xs-4)]">
                    {day.items.map((item, index) => (
                      <li
                        className={`flex h-[var(--bh-space-7xl-40)] items-center gap-[var(--bh-space-3xl-16)] rounded-[var(--bh-radius-lg-8)] px-[var(--bh-space-xl-12)] ${
                          index % 2 === 1 || day.items.length === 1 ? "bg-[var(--bh-bg-subtle)]" : ""
                        }`}
                        key={item.time}
                      >
                        <span className="w-[48px] bh-text-body-xs-regular text-[var(--bh-content-subtle)]">{item.time}</span>
                        <span className="flex-1 bh-text-body-xs-medium text-[var(--bh-content-default)]">{item.title}</span>
                        <Badge badgeStyle="light" color={statusColor[item.status]} size="sm">
                          {item.status}
                        </Badge>
                        <span className="w-[80px] text-end bh-text-body-xs-semibold text-[var(--bh-content-default)]">{item.amount}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              ))}
            </div>
          </main>
        </div>
      </div>
    </ExampleAppShell>
  )
}
