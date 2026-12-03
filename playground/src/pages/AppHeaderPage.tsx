import {
  Add as AddIcon,
  BarChart as BarChartIcon,
  BeachAccess as BeachAccessIcon,
  Dashboard as DashboardIcon,
  Group as GroupIcon,
  KeyboardArrowDown as KeyboardArrowDownIcon,
  Notifications as NotificationsIcon,
  Payments as PaymentsIcon,
  Search as SearchIcon,
} from "@nine-thirty-five/material-symbols-react/rounded/500"

import { Breadcrumbs } from "@/banban-components/Breadcrumbs"
import {
  AppHeader,
  AppHeaderAction,
  AppHeaderBrand,
  AppHeaderEnd,
  AppHeaderMenuButton,
  AppHeaderNav,
  AppHeaderNavItem,
  AppHeaderNavMore,
  AppHeaderSearch,
  AppHeaderStart,
} from "@/components/ui/app-header"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  MenuContent,
  MenuItem,
  MenuItemText,
  MenuItemTitle,
  MenuPortal,
  MenuRoot,
  MenuTrigger,
} from "@/components/ui/menu"
import { Select, SelectMenuItem } from "@/components/ui/select"
import {
  Sidebar,
  SidebarBody,
  SidebarHeader,
  SidebarHeaderBrand,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
} from "@/components/ui/sidebar"
import { castPortrait, castPortraitPath } from "../lib/portraits"
import {
  ComponentDocPage,
  type DocAlternative,
} from "./shared/component-doc-page"

/* ------------------------------------------------------------------ */
/* Shared pieces                                                       */
/* ------------------------------------------------------------------ */

const sections = [
  { label: "Overview", icon: <DashboardIcon aria-hidden="true" /> },
  { label: "Employees", icon: <GroupIcon aria-hidden="true" /> },
  { label: "Payroll", icon: <PaymentsIcon aria-hidden="true" /> },
  { label: "Time off", icon: <BeachAccessIcon aria-hidden="true" /> },
  { label: "Reports", icon: <BarChartIcon aria-hidden="true" /> },
]

// The Banhaten mark, drawn on the brand color so it follows the theme.
function BanhatenMark() {
  return (
    <span className="inline-flex size-[var(--bh-space-6xl-32)] items-center justify-center rounded-[var(--bh-radius-lg-8)] bg-[var(--bh-bg-brand-default)] text-[var(--bh-content-on-brand)]">
      <svg aria-hidden="true" className="size-full" fill="currentColor" viewBox="0 0 28 28">
        <path d="M14 10.69 10.69 7.39 14 4.08l3.31 3.31L14 10.69Z" />
        <path d="M20.61 10.69h-3.3v-3.3h3.3v3.3Z" />
        <path d="m20.61 17.31 3.31-3.31-3.31-3.31L17.31 14l3.3 3.31Z" />
        <path d="M17.31 20.61h3.3v-3.3h-3.3v3.3Z" />
        <path d="M10.69 20.61 14 23.92l3.31-3.31L14 17.31l-3.31 3.3Z" />
        <path d="M7.39 17.31v3.3h3.3v-3.3h-3.3Z" />
        <path d="M7.39 10.69 10.69 14l-3.3 3.31L4.08 14l3.31-3.31Z" />
        <path d="M7.39 10.69v-3.3h3.3v3.3h-3.3Z" />
      </svg>
    </span>
  )
}

function Brand({ name = false }: { name?: boolean }) {
  return (
    <AppHeaderBrand asChild>
      <a aria-label={name ? undefined : "Banhaten home"} href="#">
        <BanhatenMark />
        {name ? "Banhaten" : null}
      </a>
    </AppHeaderBrand>
  )
}

function Sections({ icons = false }: { icons?: boolean }) {
  return (
    <AppHeaderNav aria-label="Sections">
      {sections.map((section, index) => (
        <AppHeaderNavItem
          collapse={index > 2}
          current={index === 0}
          href="#"
          icon={icons ? section.icon : undefined}
          key={section.label}
        >
          {section.label}
        </AppHeaderNavItem>
      ))}
      <MoreMenu />
    </AppHeaderNav>
  )
}

function Account() {
  return (
    <Avatar aria-label="Ahmed Galal" size="md">
      <AvatarImage alt="" src={castPortrait("Ahmed Galal")} />
      <AvatarFallback size="md">AG</AvatarFallback>
    </Avatar>
  )
}

function Notifications() {
  return (
    <AppHeaderAction
      aria-label="Notifications, 3 unread"
      count={3}
      icon={<NotificationsIcon />}
    />
  )
}

function AccountPicker() {
  return (
    <Select
      aria-label="Account"
      className="[--bh-select-width:var(--bh-space-14xl-192)] @max-4xl/app-header:hidden"
      hasHelperText={false}
      hasLabel={false}
      value="Account 9282013"
    >
      <SelectMenuItem itemType="default" label="Account 9282013" selected />
      <SelectMenuItem itemType="default" label="Account 4410027" />
    </Select>
  )
}

// The mark is an inline SVG on --bh-bg-brand-default; the registry example has its full code.
const markCode = `<BanhatenMark />`

const brandCode = `<AppHeaderBrand asChild>
        <a aria-label="Banhaten home" href="/">
          ${markCode}
        </a>
      </AppHeaderBrand>`

const sectionsCode = `<AppHeaderNav aria-label="Sections">
        <AppHeaderNavItem current href="/overview">Overview</AppHeaderNavItem>
        <AppHeaderNavItem href="/employees">Employees</AppHeaderNavItem>
        <AppHeaderNavItem href="/payroll">Payroll</AppHeaderNavItem>
        <AppHeaderNavItem collapse href="/time-off">Time off</AppHeaderNavItem>
        <AppHeaderNavItem collapse href="/reports">Reports</AppHeaderNavItem>
        {/* A Menu listing Time off and Reports; see Narrow headers. */}
        <MoreMenu />
      </AppHeaderNav>`

const accountCode = `<Avatar aria-label="Ahmed Galal" size="md">
        <AvatarImage alt="" src="${castPortraitPath("Ahmed Galal")}" />
        <AvatarFallback size="md">AG</AvatarFallback>
      </Avatar>`

const notificationsCode = `<AppHeaderAction
        aria-label="Notifications, 3 unread"
        count={3}
        icon={<NotificationsIcon />}
      />`

/* ------------------------------------------------------------------ */
/* Base example                                                        */
/* ------------------------------------------------------------------ */

const baseCode = `import {
  Notifications as NotificationsIcon,
  Search as SearchIcon,
} from "@nine-thirty-five/material-symbols-react/rounded/500"

import {
  AppHeader,
  AppHeaderAction,
  AppHeaderBrand,
  AppHeaderEnd,
  AppHeaderMenuButton,
  AppHeaderNav,
  AppHeaderNavItem,
  AppHeaderStart,
} from "@/components/ui/app-header"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Select, SelectMenuItem } from "@/components/ui/select"

export function ProductHeader() {
  return (
    <AppHeader>
      <AppHeaderStart>
        <AppHeaderMenuButton aria-label="Open menu" onClick={openMenu} />
        ${brandCode.replace(/\n/g, "\n  ")}
        ${sectionsCode.replace(/\n/g, "\n  ")}
      </AppHeaderStart>
      <AppHeaderEnd>
        <Select
          aria-label="Account"
          className="[--bh-select-width:var(--bh-space-14xl-192)] @max-4xl/app-header:hidden"
          hasHelperText={false}
          hasLabel={false}
          value="Account 9282013"
        >
          <SelectMenuItem itemType="default" label="Account 9282013" selected />
          <SelectMenuItem itemType="default" label="Account 4410027" />
        </Select>
        <AppHeaderAction aria-label="Search" icon={<SearchIcon />} />
        ${notificationsCode.replace(/\n/g, "\n  ")}
        ${accountCode.replace(/\n/g, "\n  ")}
      </AppHeaderEnd>
    </AppHeader>
  )
}`

function ProductHeader() {
  return (
    <AppHeader>
      <AppHeaderStart>
        <AppHeaderMenuButton aria-label="Open menu" />
        <Brand />
        <Sections />
      </AppHeaderStart>
      <AppHeaderEnd>
        <AccountPicker />
        <AppHeaderAction aria-label="Search" icon={<SearchIcon />} />
        <Notifications />
        <Account />
      </AppHeaderEnd>
    </AppHeader>
  )
}

function WorkspaceBar() {
  return (
    <AppHeader>
      <AppHeaderStart>
        <Breadcrumbs
          aria-label="Breadcrumb"
          items={[{ label: "Payroll", href: "#" }, { label: "Overview" }]}
          size="sm"
        />
      </AppHeaderStart>
      <AppHeaderEnd>
        <AppHeaderSearch onSubmit={(event) => event.preventDefault()}>
          <Input
            aria-label="Search"
            hasHelperText={false}
            hasLabel={false}
            placeholder="Search"
            type="search"
          />
        </AppHeaderSearch>
        <AppHeaderAction aria-label="Notifications" icon={<NotificationsIcon />} />
        <AppHeaderAction aria-label="EN, switch language to Arabic" size="sm">
          EN
        </AppHeaderAction>
      </AppHeaderEnd>
    </AppHeader>
  )
}

function MoreMenu({
  items = ["Time off", "Reports"],
  label = "More",
  menuLabel = "More sections",
}: {
  items?: string[]
  label?: string
  menuLabel?: string
}) {
  return (
    <AppHeaderNavMore>
      <MenuRoot>
        <MenuTrigger asChild>
          <AppHeaderNavItem asChild>
            <button type="button">
              {label}
              <KeyboardArrowDownIcon aria-hidden="true" />
            </button>
          </AppHeaderNavItem>
        </MenuTrigger>
        <MenuPortal>
          <MenuContent align="start" aria-label={menuLabel} sideOffset={6}>
            {items.map((item) => (
              <MenuItem key={item}>
                <MenuItemText>
                  <MenuItemTitle>{item}</MenuItemTitle>
                </MenuItemText>
              </MenuItem>
            ))}
          </MenuContent>
        </MenuPortal>
      </MenuRoot>
    </AppHeaderNavMore>
  )
}

function NarrowHeader() {
  return (
    <AppHeader>
      <AppHeaderStart>
        <AppHeaderMenuButton aria-label="Open menu" />
        <Brand />
        <Sections />
      </AppHeaderStart>
      <AppHeaderEnd>
        <AppHeaderAction aria-label="Search" icon={<SearchIcon />} />
        <Notifications />
        <Account />
      </AppHeaderEnd>
    </AppHeader>
  )
}

export function AppHeaderPage() {
  return (
    <ComponentDocPage
      alternatives={alternatives}
      base={{
        children: <ProductHeader />,
        code: baseCode,
      }}
      componentId="app-header"
      description="The bar across the top of an app, with the logo, the main sections, search and the account."
      title="App Header"
    />
  )
}

/* ------------------------------------------------------------------ */
/* Examples, one per variation                                         */
/* ------------------------------------------------------------------ */

const alternatives: DocAlternative[] = [
  {
    id: "section-icons",
    title: "Sections with icons",
    code: `<AppHeader>
  <AppHeaderStart>
    <Brand />
    <AppHeaderNav aria-label="Sections">
      <AppHeaderNavItem current href="/overview" icon={<DashboardIcon aria-hidden="true" />}>
        Overview
      </AppHeaderNavItem>
      <AppHeaderNavItem href="/employees" icon={<GroupIcon aria-hidden="true" />}>
        Employees
      </AppHeaderNavItem>
      <AppHeaderNavItem href="/payroll" icon={<PaymentsIcon aria-hidden="true" />}>
        Payroll
      </AppHeaderNavItem>
      <AppHeaderNavItem collapse href="/time-off" icon={<BeachAccessIcon aria-hidden="true" />}>
        Time off
      </AppHeaderNavItem>
      <AppHeaderNavItem collapse href="/reports" icon={<BarChartIcon aria-hidden="true" />}>
        Reports
      </AppHeaderNavItem>
      <MoreMenu />
    </AppHeaderNav>
  </AppHeaderStart>
  <AppHeaderEnd>
    ${notificationsCode.replace(/\n  /g, "\n")}
    ${accountCode.replace(/\n  /g, "\n")}
  </AppHeaderEnd>
</AppHeader>`,
    children: (
      <AppHeader>
        <AppHeaderStart>
          <Brand />
          <Sections icons />
        </AppHeaderStart>
        <AppHeaderEnd>
          <Notifications />
          <Account />
        </AppHeaderEnd>
      </AppHeader>
    ),
  },
  {
    id: "section-count",
    title: "A count on a section",
    code: `<AppHeader>
  <AppHeaderStart>
    <Brand />
    <AppHeaderNav aria-label="Sections">
      <AppHeaderNavItem current href="/overview">Overview</AppHeaderNavItem>
      <AppHeaderNavItem count={3} href="/time-off">Time off</AppHeaderNavItem>
      <AppHeaderNavItem href="/employees">Employees</AppHeaderNavItem>
      <AppHeaderNavItem collapse href="/payroll">Payroll</AppHeaderNavItem>
      <AppHeaderNavItem collapse href="/reports">Reports</AppHeaderNavItem>
      <MoreMenu />
    </AppHeaderNav>
  </AppHeaderStart>
  <AppHeaderEnd>
    <AppHeaderAction aria-label="Search" icon={<SearchIcon />} />
    ${accountCode.replace(/\n  /g, "\n")}
  </AppHeaderEnd>
</AppHeader>`,
    children: (
      <AppHeader>
        <AppHeaderStart>
          <Brand />
          <AppHeaderNav aria-label="Sections">
            <AppHeaderNavItem current href="#">
              Overview
            </AppHeaderNavItem>
            <AppHeaderNavItem count={3} href="#">
              Time off
            </AppHeaderNavItem>
            <AppHeaderNavItem href="#">Employees</AppHeaderNavItem>
            <AppHeaderNavItem collapse href="#">
              Payroll
            </AppHeaderNavItem>
            <AppHeaderNavItem collapse href="#">
              Reports
            </AppHeaderNavItem>
            <MoreMenu items={["Payroll", "Reports"]} />
          </AppHeaderNav>
        </AppHeaderStart>
        <AppHeaderEnd>
          <AppHeaderAction aria-label="Search" icon={<SearchIcon />} />
          <Account />
        </AppHeaderEnd>
      </AppHeader>
    ),
  },
  {
    id: "brand-name",
    title: "Logo with the name",
    code: `<AppHeader>
  <AppHeaderStart>
    <AppHeaderBrand asChild>
      <a href="/">
        ${markCode.replace(/\n {8}/g, "\n")}
        Banhaten
      </a>
    </AppHeaderBrand>
    <Sections />
  </AppHeaderStart>
  <AppHeaderEnd>
    ${notificationsCode.replace(/\n  /g, "\n")}
    ${accountCode.replace(/\n  /g, "\n")}
  </AppHeaderEnd>
</AppHeader>`,
    children: (
      <AppHeader>
        <AppHeaderStart>
          <Brand name />
          <Sections />
        </AppHeaderStart>
        <AppHeaderEnd>
          <Notifications />
          <Account />
        </AppHeaderEnd>
      </AppHeader>
    ),
  },
  {
    id: "search",
    title: "With a search field",
    code: `<AppHeader>
  <AppHeaderStart>
    <AppHeaderMenuButton aria-label="Open menu" onClick={openMenu} />
    <Brand />
    <Sections />
  </AppHeaderStart>
  <AppHeaderEnd>
    <AppHeaderSearch
      className="[--bh-app-header-search-width:var(--bh-space-15xl-224)]"
      onSubmit={(event) => event.preventDefault()}
    >
      <Input
        aria-label="Search"
        hasHelperText={false}
        hasLabel={false}
        placeholder="Search"
        type="search"
      />
    </AppHeaderSearch>
    ${notificationsCode.replace(/\n  /g, "\n")}
    ${accountCode.replace(/\n  /g, "\n")}
  </AppHeaderEnd>
</AppHeader>`,
    children: (
      <AppHeader>
        <AppHeaderStart>
          <AppHeaderMenuButton aria-label="Open menu" />
          <Brand />
          <Sections />
        </AppHeaderStart>
        <AppHeaderEnd>
          <AppHeaderSearch
            className="[--bh-app-header-search-width:var(--bh-space-15xl-224)]"
            onSubmit={(event) => event.preventDefault()}
          >
            <Input
              aria-label="Search"
              hasHelperText={false}
              hasLabel={false}
              placeholder="Search"
              type="search"
            />
          </AppHeaderSearch>
          <Notifications />
          <Account />
        </AppHeaderEnd>
      </AppHeader>
    ),
  },
  {
    id: "primary-action",
    title: "With a primary action",
    code: `<AppHeader>
  <AppHeaderStart>
    <AppHeaderMenuButton aria-label="Open menu" onClick={openMenu} />
    <Brand />
    <Sections />
  </AppHeaderStart>
  <AppHeaderEnd>
    <AppHeaderAction aria-label="Search" icon={<SearchIcon />} />
    <Button size="md">
      <AddIcon aria-hidden="true" data-icon="inline-start" />
      New request
    </Button>
    ${notificationsCode.replace(/\n  /g, "\n")}
    ${accountCode.replace(/\n  /g, "\n")}
  </AppHeaderEnd>
</AppHeader>`,
    children: (
      <AppHeader>
        <AppHeaderStart>
          <AppHeaderMenuButton aria-label="Open menu" />
          <Brand />
          <Sections />
        </AppHeaderStart>
        <AppHeaderEnd>
          <AppHeaderAction aria-label="Search" icon={<SearchIcon />} />
          <Button size="md">
            <AddIcon aria-hidden="true" data-icon="inline-start" />
            New request
          </Button>
          <Notifications />
          <Account />
        </AppHeaderEnd>
      </AppHeader>
    ),
  },
  {
    id: "narrow",
    title: "Narrow headers",
    code: `{/* Below 1024px of header width, sections marked collapse hide and AppHeaderNavMore shows.
    Below 672px, the sections give way to AppHeaderMenuButton. */}
<AppHeader>
  <AppHeaderStart>
    <AppHeaderMenuButton aria-label="Open menu" onClick={openMenu} />
    <Brand />
    <AppHeaderNav aria-label="Sections">
      <AppHeaderNavItem current href="/overview">Overview</AppHeaderNavItem>
      <AppHeaderNavItem href="/employees">Employees</AppHeaderNavItem>
      <AppHeaderNavItem href="/payroll">Payroll</AppHeaderNavItem>
      <AppHeaderNavItem collapse href="/time-off">Time off</AppHeaderNavItem>
      <AppHeaderNavItem collapse href="/reports">Reports</AppHeaderNavItem>
      <AppHeaderNavMore>
        <MenuRoot>
          <MenuTrigger asChild>
            <AppHeaderNavItem asChild>
              <button type="button">
                More
                <KeyboardArrowDownIcon aria-hidden="true" />
              </button>
            </AppHeaderNavItem>
          </MenuTrigger>
          <MenuPortal>
            <MenuContent align="start" aria-label="More sections" sideOffset={6}>
              <MenuItem>
                <MenuItemText>
                  <MenuItemTitle>Time off</MenuItemTitle>
                </MenuItemText>
              </MenuItem>
              <MenuItem>
                <MenuItemText>
                  <MenuItemTitle>Reports</MenuItemTitle>
                </MenuItemText>
              </MenuItem>
            </MenuContent>
          </MenuPortal>
        </MenuRoot>
      </AppHeaderNavMore>
    </AppHeaderNav>
  </AppHeaderStart>
  <AppHeaderEnd>
    <AppHeaderAction aria-label="Search" icon={<SearchIcon />} />
    ${notificationsCode.replace(/\n  /g, "\n")}
    ${accountCode.replace(/\n  /g, "\n")}
  </AppHeaderEnd>
</AppHeader>`,
    children: (
      <div className="grid gap-[var(--bh-space-5xl-24)]">
        <div className="w-[var(--bh-breakpoint-md-768)] max-w-full">
          <NarrowHeader />
        </div>
        <div className="w-[var(--bh-space-19xl-384)] max-w-full">
          <NarrowHeader />
        </div>
      </div>
    ),
  },
  {
    id: "shell",
    title: "In a sidebar shell",
    code: `<div className="h-[var(--bh-space-19xl-384)] w-full overflow-hidden">
  <SidebarProvider className="flex h-full min-h-0" size="comfortable">
    <Sidebar>
      <SidebarHeader>
        <SidebarHeaderBrand
          brand="Atrib Labs"
          collapseAction={false}
          logo={false}
          searchAction={false}
          subtitle="Payroll"
        />
      </SidebarHeader>
      <SidebarBody>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton active>Overview</SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton>Payslips</SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarBody>
    </Sidebar>
    <SidebarInset className="bg-[var(--bh-bg-subtle)]">
      <AppHeader>
        <AppHeaderStart>
          <Breadcrumbs
            aria-label="Breadcrumb"
            items={[{ label: "Payroll", href: "#" }, { label: "Overview" }]}
            size="sm"
          />
        </AppHeaderStart>
        <AppHeaderEnd>
          <AppHeaderSearch onSubmit={(event) => event.preventDefault()}>
            <Input
              aria-label="Search"
              hasHelperText={false}
              hasLabel={false}
              placeholder="Search"
              type="search"
            />
          </AppHeaderSearch>
          <AppHeaderAction aria-label="Notifications" icon={<NotificationsIcon />} />
          <AppHeaderAction aria-label="EN, switch language to Arabic" size="sm">
            EN
          </AppHeaderAction>
        </AppHeaderEnd>
      </AppHeader>
    </SidebarInset>
  </SidebarProvider>
</div>`,
    children: (
      <div className="h-[var(--bh-space-19xl-384)] w-full overflow-hidden">
        <SidebarProvider className="flex h-full min-h-0" size="comfortable">
          <Sidebar>
            <SidebarHeader>
              <SidebarHeaderBrand
                brand="Atrib Labs"
                collapseAction={false}
                logo={false}
                searchAction={false}
                subtitle="Payroll"
              />
            </SidebarHeader>
            <SidebarBody>
              <SidebarMenu>
                <SidebarMenuItem>
                  <SidebarMenuButton active>Overview</SidebarMenuButton>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <SidebarMenuButton>Payslips</SidebarMenuButton>
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarBody>
          </Sidebar>
          <SidebarInset className="bg-[var(--bh-bg-subtle)]">
            <WorkspaceBar />
          </SidebarInset>
        </SidebarProvider>
      </div>
    ),
  },
  {
    id: "actions",
    title: "Text actions",
    code: `<AppHeader>
  <AppHeaderStart>
    <Brand />
  </AppHeaderStart>
  <AppHeaderEnd>
    <AppHeaderAction>Workspace help</AppHeaderAction>
    <AppHeaderAction aria-label="EN, switch language to Arabic" size="sm">
      EN
    </AppHeaderAction>
  </AppHeaderEnd>
</AppHeader>`,
    children: (
      <AppHeader>
        <AppHeaderStart>
          <Brand />
        </AppHeaderStart>
        <AppHeaderEnd>
          <AppHeaderAction>Workspace help</AppHeaderAction>
          <AppHeaderAction aria-label="EN, switch language to Arabic" size="sm">
            EN
          </AppHeaderAction>
        </AppHeaderEnd>
      </AppHeader>
    ),
  },
  {
    id: "disabled-action",
    title: "Disabled action",
    code: `<AppHeader>
  <AppHeaderStart>
    <Brand />
  </AppHeaderStart>
  <AppHeaderEnd>
    <AppHeaderAction aria-label="Notifications" disabled icon={<NotificationsIcon />} />
    <AppHeaderAction disabled>Workspace help</AppHeaderAction>
  </AppHeaderEnd>
</AppHeader>`,
    children: (
      <AppHeader>
        <AppHeaderStart>
          <Brand />
        </AppHeaderStart>
        <AppHeaderEnd>
          <AppHeaderAction aria-label="Notifications" disabled icon={<NotificationsIcon />} />
          <AppHeaderAction disabled>Workspace help</AppHeaderAction>
        </AppHeaderEnd>
      </AppHeader>
    ),
  },
  {
    id: "rtl",
    title: "Right to left",
    code: `<div className="w-full" dir="rtl">
  <AppHeader>
    <AppHeaderStart>
      <Brand />
      <AppHeaderNav aria-label="الأقسام">
        <AppHeaderNavItem current href="/overview">نظرة عامة</AppHeaderNavItem>
        <AppHeaderNavItem href="/employees">الموظفون</AppHeaderNavItem>
        <AppHeaderNavItem href="/payroll">الرواتب</AppHeaderNavItem>
        <AppHeaderNavItem collapse href="/time-off">الإجازات</AppHeaderNavItem>
        <AppHeaderNavItem collapse href="/reports">التقارير</AppHeaderNavItem>
        <MoreMenu items={["الإجازات", "التقارير"]} label="المزيد" menuLabel="أقسام أخرى" />
      </AppHeaderNav>
    </AppHeaderStart>
    <AppHeaderEnd>
      <AppHeaderAction aria-label="بحث" icon={<SearchIcon />} />
      <AppHeaderAction aria-label="الإشعارات، 3 غير مقروءة" count={3} icon={<NotificationsIcon />} />
      <Avatar aria-label="أحمد جلال" size="md">
        <AvatarImage alt="" src="${castPortraitPath("Ahmed Galal")}" />
        <AvatarFallback size="md">أج</AvatarFallback>
      </Avatar>
    </AppHeaderEnd>
  </AppHeader>
</div>`,
    children: (
      <div className="w-full" dir="rtl">
        <AppHeader>
          <AppHeaderStart>
            <Brand />
            <AppHeaderNav aria-label="الأقسام">
              <AppHeaderNavItem current href="#">
                نظرة عامة
              </AppHeaderNavItem>
              <AppHeaderNavItem href="#">الموظفون</AppHeaderNavItem>
              <AppHeaderNavItem href="#">الرواتب</AppHeaderNavItem>
              <AppHeaderNavItem collapse href="#">
                الإجازات
              </AppHeaderNavItem>
              <AppHeaderNavItem collapse href="#">
                التقارير
              </AppHeaderNavItem>
              <MoreMenu
                items={["الإجازات", "التقارير"]}
                label="المزيد"
                menuLabel="أقسام أخرى"
              />
            </AppHeaderNav>
          </AppHeaderStart>
          <AppHeaderEnd>
            <AppHeaderAction aria-label="بحث" icon={<SearchIcon />} />
            <AppHeaderAction
              aria-label="الإشعارات، 3 غير مقروءة"
              count={3}
              icon={<NotificationsIcon />}
            />
            <Avatar aria-label="أحمد جلال" size="md">
              <AvatarImage alt="" src={castPortrait("Ahmed Galal")} />
              <AvatarFallback size="md">أج</AvatarFallback>
            </Avatar>
          </AppHeaderEnd>
        </AppHeader>
      </div>
    ),
  },
]
