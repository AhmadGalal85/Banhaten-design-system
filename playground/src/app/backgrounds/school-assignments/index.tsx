import {
  React,
  Badge,
  BriefcaseIcon,
  Button,
  CalendarIcon,
  CheckIcon,
  ChevronDownIcon,
  CircleDotIcon,
  ClockIcon,
  Grid2X2Icon,
  InfoIcon,
  Input,
  LayersIcon,
  LayoutDashboardIcon,
  ListIcon,
  Menu,
  MenuItem,
  MenuItemIcon,
  MenuItemText,
  MenuItemTitle,
  PencilLineIcon,
  PlusIcon,
  SearchIcon,
  SparklesIcon,
  Table,
  Avatar,
  AvatarFallback,
  cn,
  type SchoolAssignmentRow,
  type SchoolAssignmentStatus,
  type SchoolAssignmentType,
} from "../shared"
import "./styles.css"

const schoolNavItems = [
  { icon: LayoutDashboardIcon, label: "Home" },
  { icon: ListIcon, label: "Assignments", active: true },
  { icon: SparklesIcon, label: "Legend AI" },
] satisfies Array<{
  active?: boolean
  icon: React.ElementType
  label: string
}>

const schoolStudents = [
  { initial: "M", name: "Matt", score: "8.36" },
  { initial: "A", name: "Alice", score: "7.45" },
  { initial: "J", name: "John", score: "9.12" },
  { initial: "M", name: "Maria", score: "6.78" },
  { initial: "P", name: "Paul", score: "5.90" },
  { initial: "Z", name: "Zoe", score: "8.55" },
  { initial: "L", name: "Liam", score: "7.88" },
  { initial: "E", name: "Emma", score: "9.67" },
  { initial: "N", name: "Noah", score: "5.30" },
  { initial: "O", name: "Olivia", score: "6.41" },
  { initial: "E", name: "Ethan", score: "8.72" },
  { initial: "F", name: "Fiona", score: "9.15" },
  { initial: "G", name: "Gavin", score: "7.89" },
  { initial: "H", name: "Hannah", score: "8.95" },
]

const schoolAssignmentRows: SchoolAssignmentRow[] = [
  {
    created: "Feb 6, 2026",
    grade: 84,
    name: "Benefits of Limiting Cars",
    status: "Assessed",
    submissions: 13,
    type: "Short Response",
  },
  {
    created: "Feb 13, 2026",
    grade: 86,
    name: "Argumentative Essay: Veganism",
    status: "Draft",
    submissions: 16,
    type: "Research",
  },
  {
    created: "Feb 12, 2026",
    grade: 73,
    name: "Driverless Cars Potential",
    status: "Processing",
    submissions: 12,
    type: "Essay",
  },
  {
    created: "Feb 9, 2026",
    grade: 82,
    name: "Seagoing Cowboys Adventure",
    status: "Warning",
    submissions: 4,
    type: "Research",
  },
]

export function SchoolAssignmentsBackground() {
  return (
    <div
      aria-label="School Assignments Background"
      className="school-assignments-canvas dark"
      data-gap-id="warm-dark-backdrop-and-oversized-shadow"
      role="group"
    >
      <article
        className="school-app-window school-gap"
        data-gap="layout"
        data-gap-id="school-app-workspace-shell"
      >
        <aside className="school-sidebar school-gap" data-gap="component">
          <div className="school-sidebar__top">
            <div className="school-brand-row">
              <span
                aria-hidden="true"
                className="school-brand-mark school-gap school-gap--quiet"
                data-gap="icon asset"
                data-gap-id="school-subject-and-assignment-glyphs"
              >
                <LayersIcon />
              </span>
              <span>Cypress High School</span>
            </div>

            <button
              className="school-class-switch school-gap"
              data-gap="component"
              type="button"
            >
              <span
                aria-hidden="true"
                className="school-subject-mark school-gap school-gap--quiet"
                data-gap="icon asset"
                data-gap-id="school-subject-and-assignment-glyphs"
              >
                <BriefcaseIcon />
              </span>
              <span>English 8B - Period 2</span>
              <ChevronDownIcon aria-hidden="true" />
            </button>

            <Menu
              aria-label="School navigation"
              className="school-nav-menu school-gap"
              data-gap="component"
              role="navigation"
              width="auto"
            >
              {schoolNavItems.map(({ active, icon: Icon, label }) => (
                <MenuItem
                  className={cn("school-nav-item", active && "is-active")}
                  key={label}
                  state={active ? "hover" : undefined}
                >
                  <MenuItemIcon
                    className="school-nav-icon school-gap school-gap--quiet"
                    data-gap="icon asset"
                    data-gap-id="school-subject-and-assignment-glyphs"
                  >
                    <Icon />
                  </MenuItemIcon>
                  <MenuItemText>
                    <MenuItemTitle>{label}</MenuItemTitle>
                  </MenuItemText>
                </MenuItem>
              ))}
            </Menu>

            <section
              className="school-students school-gap"
              data-gap="component"
              data-gap-id="class-switcher-and-student-roster"
            >
              <div className="school-students__header">
                <span>Students</span>
                <span>23</span>
              </div>
              <Input
                className="school-search-input [--bh-input-width:100%]"
                hasHelperText={false}
                hasLabel={false}
                kind="shortcut"
                leadingIcon={<SearchIcon />}
                placeholder="Search students..."
                readOnly
                shortcut="S"
                size="md"
                variant="soft"
              />
              <div className="school-student-list">
                {schoolStudents.map((student) => (
                  <div className="school-student-row" key={`${student.name}-${student.score}`}>
                    <Avatar className="school-student-avatar" size="sm">
                      <AvatarFallback className="school-student-avatar__fallback" size="sm">
                        {student.initial}
                      </AvatarFallback>
                    </Avatar>
                    <span className="school-student-name">{student.name}</span>
                    <span className="school-student-score">{student.score}</span>
                  </div>
                ))}
              </div>
            </section>
          </div>

          <div className="school-sidebar__bottom">
            <Button className="school-new-button" size="lg" variant="white">
              <PlusIcon data-icon="inline-start" />
              New assignment
            </Button>
            <div
              className="school-account-row school-gap"
              data-gap="image asset"
              data-gap-id="teacher-avatar"
            >
              <Avatar className="school-account-avatar" size="sm">
                <AvatarFallback className="school-account-avatar__fallback" size="sm">
                  OK
                </AvatarFallback>
              </Avatar>
              <span>Oguz Yagiz Kara</span>
            </div>
          </div>
        </aside>

        <main className="school-main">
          <header className="school-main-header">
            <div>
              <h3>Assignments <span>(4)</span></h3>
              <p>
                <BriefcaseIcon
                  aria-hidden="true"
                  className="school-gap school-gap--quiet"
                  data-gap="icon asset"
                  data-gap-id="school-subject-and-assignment-glyphs"
                />
                English 8B - Period 2
              </p>
            </div>
            <Button className="school-header-button" size="lg" variant="white">
              <PlusIcon data-icon="inline-start" />
              New assignment
              <kbd>N</kbd>
            </Button>
          </header>

          <section className="school-content">
            <div className="school-toolbar">
              <Input
                className="school-assignment-search [--bh-input-width:360px]"
                hasHelperText={false}
                hasLabel={false}
                leadingIcon={<SearchIcon />}
                placeholder="Search assignments..."
                readOnly
                size="md"
                variant="soft"
              />

              <div className="school-toolbar__right">
                <button
                  className="school-type-filter school-gap"
                  data-gap="component"
                  type="button"
                >
                  <Grid2X2Icon aria-hidden="true" />
                  <span>Type: All</span>
                </button>
                <div
                  aria-label="Assignment view mode"
                  className="school-view-switch school-gap"
                  data-gap="component"
                  role="group"
                >
                  <button aria-label="Calendar view" type="button">
                    <CalendarIcon aria-hidden="true" />
                  </button>
                  <button aria-label="Table view" className="is-active" type="button">
                    <Grid2X2Icon aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>

            <SchoolAssignmentsTable />
          </section>
        </main>
      </article>
    </div>
  )
}

function SchoolAssignmentsTable() {
  return (
    <div
      className="school-table school-gap"
      data-gap="component"
      data-gap-id="assignments-table"
    >
      <div className="school-table__header" role="row">
        <span>Name</span>
        <span>Submissions</span>
        <span>Status</span>
        <span>Type</span>
        <span>Avg. Grade Level</span>
        <span>Created</span>
        <span />
      </div>

      {schoolAssignmentRows.map((row, index) => (
        <div className="school-table__row" key={row.name} role="row">
          <span className="school-assignment-name">{row.name}</span>
          <span>{row.submissions}</span>
          <span>
            <SchoolStatusBadge status={row.status} />
          </span>
          <span>
            <SchoolTypeBadge type={row.type} />
          </span>
          <span>
            <span className="school-grade-cell">
              <span data-score={row.grade < 80 ? "low" : "ok"} />
              {row.grade}
            </span>
          </span>
          <span>{row.created}</span>
          <span className="school-table-actions">
            {index === 1 ? <PencilLineIcon aria-hidden="true" /> : "..."}
          </span>
        </div>
      ))}
    </div>
  )
}

function SchoolStatusBadge({ status }: { status: SchoolAssignmentStatus }) {
  const statusMeta: Record<
    SchoolAssignmentStatus,
    { color: "green" | "neutral" | "golden"; icon: React.ElementType }
  > = {
    Assessed: { color: "green", icon: CheckIcon },
    Draft: { color: "neutral", icon: CircleDotIcon },
    Processing: { color: "neutral", icon: ClockIcon },
    Warning: { color: "golden", icon: InfoIcon },
  }
  const { color, icon: Icon } = statusMeta[status]

  return (
    <Badge
      badgeStyle="light"
      className="school-status-badge school-gap school-gap--quiet"
      color={color}
      data-gap="icon asset"
      data-gap-id="school-subject-and-assignment-glyphs"
      size="lg"
    >
      <Icon aria-hidden="true" />
      {status}
    </Badge>
  )
}

function SchoolTypeBadge({ type }: { type: SchoolAssignmentType }) {
  const typeMeta: Record<
    SchoolAssignmentType,
    { color: "golden" | "green" | "purple"; icon: React.ElementType }
  > = {
    Essay: { color: "green", icon: LayersIcon },
    Research: { color: "purple", icon: SearchIcon },
    "Short Response": { color: "golden", icon: PencilLineIcon },
  }
  const { color, icon: Icon } = typeMeta[type]

  return (
    <Badge
      badgeStyle="light"
      className="school-type-badge school-gap school-gap--quiet"
      color={color}
      data-gap="icon asset"
      data-gap-id="school-subject-and-assignment-glyphs"
      size="lg"
    >
      <Icon aria-hidden="true" />
      {type}
    </Badge>
  )
}
