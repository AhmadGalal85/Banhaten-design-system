import * as React from "react"
import {
  FolderKanbanIcon,
  InboxIcon,
  LayoutGridIcon,
  SettingsIcon,
  UsersIcon,
} from "lucide-react"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  Sidebar,
  SidebarBody,
  SidebarFooter,
  SidebarFooterUser,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarHeaderWorkspaceSwitch,
  SidebarInset,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
} from "@/components/ui/sidebar"

import { portraits } from "../../../lib/portraits"
import type { DemoDirection } from "../types"

const copy = {
  ltr: {
    account: "Account",
    initials: "MH",
    items: {
      inbox: ["Inbox", "Replies from Nile Shipping and the team."],
      overview: ["Overview", "Activity across all Atrib Labs projects."],
      projects: ["Projects", "Six client projects, two due this week."],
      settings: ["Settings", "Work week, holidays and integrations."],
      team: ["Team", "Twenty-four members on Farid Nada Street."],
    },
    userName: "Menna Hassan",
    workspace: "Workspace",
    workspaceInitial: "A",
    workspaceName: "Atrib Labs",
  },
  rtl: {
    account: "الحساب",
    initials: "م ح",
    items: {
      inbox: ["البريد الوارد", "الردود من النيل للشحن ومن الفريق."],
      overview: ["نظرة عامة", "نشاط جميع مشاريع أتريب لابز."],
      projects: ["المشاريع", "ستة مشاريع للعملاء، اثنان منها مستحقان هذا الأسبوع."],
      settings: ["الإعدادات", "أسبوع العمل والعطلات والتكاملات."],
      team: ["الفريق", "أربعة وعشرون عضواً في شارع فريد ندا."],
    },
    userName: "منة حسن",
    workspace: "مساحة العمل",
    workspaceInitial: "أ",
    workspaceName: "أتريب لابز",
  },
} as const

type ItemKey = keyof (typeof copy)["ltr"]["items"]

export function Demo({ direction }: { direction: DemoDirection }) {
  const text = copy[direction]
  const [active, setActive] = React.useState<ItemKey>("projects")

  function item(key: ItemKey, icon: React.ReactNode, badge?: React.ReactNode) {
    return (
      <SidebarMenuItem>
        <SidebarMenuButton
          active={active === key}
          aria-current={active === key ? "page" : undefined}
          badge={badge}
          icon={icon}
          onClick={() => setActive(key)}
        >
          {text.items[key][0]}
        </SidebarMenuButton>
      </SidebarMenuItem>
    )
  }

  return (
    <SidebarProvider
      className="flex h-[var(--bh-space-19xl-384)] w-full max-w-2xl overflow-hidden rounded-[var(--bh-radius-lg-8)] border border-border"
      dir={direction}
    >
      <Sidebar className="min-h-0 w-[var(--bh-space-16xl-256)]">
        <SidebarHeader>
          <SidebarHeaderWorkspaceSwitch
            image={
              <span className="grid size-full place-items-center bg-[var(--bh-bg-brand-default)] text-xs font-semibold text-[var(--bh-content-on-brand)]">
                {text.workspaceInitial}
              </span>
            }
            label={text.workspaceName}
          />
        </SidebarHeader>
        <SidebarBody>
          <SidebarGroup>
            <SidebarGroupLabel>{text.workspace}</SidebarGroupLabel>
            <SidebarMenu>
              {item("overview", <LayoutGridIcon />)}
              {item("projects", <FolderKanbanIcon />)}
              {item("inbox", <InboxIcon />, <SidebarMenuBadge>12</SidebarMenuBadge>)}
            </SidebarMenu>
          </SidebarGroup>
          <SidebarGroup>
            <SidebarGroupLabel>{text.account}</SidebarGroupLabel>
            <SidebarMenu>
              {item("team", <UsersIcon />)}
              {item("settings", <SettingsIcon />)}
            </SidebarMenu>
          </SidebarGroup>
        </SidebarBody>
        <SidebarFooter>
          <SidebarFooterUser
            avatar={
              <Avatar aria-label={text.userName} className="size-full" size="sm">
                <AvatarImage alt="" src={portraits[1]} />
                <AvatarFallback size="sm">{text.initials}</AvatarFallback>
              </Avatar>
            }
            name={text.userName}
            supportText={<span dir="ltr">menna@banhaten.com</span>}
          />
        </SidebarFooter>
      </Sidebar>
      <SidebarInset className="grid content-start gap-[var(--bh-space-md-8)] bg-[var(--bh-bg-subtle)] p-[var(--bh-space-5xl-24)]">
        <h2 className="m-0 text-lg font-semibold text-foreground">{text.items[active][0]}</h2>
        <p className="m-0 text-sm text-muted-foreground">{text.items[active][1]}</p>
      </SidebarInset>
    </SidebarProvider>
  )
}
