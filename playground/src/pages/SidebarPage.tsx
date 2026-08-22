import * as React from "react"
import {
  BarChart3Icon,
  BotIcon,
  BugIcon,
  CircleGaugeIcon,
  CreditCardIcon,
  DatabaseIcon,
  EyeIcon,
  FileIcon,
  FolderIcon,
  HelpCircleIcon,
  ImageIcon,
  InboxIcon,
  KeyRoundIcon,
  LayoutGridIcon,
  MoreHorizontalIcon,
  PaletteIcon,
  PlusIcon,
  SettingsIcon,
  SlidersHorizontalIcon,
  SparklesIcon,
  TestTube2Icon,
  UsersIcon,
  WrenchIcon,
  ZapIcon,
} from "lucide-react"

import { ComponentDocPage, type DocAlternative } from "./shared/component-doc-page"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Sidebar,
  SidebarBody,
  SidebarFooter,
  SidebarFooterUser,
  SidebarGroup,
  SidebarGroupAction,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarHeaderBrand,
  SidebarHeaderWorkspaceSwitch,
  SidebarInset,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuTreeItem,
  SidebarProvider,
  SidebarTreeGroup,
} from "@/components/ui/sidebar"

type MenuVariant = "default" | "avatar" | "level2" | "level2-line"
type MenuState = "default" | "hover" | "active" | "focus"

const previewHeight = "h-[600px]"

const baseCode = `import { BarChart3Icon, CreditCardIcon, LayoutGridIcon } from "lucide-react"

import {
  Sidebar,
  SidebarBody,
  SidebarFooter,
  SidebarFooterUser,
  SidebarGroup,
  SidebarHeader,
  SidebarHeaderWorkspaceSwitch,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarProvider,
} from "@/components/ui/sidebar"

export function WorkspaceSidebar() {
  return (
    <SidebarProvider className="h-[600px]">
      <Sidebar>
        <SidebarHeader>
          <SidebarHeaderWorkspaceSwitch
            image={<img alt="" src="/workspace.png" />}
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
                <SidebarMenuButton icon={<BarChart3Icon />}>Reports</SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton icon={<CreditCardIcon />} supportText="⌘2">
                  Transactions
                </SidebarMenuButton>
                <SidebarMenuSub>
                  <SidebarMenuSubButton showLine>Payments</SidebarMenuSubButton>
                  <SidebarMenuSubButton active showLine>Refunds</SidebarMenuSubButton>
                </SidebarMenuSub>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroup>
        </SidebarBody>
        <SidebarFooter>
          <SidebarFooterUser avatar={<Avatar />} name="Olivia Rhye" supportText="olivia@acme.com" />
        </SidebarFooter>
      </Sidebar>
    </SidebarProvider>
  )
}`

const collapsedCode = `<SidebarProvider className="h-[600px]" defaultCollapsed>
  <WorkspaceNavigationSidebar />
</SidebarProvider>

// Brand, workspace, menu, avatar, and footer controls all resolve to the
// Figma 48px rail. Nested rows and labels unmount; menu labels become tooltips.`

const nestedCode = `<SidebarMenuItem>
  <SidebarMenuButton icon={<CreditCardIcon />}>Transactions</SidebarMenuButton>
  <SidebarMenuSub>
    <SidebarMenuSubButton>Overview</SidebarMenuSubButton>
    <SidebarMenuSubButton active>Payments</SidebarMenuSubButton>
  </SidebarMenuSub>
</SidebarMenuItem>

<SidebarMenuItem>
  <SidebarMenuButton icon={<CreditCardIcon />}>Transactions</SidebarMenuButton>
  <SidebarMenuSub>
    <SidebarMenuSubButton showLine>Overview</SidebarMenuSubButton>
    <SidebarMenuSubButton active showLine>Payments</SidebarMenuSubButton>
  </SidebarMenuSub>
</SidebarMenuItem>`

const brandSearchCode = `<SidebarHeader>
  <SidebarHeaderBrand brand="Banhaten" logo={<BrandLogo />} searchAction={false} />
  <Input
    className="w-full [--bh-input-width:100%] group-data-[collapsed=true]/sidebar:hidden"
    hasLabel={false}
    kind="shortcut"
    leadingIcon={<SearchLineIcon size="input" />}
    placeholder="Search"
    shortcutKeys={["Mod", "K"]}
  />
  <SidebarMenuButton
    className="hidden group-data-[collapsed=true]/sidebar:flex"
    icon={<SearchLineIcon />}
  >
    Search
  </SidebarMenuButton>
</SidebarHeader>`

const workspaceCode = `<SidebarHeaderWorkspaceSwitch
  image={<WorkspaceImage />}
  label="Acme Inc"
  variant="actions"
/>

<SidebarHeaderWorkspaceSwitch
  image={<WorkspaceImage />}
  label="Acme Inc"
  supportText="Pro plan"
  variant="card"
/>`

const slotsCode = `<SidebarMenuButton
  icon={<InboxIcon />}
  supportText="⌘I"
  badge={<SidebarMenuBadge>12</SidebarMenuBadge>}
  trailingIcon={<MoreHorizontalIcon />}
>
  Inbox
</SidebarMenuButton>

<SidebarMenuButton
  variant="avatar"
  icon={<Avatar />}
  trailingIcon={<MoreHorizontalIcon />}
>
  People
</SidebarMenuButton>`

const groupsCode = `<SidebarGroup>
  <SidebarGroupLabel
    expandable
    actions={
      <>
        <SidebarGroupAction label="Add"><PlusIcon /></SidebarGroupAction>
        <SidebarGroupAction label="More"><MoreHorizontalIcon /></SidebarGroupAction>
      </>
    }
  >
    Projects
  </SidebarGroupLabel>
  <SidebarMenu>{/* items, badges, and avatar rows */}</SidebarMenu>
</SidebarGroup>`

const statesCode = `<SidebarMenuButton state="default">Default</SidebarMenuButton>
<SidebarMenuButton state="hover">Hover</SidebarMenuButton>
<SidebarMenuButton active state="active">Active</SidebarMenuButton>
<SidebarMenuButton state="focus">Focus</SidebarMenuButton>

// The same state matrix is supported by default, avatar, level2,
// level2-line, and tree rows. state is documentation-only; real products
// receive hover and focus from pointer and keyboard interaction.`

const treeCode = `<SidebarTreeGroup expandable label="App">
  <SidebarMenuTreeItem expanded icon={<FolderIcon />} level={1}>
    components
  </SidebarMenuTreeItem>
  <SidebarMenuTreeItem expanded icon={<FolderIcon />} level={2}>
    sidebar
  </SidebarMenuTreeItem>
  <SidebarMenuTreeItem active icon={<FileIcon />} level={3} showChevron={false}>
    sidebar.tsx
  </SidebarMenuTreeItem>
</SidebarTreeGroup>`

const controlledCode = `export function ControlledSidebar() {
  const [collapsed, setCollapsed] = React.useState(false)

  return (
    <SidebarProvider
      collapsed={collapsed}
      onCollapsedChange={setCollapsed}
      className="h-[420px]"
    >
      <Sidebar>
        <SidebarHeader>
          <SidebarHeaderBrand />
        </SidebarHeader>
        {/* body and footer */}
      </Sidebar>
    </SidebarProvider>
  )
}`

const rtlCode = `<SidebarProvider className="flex h-[440px]" dir="rtl">
  <SidebarInset>محتوى التطبيق</SidebarInset>
  <Sidebar side="end">
    <SidebarHeader>
      <SidebarHeaderBrand brand="بنهاتن" />
    </SidebarHeader>
    {/* Logical padding, borders, placement, and chevrons mirror. */}
  </Sidebar>
</SidebarProvider>`

export function SidebarPage() {
  return (
    <ComponentDocPage
      componentId="sidebar"
      title="Sidebar"
      description="The complete Figma sidebar system: 280px expanded and 48px collapsed shells, brand and workspace headers, search, action and card treatments, menu slots, avatar and nested rows, group actions, tree navigation, footers, tooltips, controlled state, logical placement, and RTL."
      base={{
        children: (
          <div
            className="border-y border-s border-[var(--bh-sidebar-border)]"
            data-sidebar-visual="base"
          >
            <WorkspaceNavigationSidebar />
          </div>
        ),
        code: baseCode,
        description:
          "The canonical expanded workspace composition from the Figma examples: action header, default menu rows, a line-guided Level 2 submenu, and a supporting-text user footer.",
      }}
      anatomy={{
        description:
          "Inspect every menu-row shape against the Figma interaction states. Default and avatar rows use the 32/36px expanded heights; nested rows reserve the Level 2 indent and optional guide.",
        measureSelector: "[data-slot=sidebar-menu-button]",
        options: [
          {
            id: "variant",
            label: "Variant",
            values: [
              { id: "default", label: "default" },
              { id: "avatar", label: "avatar" },
              { id: "level2", label: "level2" },
              { id: "level2-line", label: "level2-line" },
            ],
          },
          {
            id: "state",
            label: "State",
            values: [
              { id: "default", label: "default" },
              { id: "hover", label: "hover" },
              { id: "active", label: "active" },
              { id: "focus", label: "focus" },
            ],
          },
          {
            id: "slots",
            label: "Slots",
            values: [
              { id: "label", label: "label" },
              { id: "all", label: "all slots" },
            ],
          },
        ],
        render: (selection) => {
          const variant = selection.variant as MenuVariant
          const state = selection.state as MenuState
          return (
            <div style={{ width: 256 }}>
              <SidebarProvider>
                <SidebarMenu>
                  <SidebarMenuItem>
                    <SidebarMenuButton
                      active={state === "active"}
                      badge={
                        selection.slots === "all" ? (
                          <SidebarMenuBadge>12</SidebarMenuBadge>
                        ) : undefined
                      }
                      icon={
                        variant === "avatar" ? <UserAvatar /> : <InboxIcon />
                      }
                      state={state}
                      supportText={selection.slots === "all" ? "⌘I" : undefined}
                      trailingIcon={
                        selection.slots === "all" ? <MoreHorizontalIcon /> : undefined
                      }
                      variant={variant}
                    >
                      Inbox
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                </SidebarMenu>
              </SidebarProvider>
            </div>
          )
        },
      }}
      alternatives={sidebarAlternatives}
    />
  )
}

const sidebarAlternatives: DocAlternative[] = [
  {
    id: "collapsed",
    title: "Expanded and collapsed shells",
    description:
      "The shell contracts from 280px to the Figma 48px rail. Header and footer controls adopt their compact treatment, labels and nested rows unmount, and each remaining icon receives a tooltip.",
    code: collapsedCode,
    children: (
      <SidebarPair>
        <WorkspaceNavigationSidebar />
        <WorkspaceNavigationSidebar collapsed />
      </SidebarPair>
    ),
  },
  {
    id: "nested",
    title: "Nested menus: plain and line-guided",
    description:
      "Both Level 2 treatments share the same menu API. The line variant draws the continuous neutral guide and replaces the active segment with the brand color.",
    code: nestedCode,
    children: (
      <SidebarPair>
        <NestedNavigationSidebar showLine={false} />
        <NestedNavigationSidebar showLine />
      </SidebarPair>
    ),
  },
  {
    id: "brand-search",
    title: "Brand header with search, tags, and collapsed counterpart",
    description:
      "The Banhaten composition uses the exact brand asset, the design-system shortcut input, grouped build/test/issues menus, semantic Beta and Alpha badges, and an icon-only search action on the rail.",
    code: brandSearchCode,
    children: (
      <SidebarPair>
        <BrandSearchSidebar />
        <BrandSearchSidebar collapsed />
      </SidebarPair>
    ),
  },
  {
    id: "workspace",
    title: "Workspace headers and footer variants",
    description:
      "Workspace switchers support the compact action bar and bordered card treatments. User footers support a 48px supporting-text row or a bordered 40px default row; all four have rail states.",
    code: workspaceCode,
    children: <HeaderFooterMatrix />,
  },
  {
    id: "menu-slots",
    title: "Menu slots and avatar rows",
    description:
      "Rows can combine a glyph or avatar, label, supporting text, count badge, trailing action, active semantics, and compact rail behavior without custom layout markup.",
    code: slotsCode,
    children: (
      <SidebarPair>
        <WorkspaceWithoutHeaderSearchSidebar />
        <WorkspaceWithoutHeaderSearchSidebar collapsed />
      </SidebarPair>
    ),
  },
  {
    id: "groups",
    title: "Groups, disclosure, actions, and tags",
    description:
      "Group labels can reveal a disclosure affordance and one or more design-system icon actions. This preview pins them visible so every Figma slot can be inspected alongside badges and avatar items.",
    code: groupsCode,
    children: (
      <SidebarPair>
        <GroupedBrandSidebar />
        <GroupedBrandSidebar collapsed />
      </SidebarPair>
    ),
  },
  {
    id: "states",
    title: "All menu variants and interaction states",
    description:
      "A deterministic QA matrix for default, avatar, Level 2, and Level 2 line rows across default, hover, active, and focus. Product hover and focus remain native CSS interactions.",
    code: statesCode,
    children: <MenuVariantStateMatrix />,
  },
  {
    id: "tree",
    title: "Four-level tree navigation",
    description:
      "Tree groups add a 28px hierarchy row, four indentation levels, expanded and leaf semantics, active selection, and logical chevrons for project and file browsers.",
    code: treeCode,
    children: <TreeNavigationSidebar />,
  },
  {
    id: "controlled",
    title: "Controlled collapse",
    description:
      "Use collapsed with onCollapsedChange when an application preference or responsive layout owns the shell state. SidebarTrigger updates that same controlled value.",
    code: controlledCode,
    children: <ControlledSidebarExample />,
  },
  {
    id: "rtl-end",
    title: "RTL and logical end placement",
    description:
      "Logical inline padding, borders, placement, labels, submenu guides, and directional glyphs mirror when dir is RTL; side=end keeps the sidebar on the reading-end edge.",
    code: rtlCode,
    children: <RtlEndSidebar />,
  },
]

function WorkspaceNavigationSidebar({
  collapsed = false,
}: {
  collapsed?: boolean
}) {
  return (
    <SidebarProvider
      className={`${previewHeight} shrink-0`}
      defaultCollapsed={collapsed}
    >
      <Sidebar data-figma-example="workspace-navigation">
        <SidebarHeader>
          <SidebarHeaderWorkspaceSwitch
            image={<WorkspaceImage />}
            label="Acme Inc"
          />
        </SidebarHeader>
        <SidebarBody>
          <SidebarGroup>
            <SidebarMenu>
              <MenuItem icon={<LayoutGridIcon />} label="Overview" />
              <MenuItem icon={<BarChart3Icon />} label="Reports" />
              <SidebarMenuItem>
                <SidebarMenuButton
                  icon={<CreditCardIcon />}
                  supportText="⌘2"
                >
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
                  <SidebarMenuItem>
                    <SidebarMenuSubButton showLine>
                      Payouts
                    </SidebarMenuSubButton>
                  </SidebarMenuItem>
                </SidebarMenuSub>
              </SidebarMenuItem>
              <MenuItem icon={<UsersIcon />} label="Customers" />
              <MenuItem
                badge={<SidebarMenuBadge>8</SidebarMenuBadge>}
                icon={<InboxIcon />}
                label="Inbox"
              />
              <MenuItem icon={<SlidersHorizontalIcon />} label="Settings" />
            </SidebarMenu>
          </SidebarGroup>
        </SidebarBody>
        <SidebarFooter>
          <SidebarFooterUser
            avatar={<UserAvatar name="Olivia Rhye" />}
            name="Olivia Rhye"
            supportText="olivia@acme.com"
          />
        </SidebarFooter>
      </Sidebar>
    </SidebarProvider>
  )
}

function NestedNavigationSidebar({ showLine }: { showLine: boolean }) {
  return (
    <SidebarProvider className="h-[430px] shrink-0">
      <Sidebar>
        <SidebarHeader>
          <SidebarHeaderWorkspaceSwitch
            image={<WorkspaceImage />}
            label="Acme Inc"
          />
        </SidebarHeader>
        <SidebarBody>
          <SidebarGroup>
            <SidebarMenu>
              <MenuItem icon={<LayoutGridIcon />} label="Overview" />
              <SidebarMenuItem>
                <SidebarMenuButton active icon={<CreditCardIcon />}>
                  Transactions
                </SidebarMenuButton>
                <SidebarMenuSub>
                  {[
                    ["All transactions", false],
                    ["Payments", true],
                    ["Refunds", false],
                    ["Payouts", false],
                  ].map(([label, active]) => (
                    <SidebarMenuItem key={String(label)}>
                      <SidebarMenuSubButton
                        active={Boolean(active)}
                        showLine={showLine}
                      >
                        {label}
                      </SidebarMenuSubButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenuSub>
              </SidebarMenuItem>
              <MenuItem icon={<SettingsIcon />} label="Settings" />
            </SidebarMenu>
          </SidebarGroup>
        </SidebarBody>
        <SidebarFooter>
          <SidebarFooterUser
            avatar={<UserAvatar name="Olivia Rhye" />}
            name="Olivia Rhye"
            variant="default"
          />
        </SidebarFooter>
      </Sidebar>
    </SidebarProvider>
  )
}

function BrandSearchSidebar({ collapsed = false }: { collapsed?: boolean }) {
  return (
    <SidebarProvider
      className={`${previewHeight} shrink-0`}
      defaultCollapsed={collapsed}
    >
      <Sidebar data-figma-example="brand-search">
        <SidebarHeader>
          <SidebarHeaderBrand
            brand="Banhaten"
            logo={<BrandLogo />}
            searchAction={false}
          />
          <Input
            aria-label="Search navigation"
            className="w-full [--bh-input-width:100%] group-data-[collapsed=true]/sidebar:hidden"
            hasLabel={false}
            kind="shortcut"
            leadingIcon={<SearchLineIcon size="input" />}
            placeholder="Search"
            shortcutKeys={["Mod", "K"]}
          />
          <SidebarMenuButton
            className="hidden group-data-[collapsed=true]/sidebar:flex"
            icon={<SearchLineIcon />}
          >
            Search
          </SidebarMenuButton>
        </SidebarHeader>
        <SidebarBody>
          <SidebarGroup>
            <SidebarGroupLabel>Build</SidebarGroupLabel>
            <SidebarMenu>
              <MenuItem active icon={<LayoutGridIcon />} label="Overview" />
              <MenuItem icon={<PaletteIcon />} label="Design system" />
              <MenuItem icon={<WrenchIcon />} label="Components" />
            </SidebarMenu>
          </SidebarGroup>
          <SidebarGroup>
            <SidebarGroupLabel>Test</SidebarGroupLabel>
            <SidebarMenu>
              <MenuItem
                badge={<Badge color="purple" size="xs">Beta</Badge>}
                icon={<TestTube2Icon />}
                label="Playground"
              />
              <MenuItem icon={<EyeIcon />} label="Visual tests" />
            </SidebarMenu>
          </SidebarGroup>
          <SidebarGroup>
            <SidebarGroupLabel>Issues</SidebarGroupLabel>
            <SidebarMenu>
              <MenuItem
                badge={<Badge color="fuchsia" size="xs">Alpha</Badge>}
                icon={<BugIcon />}
                label="Reports"
              />
              <MenuItem icon={<ZapIcon />} label="Activity" />
            </SidebarMenu>
          </SidebarGroup>
        </SidebarBody>
        <SidebarFooter>
          <SidebarFooterUser
            avatar={<UserAvatar />}
            name="Ahmad Galal"
            supportText="ahmad@banhaten.com"
          />
        </SidebarFooter>
      </Sidebar>
    </SidebarProvider>
  )
}

function WorkspaceWithoutHeaderSearchSidebar({
  collapsed = false,
}: {
  collapsed?: boolean
}) {
  return (
    <SidebarProvider
      className="h-[500px] shrink-0"
      defaultCollapsed={collapsed}
    >
      <Sidebar>
        <SidebarHeader>
          <SidebarHeaderWorkspaceSwitch
            image={<WorkspaceImage />}
            label="Acme Inc"
            searchAction={false}
          />
        </SidebarHeader>
        <SidebarBody>
          <SidebarGroup>
            <SidebarMenu>
              <MenuItem icon={<SearchLineIcon />} label="Search" supportText="⌘K" />
              <MenuItem
                badge={<Badge color="purple" size="xs">New</Badge>}
                icon={<SparklesIcon />}
                label="AI Assistant"
              />
              <MenuItem
                badge={<SidebarMenuBadge>12</SidebarMenuBadge>}
                icon={<InboxIcon />}
                label="Inbox"
              />
            </SidebarMenu>
          </SidebarGroup>
          <SidebarGroup>
            <SidebarGroupLabel>Workspaces</SidebarGroupLabel>
            <SidebarMenu>
              <MenuItem
                active
                icon={<UserAvatar />}
                label="People"
                trailingIcon={<MoreHorizontalIcon />}
                variant="avatar"
              />
              <MenuItem
                icon={<WorkspaceAvatar initials="M" />}
                label="Marketing"
                variant="avatar"
              />
              <MenuItem
                icon={<WorkspaceAvatar initials="D" />}
                label="Design"
                variant="avatar"
              />
            </SidebarMenu>
          </SidebarGroup>
        </SidebarBody>
        <SidebarFooter>
          <SidebarFooterUser
            avatar={<UserAvatar />}
            name="Ahmad Galal"
            variant="default"
          />
        </SidebarFooter>
      </Sidebar>
    </SidebarProvider>
  )
}

function GroupedBrandSidebar({ collapsed = false }: { collapsed?: boolean }) {
  const actions = (
    <>
      <SidebarGroupAction label="Add item">
        <PlusIcon />
      </SidebarGroupAction>
      <SidebarGroupAction label="More options">
        <MoreHorizontalIcon />
      </SidebarGroupAction>
    </>
  )

  return (
    <SidebarProvider
      className={`${previewHeight} shrink-0`}
      defaultCollapsed={collapsed}
    >
      <Sidebar>
        <SidebarHeader>
          <SidebarHeaderBrand
            brand="Banhaten"
            logo={<BrandLogo />}
            searchAction={false}
          />
        </SidebarHeader>
        <SidebarBody>
          <SidebarGroup>
            <SidebarGroupLabel
              actions={actions}
              className="[&_[data-slot=sidebar-group-label-actions]]:opacity-100 [&_[data-slot=sidebar-group-label-expand]]:opacity-100"
              expandable
            >
              Create
            </SidebarGroupLabel>
            <SidebarMenu>
              <MenuItem active icon={<PlusIcon />} label="New project" />
              <MenuItem icon={<ImageIcon />} label="Assets" />
              <MenuItem icon={<PaletteIcon />} label="Styles" />
            </SidebarMenu>
          </SidebarGroup>
          <SidebarGroup>
            <SidebarGroupLabel
              actions={actions}
              className="[&_[data-slot=sidebar-group-label-actions]]:opacity-100 [&_[data-slot=sidebar-group-label-expand]]:opacity-100"
              expandable
            >
              Manage
            </SidebarGroupLabel>
            <SidebarMenu>
              <MenuItem
                badge={<SidebarMenuBadge>24</SidebarMenuBadge>}
                icon={<DatabaseIcon />}
                label="Library"
              />
              <MenuItem icon={<UsersIcon />} label="Members" />
              <MenuItem icon={<KeyRoundIcon />} label="Permissions" />
            </SidebarMenu>
          </SidebarGroup>
          <SidebarGroup>
            <SidebarGroupLabel>Optimize</SidebarGroupLabel>
            <SidebarMenu>
              <MenuItem icon={<CircleGaugeIcon />} label="Performance" />
              <MenuItem
                badge={<Badge color="sky" size="xs">Pro</Badge>}
                icon={<BotIcon />}
                label="Automation"
              />
            </SidebarMenu>
          </SidebarGroup>
        </SidebarBody>
        <SidebarFooter>
          <SidebarMenu>
            <MenuItem icon={<HelpCircleIcon />} label="Help" />
            <MenuItem icon={<SettingsIcon />} label="Settings" />
          </SidebarMenu>
        </SidebarFooter>
      </Sidebar>
    </SidebarProvider>
  )
}

function HeaderFooterMatrix() {
  return (
    <div className="grid w-full gap-[var(--bh-space-4xl-20)] lg:grid-cols-2">
      <HeaderFooterPreview headerVariant="actions" footerVariant="supporting-text" />
      <HeaderFooterPreview headerVariant="card" footerVariant="default" />
      <HeaderFooterPreview
        collapsed
        headerVariant="actions"
        footerVariant="supporting-text"
      />
      <HeaderFooterPreview collapsed headerVariant="card" footerVariant="default" />
    </div>
  )
}

function HeaderFooterPreview({
  collapsed = false,
  footerVariant,
  headerVariant,
}: {
  collapsed?: boolean
  footerVariant: "default" | "supporting-text"
  headerVariant: "actions" | "card"
}) {
  return (
    <div className="grid min-w-0 place-items-center rounded-[var(--bh-radius-lg-8)] bg-[var(--bh-bg-subtle)] p-[var(--bh-space-xl-12)]">
      <SidebarProvider
        className="h-[var(--bh-space-19xl-384)] shrink-0"
        defaultCollapsed={collapsed}
      >
        <Sidebar>
          <SidebarHeader>
            <SidebarHeaderWorkspaceSwitch
              image={<WorkspaceImage />}
              label="Acme Inc"
              supportText="Pro plan"
              variant={headerVariant}
            />
          </SidebarHeader>
          <SidebarBody>
            <SidebarGroup>
              <SidebarMenu>
                <MenuItem active icon={<LayoutGridIcon />} label="Overview" />
                <MenuItem icon={<UsersIcon />} label="Members" />
              </SidebarMenu>
            </SidebarGroup>
          </SidebarBody>
          <SidebarFooter>
            <SidebarFooterUser
              avatar={<UserAvatar name="Olivia Rhye" />}
              name="Olivia Rhye"
              supportText="olivia@acme.com"
              variant={footerVariant}
            />
          </SidebarFooter>
        </Sidebar>
      </SidebarProvider>
    </div>
  )
}

function MenuVariantStateMatrix() {
  const variants: Array<{ id: MenuVariant; label: string }> = [
    { id: "default", label: "Default" },
    { id: "avatar", label: "Avatar" },
    { id: "level2", label: "Level 2" },
    { id: "level2-line", label: "Level 2 · line" },
  ]
  const states: MenuState[] = ["default", "hover", "active", "focus"]

  return (
    <div className="w-full overflow-auto">
      <div className="grid min-w-[760px] grid-cols-[112px_repeat(4,minmax(150px,1fr))] gap-[var(--bh-space-md-8)]">
        <div />
        {states.map((state) => (
          <MatrixLabel key={state}>{state}</MatrixLabel>
        ))}
        {variants.flatMap((variant) => [
          <MatrixLabel key={`${variant.id}-label`}>{variant.label}</MatrixLabel>,
          ...states.map((state) => (
            <div
              className="min-w-0 rounded-[var(--bh-radius-lg-8)] bg-[var(--bh-bg-default)] p-[var(--bh-space-md-8)]"
              key={`${variant.id}-${state}`}
            >
              <SidebarProvider>
                <SidebarMenu>
                  <SidebarMenuItem>
                    <SidebarMenuButton
                      active={state === "active"}
                      badge={
                        variant.id === "default" ? (
                          <SidebarMenuBadge>8</SidebarMenuBadge>
                        ) : undefined
                      }
                      icon={
                        variant.id === "avatar" ? <UserAvatar /> : <InboxIcon />
                      }
                      state={state}
                      trailingIcon={
                        variant.id === "avatar" ? <MoreHorizontalIcon /> : undefined
                      }
                      variant={variant.id}
                    >
                      Inbox
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                </SidebarMenu>
              </SidebarProvider>
            </div>
          )),
        ])}
      </div>
    </div>
  )
}

function TreeNavigationSidebar() {
  return (
    <SidebarProvider className="h-[610px] shrink-0">
      <Sidebar data-figma-example="tree-navigation">
        <SidebarHeader>
          <SidebarHeaderBrand
            brand="Banhaten"
            logo={<BrandLogo />}
            searchAction={false}
          />
          <Button
            className="w-full group-data-[collapsed=true]/sidebar:hidden"
            size="sm"
            variant="secondary"
          >
            <PlusIcon data-icon="inline-start" />
            New Project
          </Button>
        </SidebarHeader>
        <SidebarBody>
          <SidebarTreeGroup expandable label="my-app">
            <SidebarMenuTreeItem expanded icon={<FolderIcon />} level={1}>
              components
            </SidebarMenuTreeItem>
            <SidebarMenuTreeItem expanded icon={<FolderIcon />} level={2}>
              navigation
            </SidebarMenuTreeItem>
            <SidebarMenuTreeItem
              active
              icon={<FileIcon />}
              level={3}
              showChevron={false}
            >
              sidebar.tsx
            </SidebarMenuTreeItem>
            <SidebarMenuTreeItem
              icon={<FileIcon />}
              level={3}
              showChevron={false}
            >
              tabs.tsx
            </SidebarMenuTreeItem>
            <SidebarMenuTreeItem
              icon={<FileIcon />}
              level={4}
              showChevron={false}
            >
              tabs.test.tsx
            </SidebarMenuTreeItem>
          </SidebarTreeGroup>
          <SidebarTreeGroup label="landing-page">
            <SidebarMenuTreeItem expanded icon={<FolderIcon />} level={1}>
              app
            </SidebarMenuTreeItem>
            <SidebarMenuTreeItem icon={<FolderIcon />} level={2}>
              dashboard
            </SidebarMenuTreeItem>
            <SidebarMenuTreeItem
              icon={<FileIcon />}
              level={2}
              showChevron={false}
            >
              page.tsx
            </SidebarMenuTreeItem>
          </SidebarTreeGroup>
        </SidebarBody>
        <SidebarFooter>
          <SidebarMenu>
            <MenuItem icon={<HelpCircleIcon />} label="Help" />
            <MenuItem icon={<SettingsIcon />} label="Settings" />
          </SidebarMenu>
        </SidebarFooter>
      </Sidebar>
    </SidebarProvider>
  )
}

function ControlledSidebarExample() {
  const [collapsed, setCollapsed] = React.useState(false)

  return (
    <div className="grid w-full gap-[var(--bh-space-xl-12)]">
      <div className="flex items-center justify-between gap-[var(--bh-space-md-8)]">
        <p className="text-sm text-[var(--bh-content-subtle)]">
          collapsed: <code>{String(collapsed)}</code>
        </p>
        <Button
          onClick={() => setCollapsed((value) => !value)}
          size="xs"
          type="button"
          variant="secondary"
        >
          {collapsed ? "Expand" : "Collapse"}
        </Button>
      </div>
      <div className="grid place-items-center rounded-[var(--bh-radius-lg-8)] bg-[var(--bh-bg-subtle)] p-[var(--bh-space-xl-12)]">
        <SidebarProvider
          className="h-[420px] shrink-0"
          collapsed={collapsed}
          onCollapsedChange={setCollapsed}
        >
          <Sidebar>
            <SidebarHeader>
              <SidebarHeaderBrand
                brand="Banhaten"
                logo={<BrandLogo />}
                searchAction={false}
              />
            </SidebarHeader>
            <SidebarBody>
              <SidebarGroup>
                <SidebarGroupLabel>Workspace</SidebarGroupLabel>
                <SidebarMenu>
                  <MenuItem active icon={<LayoutGridIcon />} label="Overview" />
                  <MenuItem icon={<UsersIcon />} label="Members" />
                  <MenuItem icon={<SettingsIcon />} label="Settings" />
                </SidebarMenu>
              </SidebarGroup>
            </SidebarBody>
            <SidebarFooter>
              <SidebarFooterUser
                avatar={<UserAvatar name="Olivia Rhye" />}
                name="Olivia Rhye"
              />
            </SidebarFooter>
          </Sidebar>
        </SidebarProvider>
      </div>
    </div>
  )
}

function RtlEndSidebar() {
  return (
    <SidebarProvider className="flex h-[440px] w-full" dir="rtl">
      <SidebarInset className="grid min-h-0 place-items-center bg-[var(--bh-bg-subtle)] p-[var(--bh-space-4xl-20)] text-sm text-[var(--bh-content-subtle)]">
        محتوى التطبيق
      </SidebarInset>
      <Sidebar side="end">
        <SidebarHeader>
          <SidebarHeaderBrand
            brand="بنهاتن"
            logo={<BrandLogo />}
            searchAction={false}
          />
        </SidebarHeader>
        <SidebarBody>
          <SidebarGroup>
            <SidebarGroupLabel>مساحة العمل</SidebarGroupLabel>
            <SidebarMenu>
              <MenuItem active icon={<LayoutGridIcon />} label="نظرة عامة" />
              <SidebarMenuItem>
                <SidebarMenuButton icon={<CreditCardIcon />}>
                  المعاملات
                </SidebarMenuButton>
                <SidebarMenuSub>
                  <SidebarMenuItem>
                    <SidebarMenuSubButton showLine>
                      المدفوعات
                    </SidebarMenuSubButton>
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                    <SidebarMenuSubButton active showLine>
                      المرتجعات
                    </SidebarMenuSubButton>
                  </SidebarMenuItem>
                </SidebarMenuSub>
              </SidebarMenuItem>
              <MenuItem icon={<UsersIcon />} label="الأعضاء" />
            </SidebarMenu>
          </SidebarGroup>
        </SidebarBody>
        <SidebarFooter>
          <SidebarFooterUser
            avatar={<UserAvatar name="أحمد جلال" />}
            name="أحمد جلال"
            supportText="ahmad@banhaten.com"
          />
        </SidebarFooter>
      </Sidebar>
    </SidebarProvider>
  )
}

function MenuItem({
  active = false,
  badge,
  icon,
  label,
  supportText,
  trailingIcon,
  variant = "default",
}: {
  active?: boolean
  badge?: React.ReactNode
  icon: React.ReactNode
  label: string
  supportText?: React.ReactNode
  trailingIcon?: React.ReactNode
  variant?: MenuVariant
}) {
  return (
    <SidebarMenuItem>
      <SidebarMenuButton
        active={active}
        badge={badge}
        icon={icon}
        supportText={supportText}
        tooltip={label}
        trailingIcon={trailingIcon}
        variant={variant}
      >
        {label}
      </SidebarMenuButton>
    </SidebarMenuItem>
  )
}

function SidebarPair({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex w-full flex-wrap items-start justify-center gap-[var(--bh-space-4xl-20)] rounded-[var(--bh-radius-lg-8)] bg-[var(--bh-bg-subtle)] p-[var(--bh-space-4xl-20)]">
      {children}
    </div>
  )
}

function MatrixLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center text-xs font-medium capitalize text-[var(--bh-content-subtle)]">
      {children}
    </div>
  )
}

function BrandLogo() {
  return <img alt="" src="/sidebar/brand-mark.svg" />
}

function SearchLineIcon({
  size = "menu",
}: {
  size?: "input" | "menu"
}) {
  return (
    <span
      aria-hidden="true"
      className={`relative block shrink-0 overflow-hidden ${
        size === "input"
          ? "!size-[var(--bh-input-icon-size)]"
          : "!size-[var(--bh-sidebar-icon-size)]"
      }`}
      data-figma-icon="search-line"
    >
      <span className="absolute inset-[8.33%_7.03%_7.03%_8.33%]">
        <img
          alt=""
          className="absolute inset-0 block size-full max-w-none"
          src="/sidebar/search-line-vector.svg"
        />
      </span>
    </span>
  )
}

function WorkspaceImage() {
  return <img alt="" src="/sidebar/workspace.png" />
}

function UserAvatar({ name = "Ahmad Galal" }: { name?: string }) {
  const initials = name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase()

  return (
    <Avatar aria-hidden="true" className="size-full" size="sm">
      <AvatarImage alt="" src="/sidebar/avatar.png" />
      <AvatarFallback size="sm">{initials}</AvatarFallback>
    </Avatar>
  )
}

function WorkspaceAvatar({ initials }: { initials: string }) {
  return (
    <Avatar aria-hidden="true" className="size-full" shape="rounded" size="xs">
      <AvatarFallback className="bg-[var(--bh-bg-brand-subtle)] text-[var(--bh-content-brand-default)]" size="xs">
        {initials}
      </AvatarFallback>
    </Avatar>
  )
}
