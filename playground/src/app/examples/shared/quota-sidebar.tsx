import type * as React from "react"
import {
  Bolt as BoltIcon,
  CheckCircle as CheckCircleIcon,
  Eco as EcoIcon,
  Home as HomeIcon,
  Hub as HubIcon,
  PartlyCloudyDay as PartlyCloudyDayIcon,
  Schedule as ScheduleIcon,
  Target as TargetIcon,
} from "@nine-thirty-five/material-symbols-react/sharp/500"

import {
  SidebarBody,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"
import { WorkspaceSidebar } from "./workspace-sidebar"

type NavItem = { label: string; icon?: React.ReactNode; count?: string; active?: boolean }

const nav: { label?: string; items: NavItem[]; sub?: boolean }[] = [
  {
    items: [
      { label: "Home", icon: <HomeIcon /> },
      { label: "Tasks", icon: <CheckCircleIcon />, count: "10" },
      { label: "Skills", icon: <BoltIcon /> },
    ],
  },
  {
    label: "My workstreams",
    items: [
      { label: "Deal pipeline", icon: <HubIcon /> },
      { label: "Monthly quota", icon: <TargetIcon />, active: true },
    ],
  },
  {
    label: "Shared workstreams",
    items: [
      { label: "Waitlist ICP monitor", icon: <ScheduleIcon /> },
      { label: "Expansion outreach", icon: <EcoIcon /> },
      { label: "DEAL-132", icon: <PartlyCloudyDayIcon />, count: "10K" },
    ],
  },
  {
    label: "Operate",
    sub: true,
    items: [{ label: "Special offers" }, { label: "Action items" }, { label: "Follow-up tasks" }],
  },
]

export function QuotaSidebar({ whiteHeader = false }: { whiteHeader?: boolean }) {
  return (
    <WorkspaceSidebar label="Banha, Inc" showSearch whiteHeader={whiteHeader}>
      <SidebarBody>
        {nav.map((group, index) => (
          <SidebarGroup key={group.label ?? index} className={group.label ? "pt-[var(--bh-space-3xl-16)] pb-0" : "py-0"}>
            {group.label && <SidebarGroupLabel>{group.label}</SidebarGroupLabel>}
            <SidebarMenu>
              {group.items.map((item) => (
                <SidebarMenuItem key={item.label}>
                  <SidebarMenuButton
                    active={item.active}
                    className={group.sub ? "[&_[data-slot=sidebar-menu-label]]:ps-7" : undefined}
                    icon={item.icon}
                    supportText={item.count}
                    variant={group.sub ? "level2-line" : "default"}
                  >
                    {item.label}
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroup>
        ))}
      </SidebarBody>
    </WorkspaceSidebar>
  )
}
