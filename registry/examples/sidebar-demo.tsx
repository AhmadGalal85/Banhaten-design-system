import {
  CreditCard as CreditCardIcon,
  GridView as GridViewIcon,
  Group as GroupIcon,
  Inbox as InboxIcon,
  Settings as SettingsIcon,
} from "@nine-thirty-five/material-symbols-react/rounded/500"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  Sidebar,
  SidebarBody,
  SidebarFooter,
  SidebarFooterUser,
  SidebarGroup,
  SidebarHeader,
  SidebarHeaderWorkspaceSwitch,
  SidebarInset,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarProvider,
} from "@/components/ui/sidebar"

export function SidebarDemo() {
  return (
    <SidebarProvider className="flex h-[var(--bh-space-19xl-384)]">
      <Sidebar>
        <SidebarHeader>
          <SidebarHeaderWorkspaceSwitch
            image={
              <span className="grid size-full place-items-center bg-[var(--bh-bg-brand-default)] text-xs font-semibold text-[var(--bh-content-on-brand)]">
                AL
              </span>
            }
            label="Atrib Labs"
          />
        </SidebarHeader>
        <SidebarBody>
          <SidebarGroup>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton icon={<GridViewIcon />}>
                  Overview
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton icon={<CreditCardIcon />}>
                  Payroll
                </SidebarMenuButton>
                <SidebarMenuSub>
                  <SidebarMenuItem>
                    <SidebarMenuSubButton showLine>
                      Payslips
                    </SidebarMenuSubButton>
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                    <SidebarMenuSubButton active showLine>
                      Bonuses
                    </SidebarMenuSubButton>
                  </SidebarMenuItem>
                </SidebarMenuSub>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton
                  badge={<SidebarMenuBadge>12</SidebarMenuBadge>}
                  icon={<InboxIcon />}
                >
                  Inbox
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton icon={<GroupIcon />}>Clients</SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton icon={<SettingsIcon />}>Settings</SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroup>
        </SidebarBody>
        <SidebarFooter>
          <SidebarFooterUser
            avatar={
              <Avatar aria-label="Menna Hassan" className="size-full" size="sm">
                <AvatarImage
                  alt=""
                  src={new URL("../assets/avatars/avatar-02.jpg", import.meta.url).href}
                />
                <AvatarFallback size="sm">MH</AvatarFallback>
              </Avatar>
            }
            name="Menna Hassan"
            supportText="menna@banhaten.com"
          />
        </SidebarFooter>
      </Sidebar>
      <SidebarInset className="grid min-w-0 place-items-center bg-[var(--bh-bg-subtle)] p-[var(--bh-space-4xl-20)] text-sm text-[var(--bh-content-subtle)]">
        November bonuses
      </SidebarInset>
    </SidebarProvider>
  )
}
