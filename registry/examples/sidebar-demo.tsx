import {
  CreditCardIcon,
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
                AC
              </span>
            }
            label="Acme Inc"
          />
        </SidebarHeader>
        <SidebarBody>
          <SidebarGroup>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton icon={<LayoutGridIcon />}>
                  Overview
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton icon={<CreditCardIcon />}>
                  Transactions
                </SidebarMenuButton>
                <SidebarMenuSub>
                  <SidebarMenuItem>
                    <SidebarMenuSubButton showLine>
                      Payments
                    </SidebarMenuSubButton>
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                    <SidebarMenuSubButton active showLine>
                      Refunds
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
                <SidebarMenuButton icon={<UsersIcon />}>Customers</SidebarMenuButton>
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
              <Avatar aria-label="Olivia Rhye" className="size-full" size="sm">
                <AvatarFallback size="sm">OR</AvatarFallback>
              </Avatar>
            }
            name="Olivia Rhye"
            supportText="olivia@acme.com"
          />
        </SidebarFooter>
      </Sidebar>
      <SidebarInset className="grid min-w-0 place-items-center bg-[var(--bh-bg-subtle)] p-[var(--bh-space-4xl-20)] text-sm text-[var(--bh-content-subtle)]">
        App content
      </SidebarInset>
    </SidebarProvider>
  )
}
