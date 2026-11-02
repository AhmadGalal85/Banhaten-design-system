import * as React from "react"
import {
  FolderKanbanIcon,
  InboxIcon,
  LayoutGridIcon,
  SettingsIcon,
  UsersIcon,
} from "lucide-react"

import { Avatar, AvatarFallback } from "@/components/ui/avatar"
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

import type { DemoDirection } from "../types"

const copy = {
  ltr: {
    account: "Account",
    initials: "SW",
    items: {
      inbox: ["Inbox", "Replies and mentions from your team."],
      overview: ["Overview", "Activity across all of your projects."],
      projects: ["Projects", "Eleven projects, three updated this week."],
      settings: ["Settings", "Workspace preferences and integrations."],
      team: ["Team", "Twenty-four members across four groups."],
    },
    userName: "Sara Whitfield",
    workspace: "Workspace",
    workspaceName: "Banhaten",
  },
  rtl: {
    account: "الحساب",
    initials: "سش",
    items: {
      inbox: ["البريد الوارد", "الردود والإشارات من فريقك."],
      overview: ["نظرة عامة", "النشاط عبر جميع مشاريعك."],
      projects: ["المشاريع", "أحد عشر مشروعاً، ثلاثة منها تحدثت هذا الأسبوع."],
      settings: ["الإعدادات", "تفضيلات مساحة العمل والتكاملات."],
      team: ["الفريق", "أربعة وعشرون عضواً في أربع مجموعات."],
    },
    userName: "سارة الشمري",
    workspace: "مساحة العمل",
    workspaceName: "بنهاتن",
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
                B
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
                <AvatarFallback size="sm">{text.initials}</AvatarFallback>
              </Avatar>
            }
            name={text.userName}
            supportText={<span dir="ltr">sara@banhaten.com</span>}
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
