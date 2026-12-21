import {
  Bolt as BoltIcon,
  CalendarToday as CalendarTodayIcon,
  KeyboardArrowDown as KeyboardArrowDownIcon,
  ReceiptLong as ReceiptLongIcon,
  Search as SearchIcon,
  Settings as SettingsIcon,
  Speed as SpeedIcon,
  VitalSigns as VitalSignsIcon,
} from "@nine-thirty-five/material-symbols-react/sharp/500"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  SidebarBody,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"
import { castPortrait } from "@/lib/portraits"
import { WorkspaceSidebar } from "./workspace-sidebar"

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

export function SeasonSidebar({ active }: { active: "Overview" | "Schedule" }) {
  return (
    <WorkspaceSidebar
      label="Design Season"
      searchField={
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
      }
    >
      <SidebarBody className="flex flex-col">
        <SidebarMenu>
          {[
            { label: "Overview", icon: <SpeedIcon /> },
            { label: "Schedule", icon: <CalendarTodayIcon /> },
            { label: "Activity", icon: <VitalSignsIcon /> },
            { label: "Invoices", icon: <ReceiptLongIcon /> },
          ].map((item) => (
            <SidebarMenuItem key={item.label}>
              <SidebarMenuButton active={item.label === active} icon={item.icon}>
                {item.label}
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
        <SidebarGroup className="pt-[var(--bh-space-3xl-16)] pb-0">
          <SidebarGroupLabel>Agents</SidebarGroupLabel>
          <SidebarMenu>
            {agents.map((agent) => (
              <SidebarMenuItem key={agent.name}>
                <SidebarMenuButton
                  className="text-[var(--bh-content-default)] group-data-[collapsed=false]/sidebar:h-7"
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
        <div className="mt-auto pt-[var(--bh-space-3xl-16)] pb-[var(--bh-space-xl-12)] group-data-[collapsed=true]/sidebar:hidden">
          <Button className="w-full" size="md" variant="secondary">
            <BoltIcon aria-hidden="true" data-icon="inline-start" />
            Upgrade plan
          </Button>
        </div>
      </SidebarBody>
      <SidebarFooter className="flex items-center justify-between px-[var(--bh-space-2xl-14)]" divider={false}>
        <span className="flex items-center gap-[var(--bh-space-xs-4)] text-[var(--bh-content-subtle)] group-data-[collapsed=true]/sidebar:hidden">
          <span className="size-[var(--bh-space-5xl-24)]">
            <PersonAvatar name="Ahmed Galal" size="sm" />
          </span>
          <KeyboardArrowDownIcon aria-hidden="true" className="size-[var(--bh-space-3xl-16)]" />
        </span>
        <Badge className="group-data-[collapsed=true]/sidebar:hidden" badgeStyle="outline" color="neutral" size="sm">
          What’s new
        </Badge>
        <Button aria-label="Settings" size="icon-xs" variant="ghost">
          <SettingsIcon aria-hidden="true" />
        </Button>
      </SidebarFooter>
    </WorkspaceSidebar>
  )
}
