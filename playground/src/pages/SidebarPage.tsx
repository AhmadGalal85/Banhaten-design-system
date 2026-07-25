import * as React from "react"
import {
  BellIcon,
  FolderIcon,
  HomeIcon,
  LifeBuoyIcon,
  SettingsIcon,
  UsersIcon,
} from "lucide-react"

import { ComponentDocPage, type DocAlternative } from "./shared/component-doc-page"
import { Button } from "@/components/ui/button"
import {
  Sidebar,
  SidebarBody,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarRail,
  SidebarTrigger,
} from "@/components/ui/sidebar"

const insetClassName =
  "grid place-items-center bg-[var(--bh-bg-subtle)] p-[var(--bh-space-4xl-20)] text-sm text-[var(--bh-content-subtle)]"

const baseCode = `import { HomeIcon, SettingsIcon, UsersIcon } from "lucide-react"

import {
  Sidebar,
  SidebarBody,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar"

export function SidebarBase() {
  return (
    <SidebarProvider className="flex h-80" defaultCollapsed={false}>
      <Sidebar>
        <SidebarHeader>
          <div className="min-w-0 flex-1 text-sm font-semibold group-data-[collapsed=true]/sidebar:hidden">
            Banhaten
          </div>
          <SidebarTrigger />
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
      <SidebarInset className="grid place-items-center bg-[var(--bh-bg-subtle)] p-[var(--bh-space-4xl-20)] text-sm text-[var(--bh-content-subtle)]">
        App content
      </SidebarInset>
    </SidebarProvider>
  )
}`

const collapsedCode = `<SidebarProvider className="flex h-80" defaultCollapsed>
  <Sidebar>
    <SidebarHeader>
      <SidebarTrigger />
    </SidebarHeader>
    <SidebarBody>
      <SidebarGroup>
        <SidebarGroupLabel>Workspace</SidebarGroupLabel>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton active aria-label="Overview" icon={<HomeIcon />}>
              Overview
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton aria-label="Members" icon={<UsersIcon />}>
              Members
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarGroup>
    </SidebarBody>
  </Sidebar>
  <SidebarInset className="...">Collapsed shell</SidebarInset>
</SidebarProvider>`

const controlledCode = `import * as React from "react"

import { Button } from "@/components/ui/button"
import {
  Sidebar,
  SidebarBody,
  SidebarGroup,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar"

export function ControlledSidebar() {
  const [collapsed, setCollapsed] = React.useState(false)

  return (
    <div className="grid gap-3">
      <div className="flex flex-wrap items-center gap-2">
        <Button onClick={() => setCollapsed((value) => !value)} size="xs" type="button">
          {collapsed ? "Expand" : "Collapse"}
        </Button>
        <p className="text-sm text-muted-foreground">
          collapsed: <code>{String(collapsed)}</code>
        </p>
      </div>
      <SidebarProvider
        className="flex h-72"
        collapsed={collapsed}
        onCollapsedChange={setCollapsed}
      >
        <Sidebar>{/* header, body, footer */}</Sidebar>
        <SidebarInset className="...">App content</SidebarInset>
      </SidebarProvider>
    </div>
  )
}`

const sideEndCode = `<SidebarProvider className="flex h-80">
  <SidebarInset className="...">App content</SidebarInset>
  <Sidebar side="end">
    <SidebarHeader>
      <div className="min-w-0 flex-1 text-sm font-semibold">Inspector</div>
      <SidebarTrigger />
    </SidebarHeader>
    <SidebarBody>
      <SidebarGroup>
        <SidebarGroupLabel>Details</SidebarGroupLabel>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton active icon={<FolderIcon />}>Files</SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton icon={<BellIcon />}>Alerts</SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarGroup>
    </SidebarBody>
  </Sidebar>
</SidebarProvider>`

const groupsCode = `<SidebarProvider className="flex h-96">
  <Sidebar>
    <SidebarHeader>
      <div className="min-w-0 flex-1 text-sm font-semibold">Banhaten</div>
      <SidebarTrigger />
    </SidebarHeader>
    <SidebarBody className="grid content-start gap-[var(--bh-space-5xl-24)]">
      <SidebarGroup>
        <SidebarGroupLabel>Workspace</SidebarGroupLabel>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton active icon={<HomeIcon />}>Overview</SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton icon={<FolderIcon />}>Projects</SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarGroup>
      <SidebarGroup>
        <SidebarGroupLabel>People</SidebarGroupLabel>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton icon={<UsersIcon />}>Members</SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton icon={<BellIcon />}>Notifications</SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarGroup>
    </SidebarBody>
    <SidebarFooter>
      <SidebarMenu>
        <SidebarMenuItem>
          <SidebarMenuButton icon={<LifeBuoyIcon />}>Support</SidebarMenuButton>
        </SidebarMenuItem>
        <SidebarMenuItem>
          <SidebarMenuButton icon={<SettingsIcon />}>Settings</SidebarMenuButton>
        </SidebarMenuItem>
      </SidebarMenu>
    </SidebarFooter>
  </Sidebar>
  <SidebarInset className="...">App content</SidebarInset>
</SidebarProvider>`

const statesCode = `<SidebarMenu>
  <SidebarMenuItem>
    <SidebarMenuButton active icon={<HomeIcon />}>
      Active · aria-current="page"
    </SidebarMenuButton>
  </SidebarMenuItem>
  <SidebarMenuItem>
    <SidebarMenuButton icon={<FolderIcon />}>Default</SidebarMenuButton>
  </SidebarMenuItem>
  <SidebarMenuItem>
    <SidebarMenuButton disabled icon={<UsersIcon />}>
      Disabled
    </SidebarMenuButton>
  </SidebarMenuItem>
  <SidebarMenuItem>
    <SidebarMenuButton>No icon</SidebarMenuButton>
  </SidebarMenuItem>
</SidebarMenu>`

const railCode = `<SidebarProvider className="flex h-72">
  <div className="relative">
    <Sidebar>{/* header, body */}</Sidebar>
    <SidebarRail />
  </div>
  <SidebarInset className="...">
    Drag or click the rail on the sidebar edge (visible from the lg breakpoint up).
  </SidebarInset>
</SidebarProvider>`

const rtlCode = `<SidebarProvider className="flex h-80" dir="rtl">
  <Sidebar>
    <SidebarHeader>
      <div className="min-w-0 flex-1 text-sm font-semibold">بنهاتن</div>
      <SidebarTrigger />
    </SidebarHeader>
    <SidebarBody>
      <SidebarGroup>
        <SidebarGroupLabel>مساحة العمل</SidebarGroupLabel>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton active icon={<HomeIcon />}>نظرة عامة</SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton icon={<UsersIcon />}>الأعضاء</SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton icon={<SettingsIcon />}>الإعدادات</SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarGroup>
    </SidebarBody>
    <SidebarFooter>
      <SidebarMenuButton icon={<LifeBuoyIcon />}>الدعم</SidebarMenuButton>
    </SidebarFooter>
  </Sidebar>
  <SidebarInset className="...">محتوى التطبيق</SidebarInset>
</SidebarProvider>`

export function SidebarPage() {
  return (
    <ComponentDocPage
      componentId="sidebar"
      title="Sidebar"
      description="Composable app sidebar with uncontrolled and controlled collapse, icon-only collapsed state, menu groups and labels, active and disabled items, a desktop resize rail, logical start/end placement, and RTL mirroring on generated sidebar tokens."
      base={{
        children: (
          <SidebarProvider className="flex h-80 w-full" defaultCollapsed={false}>
            <Sidebar>
              <SidebarHeader>
                <div className="min-w-0 flex-1 text-sm font-semibold group-data-[collapsed=true]/sidebar:hidden">
                  Banhaten
                </div>
                <SidebarTrigger />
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
                      <SidebarMenuButton icon={<UsersIcon />}>
                        Members
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                    <SidebarMenuItem>
                      <SidebarMenuButton icon={<SettingsIcon />}>
                        Settings
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  </SidebarMenu>
                </SidebarGroup>
              </SidebarBody>
              <SidebarFooter>
                <SidebarMenuButton icon={<SettingsIcon />}>Admin</SidebarMenuButton>
              </SidebarFooter>
            </Sidebar>
            <SidebarInset className={insetClassName}>App content</SidebarInset>
          </SidebarProvider>
        ),
        code: baseCode,
        description:
          "The expanded shell: header with the collapse trigger, one labelled group, a footer action, and the inset that holds page content. Every alternative below varies one axis of this same composition.",
      }}
      anatomy={{
        description:
          "Measured from a single sidebar menu button, the one tokenized box in the sidebar with a fixed height, gap, and inline padding. The rail itself is sized by the page, so it has no intrinsic spec to read.",
        measureSelector: "[data-slot=sidebar-menu-button]",
        options: [
          {
            id: "state",
            label: "State",
            values: [
              { id: "default", label: "default" },
              { id: "active", label: "active" },
            ],
          },
          {
            id: "icon",
            label: "Icon",
            values: [
              { id: "with-icon", label: "With icon" },
              { id: "text-only", label: "Text only" },
            ],
          },
        ],
        render: (selection) => (
          // A fixed width is required: the button is `w-full`, and the
          // measurement rack shrinks to fit its content.
          <div style={{ width: 220 }}>
            <SidebarProvider defaultCollapsed={false}>
              <SidebarMenu>
                <SidebarMenuItem>
                  <SidebarMenuButton
                    active={selection.state === "active"}
                    icon={
                      selection.icon === "with-icon" ? (
                        <HomeIcon data-anatomy-label="icon" />
                      ) : undefined
                    }
                  >
                    Overview
                  </SidebarMenuButton>
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarProvider>
          </div>
        ),
      }}
      alternatives={sidebarAlternatives}
    />
  )
}

const sidebarAlternatives: DocAlternative[] = [
  {
    id: "collapsed",
    title: "Collapsed",
    description:
      "`defaultCollapsed` starts the rail icon-only: labels and group labels unmount, the surface swaps to the collapsed background token, and each button centers its icon.",
    code: collapsedCode,
    children: (
      <SidebarProvider className="flex h-80 w-full" defaultCollapsed>
        <Sidebar>
          <SidebarHeader>
            <SidebarTrigger />
          </SidebarHeader>
          <SidebarBody>
            <SidebarGroup>
              <SidebarGroupLabel>Workspace</SidebarGroupLabel>
              <SidebarMenu>
                <SidebarMenuItem>
                  <SidebarMenuButton
                    active
                    aria-label="Overview"
                    icon={<HomeIcon />}
                  >
                    Overview
                  </SidebarMenuButton>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <SidebarMenuButton aria-label="Members" icon={<UsersIcon />}>
                    Members
                  </SidebarMenuButton>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <SidebarMenuButton aria-label="Settings" icon={<SettingsIcon />}>
                    Settings
                  </SidebarMenuButton>
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarGroup>
          </SidebarBody>
        </Sidebar>
        <SidebarInset className={insetClassName}>Collapsed shell</SidebarInset>
      </SidebarProvider>
    ),
  },
  {
    id: "controlled",
    title: "Controlled collapse",
    description:
      "`collapsed` plus `onCollapsedChange` hands the state to the app, so a layout preference or a media query can drive the same rail the trigger drives.",
    code: controlledCode,
    children: <ControlledSidebarExample />,
  },
  {
    id: "side-end",
    title: "Placement",
    description:
      "`side=\"end\"` pins the surface to the reading end edge and pushes it there with a logical margin, for inspector rails beside the main content.",
    code: sideEndCode,
    children: (
      <SidebarProvider className="flex h-80 w-full">
        <SidebarInset className={insetClassName}>App content</SidebarInset>
        <Sidebar side="end">
          <SidebarHeader>
            <div className="min-w-0 flex-1 text-sm font-semibold group-data-[collapsed=true]/sidebar:hidden">
              Inspector
            </div>
            <SidebarTrigger />
          </SidebarHeader>
          <SidebarBody>
            <SidebarGroup>
              <SidebarGroupLabel>Details</SidebarGroupLabel>
              <SidebarMenu>
                <SidebarMenuItem>
                  <SidebarMenuButton active icon={<FolderIcon />}>
                    Files
                  </SidebarMenuButton>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <SidebarMenuButton icon={<BellIcon />}>Alerts</SidebarMenuButton>
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarGroup>
          </SidebarBody>
        </Sidebar>
      </SidebarProvider>
    ),
  },
  {
    id: "groups",
    title: "Groups and footer",
    description:
      "Several `SidebarGroup` blocks with their own labels, plus a bordered footer menu that stays pinned while the body scrolls.",
    code: groupsCode,
    children: (
      <SidebarProvider className="flex h-96 w-full">
        <Sidebar>
          <SidebarHeader>
            <div className="min-w-0 flex-1 text-sm font-semibold group-data-[collapsed=true]/sidebar:hidden">
              Banhaten
            </div>
            <SidebarTrigger />
          </SidebarHeader>
          <SidebarBody className="grid content-start gap-[var(--bh-space-5xl-24)]">
            <SidebarGroup>
              <SidebarGroupLabel>Workspace</SidebarGroupLabel>
              <SidebarMenu>
                <SidebarMenuItem>
                  <SidebarMenuButton active icon={<HomeIcon />}>
                    Overview
                  </SidebarMenuButton>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <SidebarMenuButton icon={<FolderIcon />}>
                    Projects
                  </SidebarMenuButton>
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarGroup>
            <SidebarGroup>
              <SidebarGroupLabel>People</SidebarGroupLabel>
              <SidebarMenu>
                <SidebarMenuItem>
                  <SidebarMenuButton icon={<UsersIcon />}>
                    Members
                  </SidebarMenuButton>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <SidebarMenuButton icon={<BellIcon />}>
                    Notifications
                  </SidebarMenuButton>
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarGroup>
          </SidebarBody>
          <SidebarFooter>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton icon={<LifeBuoyIcon />}>
                  Support
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton icon={<SettingsIcon />}>
                  Settings
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarFooter>
        </Sidebar>
        <SidebarInset className={insetClassName}>App content</SidebarInset>
      </SidebarProvider>
    ),
  },
  {
    id: "states",
    title: "Item states",
    description:
      "`active` sets both `data-active` and `aria-current=\"page\"`, `disabled` is the native button state, and the icon slot is optional.",
    code: statesCode,
    children: (
      <SidebarProvider className="w-full max-w-xs">
        <Sidebar className="h-auto min-h-0">
          <SidebarBody>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton active icon={<HomeIcon />}>
                  Active · aria-current
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton icon={<FolderIcon />}>Default</SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton disabled icon={<UsersIcon />}>
                  Disabled
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton>No icon</SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarBody>
        </Sidebar>
      </SidebarProvider>
    ),
  },
  {
    id: "rail",
    title: "Resize rail",
    description:
      "`SidebarRail` is an edge-hugging toggle for pointer users. It is absolutely positioned against the sidebar edge, so give it a relative wrapper; it only shows from the lg breakpoint up.",
    code: railCode,
    children: (
      <SidebarProvider className="flex h-72 w-full">
        <div className="relative">
          <Sidebar>
            <SidebarHeader>
              <div className="min-w-0 flex-1 text-sm font-semibold group-data-[collapsed=true]/sidebar:hidden">
                Banhaten
              </div>
              <SidebarTrigger />
            </SidebarHeader>
            <SidebarBody>
              <SidebarMenu>
                <SidebarMenuItem>
                  <SidebarMenuButton active icon={<HomeIcon />}>
                    Overview
                  </SidebarMenuButton>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <SidebarMenuButton icon={<FolderIcon />}>
                    Projects
                  </SidebarMenuButton>
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarBody>
          </Sidebar>
          <SidebarRail />
        </div>
        <SidebarInset className={insetClassName}>
          Click the rail on the sidebar edge (visible from the lg breakpoint up).
        </SidebarInset>
      </SidebarProvider>
    ),
  },
  {
    id: "rtl",
    title: "RTL",
    description:
      "`dir=\"rtl\"` on the provider mirrors the whole shell: the sidebar moves to the right edge, item padding and icon gap flip, and the trigger glyph flips with it.",
    code: rtlCode,
    children: (
      <SidebarProvider className="flex h-80 w-full" dir="rtl">
        <Sidebar>
          <SidebarHeader>
            <div className="min-w-0 flex-1 text-sm font-semibold group-data-[collapsed=true]/sidebar:hidden">
              بنهاتن
            </div>
            <SidebarTrigger />
          </SidebarHeader>
          <SidebarBody>
            <SidebarGroup>
              <SidebarGroupLabel>مساحة العمل</SidebarGroupLabel>
              <SidebarMenu>
                <SidebarMenuItem>
                  <SidebarMenuButton active icon={<HomeIcon />}>
                    نظرة عامة
                  </SidebarMenuButton>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <SidebarMenuButton icon={<UsersIcon />}>
                    الأعضاء
                  </SidebarMenuButton>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <SidebarMenuButton icon={<SettingsIcon />}>
                    الإعدادات
                  </SidebarMenuButton>
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarGroup>
          </SidebarBody>
          <SidebarFooter>
            <SidebarMenuButton icon={<LifeBuoyIcon />}>الدعم</SidebarMenuButton>
          </SidebarFooter>
        </Sidebar>
        <SidebarInset className={insetClassName}>محتوى التطبيق</SidebarInset>
      </SidebarProvider>
    ),
  },
]

function ControlledSidebarExample() {
  const [collapsed, setCollapsed] = React.useState(false)

  return (
    <div className="grid w-full gap-3">
      <div className="flex flex-wrap items-center gap-2">
        <Button
          onClick={() => setCollapsed((value) => !value)}
          size="xs"
          type="button"
        >
          {collapsed ? "Expand" : "Collapse"}
        </Button>
        <p className="text-sm text-muted-foreground">
          collapsed: <code>{String(collapsed)}</code>
        </p>
      </div>
      <SidebarProvider
        className="flex h-72 w-full"
        collapsed={collapsed}
        onCollapsedChange={setCollapsed}
      >
        <Sidebar>
          <SidebarHeader>
            <div className="min-w-0 flex-1 text-sm font-semibold group-data-[collapsed=true]/sidebar:hidden">
              Banhaten
            </div>
            <SidebarTrigger />
          </SidebarHeader>
          <SidebarBody>
            <SidebarGroup>
              <SidebarGroupLabel>Workspace</SidebarGroupLabel>
              <SidebarMenu>
                <SidebarMenuItem>
                  <SidebarMenuButton
                    active
                    aria-label="Overview"
                    icon={<HomeIcon />}
                  >
                    Overview
                  </SidebarMenuButton>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <SidebarMenuButton aria-label="Projects" icon={<FolderIcon />}>
                    Projects
                  </SidebarMenuButton>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <SidebarMenuButton aria-label="Members" icon={<UsersIcon />}>
                    Members
                  </SidebarMenuButton>
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarGroup>
          </SidebarBody>
        </Sidebar>
        <SidebarInset className={insetClassName}>App content</SidebarInset>
      </SidebarProvider>
    </div>
  )
}
