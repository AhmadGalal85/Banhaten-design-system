import { HomeIcon, SettingsIcon, UsersIcon } from "lucide-react"

import {
  Sidebar,
  SidebarBody,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarToggle,
} from "@/components/ui/sidebar"

export function SidebarDemo() {
  return (
    <SidebarProvider className="h-80" defaultCollapsed={false}>
      <Sidebar>
        <SidebarHeader>
          <div className="min-w-0 flex-1 text-sm font-semibold">Banhaten</div>
          <SidebarToggle />
        </SidebarHeader>
        <SidebarBody>
          <SidebarGroup>
            <SidebarGroupLabel>Workspace</SidebarGroupLabel>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton active icon={<HomeIcon />}>
                  Overview
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton icon={<UsersIcon />}>Members</SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton icon={<SettingsIcon />}>Settings</SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroup>
        </SidebarBody>
        <SidebarFooter>
          <SidebarMenuButton icon={<SettingsIcon />}>Admin</SidebarMenuButton>
        </SidebarFooter>
      </Sidebar>
    </SidebarProvider>
  )
}
