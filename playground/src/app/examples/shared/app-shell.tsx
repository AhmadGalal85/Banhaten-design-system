import type * as React from "react"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  Sidebar,
  SidebarBody,
  SidebarFooter,
  SidebarFooterUser,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarHeaderBrand,
  SidebarInset,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
} from "@/components/ui/sidebar"
import { castPortrait } from "@/lib/portraits"

export type ShellNavItem = {
  label: string
  icon: React.ReactNode
  active?: boolean
  badge?: React.ReactNode
}

export type ShellNavGroup = { label?: string; items: ShellNavItem[] }

/**
 * The Figma "Sidebar" instance most example screens open with: Banhaten brand
 * header, grouped menu, signed-in user in the footer. Everything is the
 * library Sidebar; this only fills its slots.
 */
export function ExampleSidebar({
  groups,
  header,
  user = { email: "ahmed@ahmedgalal.com", name: "Ahmed Galal" },
}: {
  groups: ShellNavGroup[]
  /** Replace the brand header, e.g. with SidebarHeaderWorkspaceSwitch. */
  header?: React.ReactNode
  user?: { name: string; email: string } | false
}) {
  return (
    <Sidebar className="h-auto self-stretch">
      <SidebarHeader>{header ?? <SidebarHeaderBrand />}</SidebarHeader>
      <SidebarBody>
        {groups.map((group, index) => (
          <SidebarGroup key={group.label ?? index}>
            {group.label && <SidebarGroupLabel>{group.label}</SidebarGroupLabel>}
            <SidebarMenu>
              {group.items.map((item) => (
                <SidebarMenuItem key={item.label}>
                  <SidebarMenuButton
                    active={item.active}
                    badge={
                      item.badge === undefined ? undefined : (
                        <SidebarMenuBadge>{item.badge}</SidebarMenuBadge>
                      )
                    }
                    icon={item.icon}
                  >
                    {item.label}
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroup>
        ))}
      </SidebarBody>
      {user && (
        <SidebarFooter>
          <SidebarFooterUser
            avatar={
              <Avatar aria-label={user.name} className="size-full" size="sm">
                <AvatarImage alt="" src={castPortrait(user.name)} />
                <AvatarFallback size="sm">
                  {user.name
                    .split(" ")
                    .map((part) => part[0])
                    .join("")}
                </AvatarFallback>
              </Avatar>
            }
            name={user.name}
            supportText={user.email}
          />
        </SidebarFooter>
      )}
    </Sidebar>
  )
}

/**
 * A full-height app window: library Sidebar on the start side, the screen's
 * main column filling the rest.
 */
export function ExampleAppShell({
  children,
  sidebar,
}: {
  children: React.ReactNode
  sidebar: React.ReactNode
}) {
  return (
    <SidebarProvider className="flex min-h-full w-full flex-1 items-stretch">
      {sidebar}
      <SidebarInset className="flex min-w-0 flex-1 flex-col bg-[var(--bh-bg-default)]">
        {children}
      </SidebarInset>
    </SidebarProvider>
  )
}
