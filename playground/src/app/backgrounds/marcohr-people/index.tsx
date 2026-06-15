import {
  ArrowUpDownIcon,
  CircleHelpIcon,
  FileTextIcon,
  HandshakeIcon,
  SettingsIcon,
  SlidersHorizontalIcon,
} from "lucide-react"

import { AvatarImage } from "@/components/ui/avatar"
import {
  React,
  ActivityIcon,
  Avatar,
  AvatarFallback,
  Button,
  ButtonGroup,
  ButtonGroupItem,
  ChevronDownIcon,
  Checkbox,
  ClockIcon,
  CreditCardIcon,
  Input,
  LayoutDashboardIcon,
  MoreHorizontalIcon,
  PanelLeftIcon,
  PlusIcon,
  SearchIcon,
  UserIcon,
  UsersIcon,
  cn,
  type BackgroundImplementationProps,
} from "../shared"
import "./styles.css"

type MarcoHrCopy = {
  accountEmail: string
  accountName: string
  active: string
  addMember: string
  benefited: string
  contractor: string
  dashboard: string
  date: string
  dismissed: string
  document: string
  employment: string
  employmentType: string
  filters: string
  jobReference: string
  jobTitle: string
  name: string
  navigation: string
  offboarding: string
  onboarding: string
  payslip: string
  people: string
  peopleDescription: string
  performance: string
  personalDetails: string
  policyDescription: string
  policyTitle: string
  search: string
  setting: string
  sortBy: string
  support: string
  timeTools: string
}

type EmployeeRow = {
  date: string
  dateRtl: string
  email: string
  employmentType: "employment" | "contractor"
  id: string
  initials: string
  job: string
  jobRtl: string
  name: string
  avatar: string
}

const avatar01 = new URL("../../../assets/avatars/avatar-01.jpg", import.meta.url).href
const avatar02 = new URL("../../../assets/avatars/avatar-02.jpg", import.meta.url).href
const avatar03 = new URL("../../../assets/avatars/avatar-03.jpg", import.meta.url).href
const avatar04 = new URL("../../../assets/avatars/avatar-04.jpg", import.meta.url).href
const avatar05 = new URL("../../../assets/avatars/avatar-05.jpg", import.meta.url).href
const avatar06 = new URL("../../../assets/avatars/avatar-06.jpg", import.meta.url).href
const avatar07 = new URL("../../../assets/avatars/avatar-07.jpg", import.meta.url).href
const avatar08 = new URL("../../../assets/avatars/avatar-08.jpg", import.meta.url).href
const avatar09 = new URL("../../../assets/avatars/avatar-09.jpg", import.meta.url).href
const avatar10 = new URL("../../../assets/avatars/avatar-10.jpg", import.meta.url).href
const avatar11 = new URL("../../../assets/avatars/avatar-11.jpg", import.meta.url).href

const ltrCopy: MarcoHrCopy = {
  accountEmail: "hello@wavespace.agency",
  accountName: "Shahid Miah",
  active: "Active",
  addMember: "Add member",
  benefited: "Benefited",
  contractor: "Contractor",
  dashboard: "Dashboard",
  date: "Date",
  dismissed: "Dismissed",
  document: "Document",
  employment: "Employment",
  employmentType: "Employment Type",
  filters: "Filters",
  jobReference: "Job & Reference",
  jobTitle: "Job title",
  name: "Name",
  navigation: "MarcoHR navigation",
  offboarding: "Offboarding",
  onboarding: "Onboarding",
  payslip: "Payslip",
  people: "People",
  peopleDescription: "Mange and collaborate within your organization's teams",
  performance: "Performance",
  personalDetails: "Personal details",
  policyDescription:
    "Employees can be enrolled in one sick policy. Make sure that your policy is compliant with your state rules.",
  policyTitle: "Sick Leave Policy",
  search: "Search",
  setting: "Setting",
  sortBy: "Sort by",
  support: "Support",
  timeTools: "Time tools",
}

const rtlCopy: MarcoHrCopy = {
  accountEmail: "hello@wavespace.agency",
  accountName: "Shahid Miah",
  active: "نشط",
  addMember: "إضافة عضو",
  benefited: "المزايا",
  contractor: "متعاقد",
  dashboard: "لوحة التحكم",
  date: "التاريخ",
  dismissed: "المستبعدون",
  document: "المستندات",
  employment: "موظف",
  employmentType: "نوع التوظيف",
  filters: "عوامل التصفية",
  jobReference: "الوظيفة والمراجع",
  jobTitle: "المسمى الوظيفي",
  name: "الاسم",
  navigation: "تنقل MarcoHR",
  offboarding: "المغادرة",
  onboarding: "التهيئة",
  payslip: "كشوف الرواتب",
  people: "الأشخاص",
  peopleDescription: "إدارة فرق مؤسستك والتعاون معها",
  performance: "الأداء",
  personalDetails: "التفاصيل الشخصية",
  policyDescription:
    "يمكن تسجيل الموظفين في سياسة مرضية واحدة. تأكد من توافق سياستك مع قواعد منطقتك.",
  policyTitle: "سياسة الإجازات المرضية",
  search: "بحث",
  setting: "الإعدادات",
  sortBy: "ترتيب حسب",
  support: "الدعم",
  timeTools: "أدوات الوقت",
}

const sidebarItems = [
  { icon: LayoutDashboardIcon, key: "dashboard" },
  { active: true, icon: UsersIcon, key: "people" },
  { icon: CreditCardIcon, key: "payslip" },
  { icon: ClockIcon, key: "timeTools" },
  { icon: HandshakeIcon, key: "benefited" },
  { icon: ActivityIcon, key: "performance" },
  { icon: UserIcon, key: "personalDetails" },
  { icon: SearchIcon, key: "jobReference" },
  { icon: FileTextIcon, key: "document" },
] satisfies Array<{
  active?: boolean
  icon: React.ElementType
  key: keyof MarcoHrCopy
}>

const footerItems = [
  { icon: SettingsIcon, key: "setting" },
  { icon: CircleHelpIcon, key: "support" },
] satisfies Array<{
  icon: React.ElementType
  key: keyof MarcoHrCopy
}>

const peopleRows: EmployeeRow[] = [
  {
    date: "1 Feb, 2024",
    dateRtl: "1 فبراير، 2024",
    email: "jamie@example.com",
    employmentType: "employment",
    id: "jamie-croquetas",
    initials: "JC",
    job: "Chief Editor",
    jobRtl: "رئيس التحرير",
    name: "Jamie Croquetas",
    avatar: avatar01,
  },
  {
    date: "1 Feb, 2024",
    dateRtl: "1 فبراير، 2024",
    email: "encarna@example.com",
    employmentType: "employment",
    id: "encarna-homie",
    initials: "EH",
    job: "Account Manager",
    jobRtl: "مدير حسابات",
    name: "Encarna Homie",
    avatar: avatar02,
  },
  {
    date: "8 Sep, 2024",
    dateRtl: "8 سبتمبر، 2024",
    email: "cibeles@example.com",
    employmentType: "contractor",
    id: "cibeles-veterinario",
    initials: "CV",
    job: "Brand Designer",
    jobRtl: "مصمم علامة تجارية",
    name: "Cibeles Veterinario",
    avatar: avatar03,
  },
  {
    date: "22 Oct, 2024",
    dateRtl: "22 أكتوبر، 2024",
    email: "esteban.rivera@example.com",
    employmentType: "employment",
    id: "esteban-bbva",
    initials: "EB",
    job: "Client Support Manager",
    jobRtl: "مدير دعم العملاء",
    name: "Esteban BBVA",
    avatar: avatar04,
  },
  {
    date: "17 Oct, 2024",
    dateRtl: "17 أكتوبر، 2024",
    email: "Iver204@example.com",
    employmentType: "contractor",
    id: "iver-make-up",
    initials: "IM",
    job: "Account Director",
    jobRtl: "مدير حسابات أول",
    name: "Iver Make Up",
    avatar: avatar05,
  },
  {
    date: "8 Sep, 2024",
    dateRtl: "8 سبتمبر، 2024",
    email: "trabajo.mitc@example.com",
    employmentType: "employment",
    id: "agustin-trabajo",
    initials: "AT",
    job: "Motion Graphics Designer",
    jobRtl: "مصمم موشن جرافيك",
    name: "Agustín Trabajo",
    avatar: avatar06,
  },
  {
    date: "21 Sep, 2024",
    dateRtl: "21 سبتمبر، 2024",
    email: "iyamiris.young@example.com",
    employmentType: "employment",
    id: "iyamiris-santander",
    initials: "IS",
    job: "Marketing Director",
    jobRtl: "مدير تسويق",
    name: "Iyamiris Cel Santander",
    avatar: avatar07,
  },
  {
    date: "8 Sep, 2024",
    dateRtl: "8 سبتمبر، 2024",
    email: "robert@example.com",
    employmentType: "contractor",
    id: "robert-fox",
    initials: "RF",
    job: "Client Support Manager",
    jobRtl: "مدير دعم العملاء",
    name: "Robert Fox",
    avatar: avatar08,
  },
  {
    date: "16 May, 2024",
    dateRtl: "16 مايو، 2024",
    email: "renta.reid@example.com",
    employmentType: "employment",
    id: "uziel-renta",
    initials: "UR",
    job: "UI&UX Designer",
    jobRtl: "مصمم واجهات وتجربة",
    name: "Uziel Renta",
    avatar: avatar09,
  },
  {
    date: "24 May, 2024",
    dateRtl: "24 مايو، 2024",
    email: "ahorro@example.com",
    employmentType: "employment",
    id: "valerie-ahorro",
    initials: "VA",
    job: "Backend Developer",
    jobRtl: "مطور خلفية",
    name: "Valerie Ahorro",
    avatar: avatar10,
  },
]

export function MarcoHrPeopleBackground({
  rtl = false,
}: BackgroundImplementationProps) {
  const copy = rtl ? rtlCopy : ltrCopy

  return (
    <div
      aria-label={rtl ? "خلفية صفحة موظفي MarcoHR" : "MarcoHR People Background"}
      className={cn("marcohr-people-canvas", rtl && "is-rtl")}
      dir={rtl ? "rtl" : "ltr"}
      role="group"
    >
      <section
        className="marcohr-people-shell marcohr-gap"
        data-gap="layout/composition pattern"
        data-gap-id="marcohr-workspace-shell"
      >
        <MarcoHrSidebar copy={copy} />

        <main className="marcohr-main">
          <header className="marcohr-topbar">
            <div>
              <h3>{copy.people}</h3>
              <p>{copy.peopleDescription}</p>
            </div>
            <Button className="marcohr-add-button" size="sm" type="button">
              <PlusIcon data-icon="inline-start" />
              {copy.addMember}
            </Button>
          </header>

          <section
            className="marcohr-controls marcohr-gap"
            data-gap="component"
            data-gap-id="marcohr-people-tabs-toolbar"
            data-gap-severity="approximation"
          >
            <ButtonGroup
              aria-label={copy.people}
              className="marcohr-status-tabs"
              size="sm"
            >
              {[copy.active, copy.onboarding, copy.offboarding, copy.dismissed].map(
                (label, index) => (
                  <ButtonGroupItem
                    aria-pressed={index === 0}
                    key={label}
                    onMouseDown={(event) => event.preventDefault()}
                  >
                    {label}
                  </ButtonGroupItem>
                )
              )}
            </ButtonGroup>

            <div className="marcohr-filter-row">
              <div className="marcohr-search-field" aria-label={copy.search}>
                <Input
                  controlClassName="marcohr-search-control"
                  hasHelperText={false}
                  hasInformationIcon={false}
                  hasLabel={false}
                  leadingIcon={<SearchIcon />}
                  placeholder={copy.search}
                  readOnly
                  size="md"
                />
              </div>
              <Button
                className="marcohr-filter-action"
                size="sm"
                type="button"
                variant="outline"
              >
                {copy.filters}
                <SlidersHorizontalIcon data-icon="inline-end" />
              </Button>
              <Button
                className="marcohr-filter-action"
                size="sm"
                type="button"
                variant="outline"
              >
                <ArrowUpDownIcon data-icon="inline-start" />
                {copy.sortBy}
              </Button>
            </div>
          </section>

          <section className="marcohr-policy">
            <h4>{copy.policyTitle}</h4>
            <p>{copy.policyDescription}</p>
          </section>

          <EmployeesTable copy={copy} rtl={rtl} />
        </main>
      </section>
    </div>
  )
}

export function MarcoHrPeopleRtlBackground() {
  return <MarcoHrPeopleBackground rtl />
}

function MarcoHrSidebar({ copy }: { copy: MarcoHrCopy }) {
  return (
    <aside
      className="marcohr-sidebar marcohr-gap"
      data-gap="component"
      data-gap-id="marcohr-sidebar-navigation"
    >
      <div className="marcohr-brand">
        <span
          aria-hidden="true"
          className="marcohr-brand-mark marcohr-gap"
          data-gap="image asset"
          data-gap-id="marcohr-logo-mark"
          data-gap-severity="approximation"
        >
          <span />
        </span>
        <strong>MarcoHR</strong>
        <PanelLeftIcon aria-hidden="true" />
      </div>

      <nav className="marcohr-sidebar-nav" aria-label={copy.navigation}>
        {sidebarItems.map(({ active, icon: Icon, key }) => (
          <a
            aria-current={active ? "page" : undefined}
            className={cn("marcohr-sidebar-item", active && "is-active")}
            href="#background-marcohr-people"
            key={key}
          >
            <Icon aria-hidden="true" />
            <span>{copy[key]}</span>
          </a>
        ))}
      </nav>

      <div className="marcohr-sidebar-footer">
        {footerItems.map(({ icon: Icon, key }) => (
          <a className="marcohr-sidebar-item" href="#background-marcohr-people" key={key}>
            <Icon aria-hidden="true" />
            <span>{copy[key]}</span>
          </a>
        ))}

        <div className="marcohr-account">
          <EmployeeAvatar initials="SM" src={avatar11} />
          <span>
            <strong>{copy.accountName}</strong>
            <small>{copy.accountEmail}</small>
          </span>
          <ChevronDownIcon aria-hidden="true" />
        </div>
      </div>
    </aside>
  )
}

function EmployeesTable({
  copy,
  rtl,
}: {
  copy: MarcoHrCopy
  rtl: boolean
}) {
  return (
    <section
      aria-label={copy.policyTitle}
      className="marcohr-employee-table marcohr-gap"
      data-gap="component"
      data-gap-id="marcohr-employee-table"
      data-gap-severity="approximation"
      role="table"
    >
      <div className="marcohr-table-head" role="row">
        <span role="columnheader">
          <Checkbox aria-label={copy.name} />
        </span>
        <span role="columnheader">
          {copy.name}
          <SortMark />
        </span>
        <span role="columnheader">
          {copy.date}
          <SortMark />
        </span>
        <span role="columnheader">
          {copy.jobTitle}
          <SortMark />
        </span>
        <span role="columnheader">
          {copy.employmentType}
          <SortMark />
        </span>
        <span role="columnheader" />
      </div>

      <div className="marcohr-table-body" role="rowgroup">
        {peopleRows.map((row) => (
          <div className="marcohr-table-row" role="row" key={row.id}>
            <span role="cell">
              <Checkbox aria-label={row.name} />
            </span>
            <span className="marcohr-person-cell" role="cell">
              <EmployeeAvatar initials={row.initials} src={row.avatar} />
              <span>
                <strong>{row.name}</strong>
                <small>{row.email}</small>
              </span>
            </span>
            <span role="cell">{rtl ? row.dateRtl : row.date}</span>
            <span role="cell">{rtl ? row.jobRtl : row.job}</span>
            <span role="cell">
              {row.employmentType === "employment"
                ? copy.employment
                : copy.contractor}
            </span>
            <span role="cell">
              <Button
                aria-label={rtl ? "إجراءات الموظف" : "Employee actions"}
                className="marcohr-row-menu"
                size="icon-sm"
                type="button"
                variant="ghost"
              >
                <MoreHorizontalIcon />
              </Button>
            </span>
          </div>
        ))}
      </div>
    </section>
  )
}

function EmployeeAvatar({
  initials,
  src,
}: {
  initials: string
  src: string
}) {
  return (
    <Avatar className="marcohr-avatar" size="sm">
      <AvatarImage alt="" src={src} />
      <AvatarFallback className="marcohr-avatar-fallback" size="sm">
        {initials}
      </AvatarFallback>
    </Avatar>
  )
}

function SortMark() {
  return <span className="marcohr-sort-mark" aria-hidden="true" />
}
