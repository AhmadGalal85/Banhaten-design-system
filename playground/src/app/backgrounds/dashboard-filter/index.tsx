import {
  React,
  ActivityIcon,
  Badge,
  BarChart3Icon,
  BriefcaseIcon,
  Button,
  CalendarIcon,
  CheckIcon,
  ChevronDownIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  CircleDotIcon,
  FilterIcon,
  Grid2X2Icon,
  Input,
  LayersIcon,
  LayoutDashboardIcon,
  ListIcon,
  Menu,
  MenuItem,
  MenuItemBadge,
  MenuItemIcon,
  MenuItemText,
  MenuItemTitle,
  MenuSeparator,
  PanelLeftIcon,
  PlusIcon,
  SearchIcon,
  SquareIcon,
  Table,
  UserIcon,
  UserPlusIcon,
  XIcon,
  Avatar,
  AvatarFallback,
  cn,
  type DashboardTableRow,
  type TableColumn,
} from "../shared"
import "./styles.css"

const dashboardSidebarRows = [
  { icon: ListIcon, label: "Activity" },
  { icon: CheckIcon, label: "My Tasks" },
  { icon: BriefcaseIcon, label: "Spaces", count: "5", expandable: true },
  { icon: Grid2X2Icon, label: "Dashboard", active: true },
  { icon: BarChart3Icon, label: "Analytics" },
  { icon: ActivityIcon, label: "Configuration" },
]

const dashboardFilterRows = [
  { icon: CalendarIcon, label: "Select date" },
  { icon: LayersIcon, label: "Product", count: "2" },
  { icon: BriefcaseIcon, label: "Type", count: "5" },
  { icon: UserIcon, label: "Advisor" },
  { icon: UserPlusIcon, label: "Assigner" },
  { icon: CircleDotIcon, label: "Status", count: "2", active: true },
]

const dashboardTableRows: DashboardTableRow[] = [
  { id: "penelope-cody", date: "Oct 24, 2025 3:41 pm", client: "Penelope Cody" },
  { id: "quincy-silas", date: "Oct 24, 2025 3:41 pm", client: "Quincy Silas" },
  { id: "jasmine-thea", date: "Oct 24, 2025 3:41 pm", client: "Jasmine Thea" },
  { id: "kaylee-reese", date: "Oct 24, 2025 3:41 pm", client: "Kaylee Reese" },
  {
    id: "penelope-brianna",
    date: "Oct 24, 2025 3:41 pm",
    client: "Penelope Brianna",
  },
  { id: "nolan-sadie", date: "Oct 24, 2025 3:41 pm", client: "Nolan Sadie" },
  { id: "uriah-tessa", date: "Oct 24, 2025 3:41 pm", client: "Uriah Tessa" },
]

const dashboardTableColumns: TableColumn<DashboardTableRow>[] = [
  { id: "selection", kind: "selection", width: 64 },
  {
    id: "date",
    minWidth: 382,
    renderCell: (row) => (
      <span className="dashboard-table-date">{row.date}</span>
    ),
    width: 382,
  },
  {
    header: "Client name",
    id: "client",
    minWidth: 330,
    renderCell: (row) => (
      <span className="dashboard-table-client">{row.client}</span>
    ),
    width: 330,
  },
]

export function DashboardFilterBackground() {
  return (
    <div
      aria-label="Dashboard Filter Background"
      className="dashboard-filter-canvas"
      role="group"
    >
      <div
        className="dashboard-browser-shell dashboard-missing"
        data-gap-id="desktop-window-shell"
      >
        <DashboardBrowserToolbar />
        <DashboardWorkspaceHeader />
        <div className="dashboard-workspace-body">
          <DashboardSidebar />
          <main className="dashboard-main-panel">
            <div className="dashboard-toolbar-row">
              <Button
                className="dashboard-filter-trigger"
                data-state="focused"
                size="lg"
                variant="outline"
              >
                <FilterIcon
                  data-gap-id="sidebar-and-filter-glyphs"
                  data-icon="inline-start"
                />
                Filter
              </Button>
              <Input
                className="dashboard-main-search [--bh-input-width:100%]"
                controlClassName="dashboard-search-control"
                hasHelperText={false}
                hasLabel={false}
                leadingIcon={<SearchIcon />}
                placeholder="Search..."
                readOnly
                size="lg"
              />
            </div>

            <div className="dashboard-table-shell">
              <Table
                columns={dashboardTableColumns}
                rows={dashboardTableRows}
                selectedRowIds={[]}
                size="lg"
              />
            </div>
          </main>
        </div>

        <DashboardFilterMenu />
      </div>
    </div>
  )
}

function DashboardBrowserToolbar() {
  return (
    <div
      className="dashboard-browser-toolbar"
      data-gap-id="macos-chrome-treatment"
    >
      <div className="dashboard-window-controls dashboard-missing" aria-hidden="true">
        <span className="dashboard-window-dot dashboard-window-dot--red" />
        <span className="dashboard-window-dot dashboard-window-dot--yellow" />
        <span className="dashboard-window-dot dashboard-window-dot--green" />
      </div>
      <PanelLeftIcon
        className="dashboard-browser-icon dashboard-missing"
        data-gap-id="sidebar-and-filter-glyphs"
        aria-hidden="true"
      />
      <ChevronLeftIcon className="dashboard-browser-chevron" aria-hidden="true" />
      <ChevronRightIcon className="dashboard-browser-chevron is-muted" aria-hidden="true" />
      <span className="dashboard-address-field dashboard-missing" aria-hidden="true" />
    </div>
  )
}

function DashboardWorkspaceHeader() {
  return (
    <div className="dashboard-workspace-header">
      <div
        className="dashboard-workspace-switcher dashboard-missing"
        data-gap-id="workspace-logo-and-user-photo"
      >
        <span className="dashboard-brand-mark dashboard-missing" aria-hidden="true" />
        <span className="dashboard-workspace-separator">/</span>
        <Avatar className="dashboard-user-avatar dashboard-missing" size="sm">
          <AvatarFallback size="sm">PG</AvatarFallback>
        </Avatar>
        <span className="dashboard-workspace-name">Personal</span>
        <ChevronDownIcon aria-hidden="true" />
        <SquareIcon className="dashboard-workspace-action" aria-hidden="true" />
      </div>
      <div className="dashboard-title-bar">
        <LayoutDashboardIcon aria-hidden="true" />
        <h3>Dashboard</h3>
      </div>
    </div>
  )
}

function DashboardSidebar() {
  return (
    <aside
      className="dashboard-sidebar dashboard-missing"
      data-gap-id="app-sidebar-navigation"
    >
      <Input
        className="dashboard-sidebar-search [--bh-input-width:100%]"
        controlClassName="dashboard-search-control"
        hasHelperText={false}
        hasLabel={false}
        kind="shortcut"
        leadingIcon={<SearchIcon />}
        placeholder="Quick Search"
        readOnly
        shortcut="/"
        size="lg"
      />
      <DashboardSidebarAction />
      <div className="dashboard-sidebar-divider" />
      <div className="dashboard-sidebar-nav">
        {dashboardSidebarRows.map((item) => (
          <DashboardSidebarRow key={item.label} {...item} />
        ))}
      </div>
    </aside>
  )
}

function DashboardSidebarAction() {
  return (
    <button className="dashboard-sidebar-action" type="button">
      <PlusIcon aria-hidden="true" />
      <span>New Workflow</span>
    </button>
  )
}

function DashboardSidebarRow({
  active = false,
  count,
  expandable = false,
  icon: Icon,
  label,
}: {
  active?: boolean
  count?: string
  expandable?: boolean
  icon: React.ElementType
  label: string
}) {
  return (
    <div className={cn("dashboard-sidebar-row", active && "is-active")}>
      <Icon aria-hidden="true" />
      <span>{label}</span>
      {expandable ? <ChevronDownIcon aria-hidden="true" /> : null}
      {count ? (
        <Badge badgeStyle="light" color="neutral" number={count} showNumber>
          {count}
        </Badge>
      ) : null}
      {label === "Spaces" ? (
        <Button
          aria-label="Add space"
          className="dashboard-sidebar-plus"
          size="icon-xs"
          variant="outline"
        >
          <PlusIcon />
        </Button>
      ) : null}
    </div>
  )
}

function DashboardFilterMenu() {
  return (
    <>
      <section
        className="dashboard-filter-popover dashboard-missing"
        data-gap-id="anchored-filter-popover"
        aria-label="Filter"
      >
        <header className="dashboard-filter-popover__header">
          <h4>Filter</h4>
          <Button size="icon-sm" variant="ghost" aria-label="Close filter">
            <XIcon />
          </Button>
        </header>

        <Menu className="dashboard-filter-menu" width="auto">
          {dashboardFilterRows.map(({ active, count, icon: Icon, label }) => (
            <MenuItem
              className={cn("dashboard-filter-menu__row", active && "is-active")}
              key={label}
              state={active ? "hover" : "default"}
            >
              <MenuItemIcon>
                <Icon />
              </MenuItemIcon>
              <MenuItemText>
                <MenuItemTitle>{label}</MenuItemTitle>
              </MenuItemText>
              {count ? <MenuItemBadge>{count}</MenuItemBadge> : null}
              <MenuItemIcon position="trailing">
                <ChevronRightIcon />
              </MenuItemIcon>
            </MenuItem>
          ))}
          <MenuSeparator />
        </Menu>

        <footer className="dashboard-filter-popover__footer">
          <Button className="dashboard-filter-footer-button" size="lg" variant="outline">
            Reset
          </Button>
          <Button className="dashboard-filter-footer-button" size="lg">
            Apply
          </Button>
        </footer>
      </section>

      <Menu
        aria-label="Status options"
        className="dashboard-status-menu dashboard-missing"
        width="auto"
      >
        <DashboardStatusRow label="New" tone="neutral" />
        <DashboardStatusRow label="In Progress" tone="warning" />
        <DashboardStatusRow checked label="Completed" tone="success" />
      </Menu>
    </>
  )
}

function DashboardStatusRow({
  checked = false,
  label,
  tone,
}: {
  checked?: boolean
  label: string
  tone: "neutral" | "success" | "warning"
}) {
  return (
    <MenuItem className="dashboard-status-row">
      <span
        aria-hidden="true"
        className={cn("dashboard-status-indicator", `dashboard-status-indicator--${tone}`)}
      >
        {checked ? <CheckIcon /> : null}
      </span>
      <MenuItemText>
        <MenuItemTitle>{label}</MenuItemTitle>
      </MenuItemText>
    </MenuItem>
  )
}
