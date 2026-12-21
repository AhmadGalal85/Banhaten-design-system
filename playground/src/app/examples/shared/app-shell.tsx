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
} from "@/components/ui/sidebar"
import { castPortrait } from "@/lib/portraits"
import { ResponsiveShell } from "./responsive-shell"

export type ShellNavItem = {
  label: string
  icon: React.ReactNode
  active?: boolean
  badge?: React.ReactNode
}

export type ShellNavGroup = { label?: string; items: ShellNavItem[] }

const sidebarBrand = new URL("../assets/sidebar-brand.svg", import.meta.url).href

/**
 * The Figma "Sidebar" instance most example screens open with: Banhaten brand
 * header, grouped menu, signed-in user in the footer. Everything is the
 * library Sidebar; this only fills its slots.
 */
export function ExampleSidebar({
  groups,
  showSearch = true,
  labelsOnly = false,
  user = { email: "ahmed@ahmedgalal.com", name: "Ahmed Galal" },
}: {
  groups: ShellNavGroup[]
  showSearch?: boolean
  labelsOnly?: boolean
  user?: { name: string; email: string } | false
}) {
  return (
    <Sidebar className="h-auto self-stretch">
      <SidebarHeader>
        <SidebarHeaderBrand
          logo={<img alt="" src={sidebarBrand} />}
          searchAction={showSearch ? undefined : false}
        />
      </SidebarHeader>
      <SidebarBody>
        {groups.map((group, index) => (
          <SidebarGroup className={labelsOnly && index > 0 ? "pt-[var(--bh-space-xl-12)] pb-0" : "py-0"} key={group.label ?? index}>
            {group.label && <SidebarGroupLabel>{group.label}</SidebarGroupLabel>}
            <SidebarMenu>
              {group.items.map((item) => (
                <SidebarMenuItem key={item.label}>
                  <SidebarMenuButton
                    active={item.active}
                    className={labelsOnly ? `group-data-[collapsed=false]/sidebar:[&_[data-slot=sidebar-menu-icon]]:hidden group-data-[collapsed=false]/sidebar:ps-1 ${item.badge ? "group-data-[collapsed=false]/sidebar:h-9" : ""}` : undefined}
                    badge={
                      item.badge === undefined ? undefined : (
                        <SidebarMenuBadge className="px-[var(--bh-space-md-8)]">{item.badge}</SidebarMenuBadge>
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
    <ResponsiveShell sidebar={sidebar}>
      <SidebarInset className="flex min-w-0 flex-1 flex-col bg-[var(--bh-bg-default)]">
        {children}
      </SidebarInset>
    </ResponsiveShell>
  )
}
