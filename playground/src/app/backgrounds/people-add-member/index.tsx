import { HelpCircleIcon, SettingsIcon } from "lucide-react"

import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Select, SelectMenuItem } from "@/components/ui/select"
import {
  React,
  Avatar,
  AvatarFallback,
  Badge,
  BriefcaseIcon,
  Button,
  ButtonGroup,
  ButtonGroupItem,
  Checkbox,
  ChevronDownIcon,
  ChevronLeftIcon,
  ClockIcon,
  CreditCardIcon,
  Grid2X2Icon,
  Input,
  LayoutDashboardIcon,
  ListIcon,
  PanelLeftIcon,
  SearchIcon,
  UserIcon,
  UsersIcon,
  cn,
  type BackgroundImplementationProps,
} from "../shared"
import "./styles.css"

type PeopleAddCopy = {
  active: string
  addMember: string
  benefits: string
  businessContractor: string
  businessContractorDescription: string
  cancel: string
  country: string
  dashboard: string
  dismissed: string
  document: string
  draft: string
  employee: string
  employeeDescription: string
  firstName: string
  firstNameValue: string
  help: string
  individualContractor: string
  individualContractorDescription: string
  learnMore: string
  lastName: string
  lastNameValue: string
  onboarding: string
  offboarding: string
  payslip: string
  people: string
  peopleDescription: string
  performance: string
  personalDetails: string
  personalEmail: string
  personalEmailHelp: string
  policyDescription: string
  policyTitle: string
  save: string
  selectCountry: string
  setting: string
  start: string
  status: string
  step: string
  tableName: string
  tellUs: string
  tellUsDescription: string
  timeTools: string
  workerType: string
}

type PersonRow = {
  date: string
  email: string
  initials: string
  name: string
  status: "draft" | "active" | "hold"
  tone: "gold" | "blue" | "green" | "rose"
}

const ltrCopy: PeopleAddCopy = {
  active: "Active",
  addMember: "Add member",
  benefits: "Benefited",
  businessContractor: "Business contractor",
  businessContractorDescription:
    "Independent professional working on behalf of a business.",
  cancel: "Cancel",
  country: "Country",
  dashboard: "Dashboard",
  dismissed: "Dismissed",
  document: "Document",
  draft: "Draft",
  employee: "Employee",
  employeeDescription:
    "Worker paid an hourly or salaried wage with rights and benefits received through employment.",
  firstName: "First name",
  firstNameValue: "Uziel",
  help: "Support",
  individualContractor: "Individual contractor",
  individualContractorDescription:
    "Independent professional engaged under contract for a specific project or projects, usually on a short term basis.",
  learnMore: "Learn more about worker type classifications",
  lastName: "Last name",
  lastNameValue: "Renta",
  onboarding: "Onboarding",
  offboarding: "Offboarding",
  payslip: "Payslip",
  people: "People",
  peopleDescription: "Mange and collaborate within your organization's teams",
  performance: "Performance",
  personalDetails: "Personal details",
  personalEmail: "Personal email",
  personalEmailHelp:
    "Use an existing address that's not associated with your company. This team member will use this email to sign in to Gusto and receive certain personal info.",
  policyDescription:
    "Employees can be enrolled in one sick policy. Make sure that your policy is compliant with your state.",
  policyTitle: "Sick Leave Policy",
  save: "Save & continue",
  selectCountry: "Select country",
  setting: "Setting",
  start: "Start",
  status: "Status",
  step: "Step 1 of 4",
  tableName: "Name",
  tellUs: "Tell us who you'd like to add",
  tellUsDescription:
    "Candidates who embody innovation, teamwork, and a passion for excellence.",
  timeTools: "Time tools",
  workerType: "Worker type",
}

const rtlCopy: PeopleAddCopy = {
  active: "نشط",
  addMember: "إضافة عضو",
  benefits: "المزايا",
  businessContractor: "متعاقد تجاري",
  businessContractorDescription: "متخصص مستقل يعمل نيابة عن شركة.",
  cancel: "إلغاء",
  country: "الدولة",
  dashboard: "لوحة التحكم",
  dismissed: "مستبعد",
  document: "المستندات",
  draft: "مسودة",
  employee: "موظف",
  employeeDescription:
    "عامل يتقاضى أجرا بالساعة أو راتبا مع حقوق ومزايا يحصل عليها عبر التوظيف.",
  firstName: "الاسم الأول",
  firstNameValue: "عزئيل",
  help: "الدعم",
  individualContractor: "متعاقد مستقل",
  individualContractorDescription:
    "متخصص مستقل يعمل بموجب عقد لمشروع محدد أو عدة مشاريع، غالبا لمدة قصيرة.",
  learnMore: "اعرف المزيد عن تصنيفات نوع العامل",
  lastName: "اسم العائلة",
  lastNameValue: "رينتا",
  onboarding: "الانضمام",
  offboarding: "المغادرة",
  payslip: "قسيمة الراتب",
  people: "الأشخاص",
  peopleDescription: "إدارة فرق مؤسستك والتعاون معها",
  performance: "الأداء",
  personalDetails: "البيانات الشخصية",
  personalEmail: "البريد الشخصي",
  personalEmailHelp:
    "استخدم عنوانا موجودا غير مرتبط بشركتك. سيستخدم عضو الفريق هذا البريد لتسجيل الدخول إلى Gusto واستلام بعض المعلومات الشخصية.",
  policyDescription:
    "يمكن تسجيل الموظفين في سياسة إجازة مرضية واحدة. تأكد من توافق سياستك مع ولايتك.",
  policyTitle: "سياسة الإجازة المرضية",
  save: "حفظ ومتابعة",
  selectCountry: "اختر الدولة",
  setting: "الإعدادات",
  start: "البداية",
  status: "الحالة",
  step: "الخطوة 1 من 4",
  tableName: "الاسم",
  tellUs: "أخبرنا بمن ترغب في إضافته",
  tellUsDescription:
    "مرشحون يجسدون الابتكار والعمل الجماعي والشغف بالتميز.",
  timeTools: "أدوات الوقت",
  workerType: "نوع العامل",
}

const navItems = [
  { icon: LayoutDashboardIcon, key: "dashboard" },
  { active: true, icon: UsersIcon, key: "people" },
  { icon: CreditCardIcon, key: "payslip" },
  { icon: ClockIcon, key: "timeTools" },
  { icon: BriefcaseIcon, key: "benefits" },
  { icon: Grid2X2Icon, key: "performance" },
  { icon: UserIcon, key: "personalDetails" },
  { icon: SearchIcon, key: "jobReference", label: "Job & Reference", labelAr: "الوظيفة والمراجع" },
  { icon: ListIcon, key: "document" },
] satisfies Array<{
  active?: boolean
  icon: React.ElementType
  key: keyof PeopleAddCopy | "jobReference"
  label?: string
  labelAr?: string
}>

const peopleRows: PersonRow[] = [
  { date: "", email: "jamie@example.com", initials: "JC", name: "Jamie Croquetas", status: "draft", tone: "gold" },
  { date: "04 Jan 2024", email: "encarna@example.com", initials: "EH", name: "Encarna Homie", status: "active", tone: "blue" },
  { date: "14 Jan 2024", email: "cibeles@example.com", initials: "CV", name: "Cibeles Veterinario", status: "draft", tone: "rose" },
  { date: "19 Jan 2024", email: "esteban.rivera@example.com", initials: "EB", name: "Esteban BBVA", status: "draft", tone: "blue" },
  { date: "01 Feb 2024", email: "Iver204@example.com", initials: "IM", name: "Iver Make Up", status: "active", tone: "green" },
  { date: "05 Feb 2024", email: "trabajo.mitt@example.com", initials: "AT", name: "Agustin Trabajo", status: "draft", tone: "blue" },
  { date: "14 Feb 2024", email: "iyamiris.young@example.com", initials: "IS", name: "Iyamiris Cel Santander", status: "hold", tone: "green" },
  { date: "22 Feb 2024", email: "ahorro@example.com", initials: "VA", name: "Valerie Ahorro", status: "draft", tone: "green" },
  { date: "10 Mar 2024", email: "renta.reid@example.com", initials: "UR", name: "Uziel Renta", status: "active", tone: "gold" },
  { date: "15 Mar 2024", email: "ahorro@example.com", initials: "VA", name: "Valerie Ahorro", status: "draft", tone: "green" },
]

const workerOptions = [
  {
    key: "employee",
    descriptionKey: "employeeDescription",
  },
  {
    key: "individualContractor",
    descriptionKey: "individualContractorDescription",
  },
  {
    key: "businessContractor",
    descriptionKey: "businessContractorDescription",
  },
] satisfies Array<{
  key: keyof PeopleAddCopy
  descriptionKey: keyof PeopleAddCopy
}>

export function PeopleAddMemberBackground({
  rtl = false,
}: BackgroundImplementationProps) {
  const copy = rtl ? rtlCopy : ltrCopy

  return (
    <div
      aria-label={rtl ? "خلفية إضافة عضو إلى فريق الموارد البشرية" : "People Add Member Background"}
      className={cn("people-add-canvas", rtl && "is-rtl")}
      dir={rtl ? "rtl" : "ltr"}
      role="group"
    >
      <section
        className="people-add-shell people-add-gap"
        data-gap="layout/composition pattern"
        data-gap-id="people-hr-workspace-shell"
      >
        <div className="people-add-underlay" aria-hidden="true">
          <PeopleSidebar copy={copy} rtl={rtl} />
          <PeopleMain copy={copy} rtl={rtl} />
          <span className="people-add-dim-layer" />
        </div>
        <AddMemberPanel copy={copy} rtl={rtl} />
      </section>
    </div>
  )
}

export function PeopleAddMemberRtlBackground() {
  return <PeopleAddMemberBackground rtl />
}

function PeopleSidebar({ copy, rtl }: { copy: PeopleAddCopy; rtl: boolean }) {
  return (
    <aside
      className="people-add-sidebar people-add-gap"
      data-gap="component"
      data-gap-id="people-sidebar-navigation"
    >
      <div className="people-add-brand">
        <span className="people-add-brand-mark" aria-hidden="true">
          <span />
        </span>
        <strong>MarcoHR</strong>
        <PanelLeftIcon aria-hidden="true" />
      </div>

      <nav className="people-add-nav" aria-label={copy.people}>
        {navItems.map(({ active, icon: Icon, key, label, labelAr }) => (
          <span className={cn("people-add-nav-row", active && "is-active")} key={key}>
            <Icon aria-hidden="true" />
            <span>{key === "jobReference" ? (rtl ? labelAr : label) : copy[key]}</span>
          </span>
        ))}
      </nav>

      <div className="people-add-sidebar-utility">
        <span className="people-add-nav-row">
          <SettingsIcon aria-hidden="true" />
          <span>{copy.setting}</span>
        </span>
        <span className="people-add-nav-row">
          <HelpCircleIcon aria-hidden="true" />
          <span>{copy.help}</span>
        </span>
      </div>

      <div className="people-add-account">
        <Avatar className="people-add-account-avatar" size="sm">
          <AvatarFallback className="people-add-account-fallback" size="sm">
            SM
          </AvatarFallback>
        </Avatar>
        <span>
          <strong>{rtl ? "شاهد مياح" : "Shahid Miah"}</strong>
          <small dir="ltr">hello@wavespace.agency</small>
        </span>
        <ChevronDownIcon aria-hidden="true" />
      </div>
    </aside>
  )
}

function PeopleMain({ copy, rtl }: { copy: PeopleAddCopy; rtl: boolean }) {
  return (
    <main className="people-add-main">
      <header className="people-add-page-header">
        <div>
          <h3>{copy.people}</h3>
          <p>{copy.peopleDescription}</p>
        </div>
      </header>

      <ButtonGroup
        aria-label={copy.people}
        className="people-add-tabs"
        size="sm"
      >
        {[copy.active, copy.onboarding, copy.offboarding, copy.dismissed].map(
          (label, index) => (
            <ButtonGroupItem
              aria-pressed={index === 1}
              key={label}
              onMouseDown={(event) => event.preventDefault()}
            >
              {label}
            </ButtonGroupItem>
          )
        )}
      </ButtonGroup>

      <Input
        className="people-add-search"
        controlClassName="people-add-search-control"
        hasHelperText={false}
        hasInformationIcon={false}
        hasLabel={false}
        leadingIcon={<SearchIcon />}
        readOnly
        size="md"
      />

      <section className="people-add-policy">
        <h3>{copy.policyTitle}</h3>
        <p>{copy.policyDescription}</p>
      </section>

      <PeopleTable copy={copy} rtl={rtl} />
    </main>
  )
}

function PeopleTable({ copy, rtl }: { copy: PeopleAddCopy; rtl: boolean }) {
  return (
    <section
      className="people-add-table people-add-gap"
      data-gap="component"
      data-gap-id="people-table-and-status-rows"
      data-gap-severity="approximation"
    >
      <div className="people-add-table-head" role="row">
        <span>
          <Checkbox aria-label={copy.tableName} />
        </span>
        <span>{copy.tableName}</span>
        <span>{copy.start}</span>
        <span>{copy.status}</span>
      </div>
      {peopleRows.map((person) => (
        <div className="people-add-table-row" role="row" key={`${person.name}-${person.date}`}>
          <span>
            <Checkbox aria-label={person.name} />
          </span>
          <span className="people-add-person-cell">
            <Avatar className={cn("people-add-person-avatar", `tone-${person.tone}`)} size="sm">
              <AvatarFallback className="people-add-person-fallback" size="sm">
                {person.initials}
              </AvatarFallback>
            </Avatar>
            <span>
              <strong>{rtl ? localizePersonName(person.name) : person.name}</strong>
              <small dir="ltr">{person.email}</small>
            </span>
          </span>
          <span dir={rtl ? "rtl" : "ltr"}>{rtl ? localizeDate(person.date) : person.date}</span>
          <span>
            <StatusBadge copy={copy} status={person.status} />
          </span>
        </div>
      ))}
    </section>
  )
}

function StatusBadge({
  copy,
  status,
}: {
  copy: PeopleAddCopy
  status: PersonRow["status"]
}) {
  const meta = {
    active: {
      color: "danger" as const,
      label: copy.active,
    },
    draft: {
      color: "neutral" as const,
      label: copy.draft,
    },
    hold: {
      color: "green" as const,
      label: copy.active,
    },
  }[status]

  return (
    <Badge
      badgeStyle="light"
      className="people-add-status"
      color={meta.color}
      size="sm"
      type="dot"
    >
      {meta.label}
    </Badge>
  )
}

function AddMemberPanel({ copy, rtl }: { copy: PeopleAddCopy; rtl: boolean }) {
  return (
    <aside
      className="people-add-panel people-add-gap"
      data-gap="component"
      data-gap-id="add-member-side-panel"
      data-gap-severity="approximation"
    >
      <header className="people-add-panel-header">
        <div>
          <ChevronLeftIcon aria-hidden="true" data-rtl-flip="true" />
          <h3>{copy.addMember}</h3>
        </div>
        <a href="#background-people-add-member">{copy.step}</a>
      </header>

      <div className="people-add-panel-body">
        <section className="people-add-intro">
          <h4>{copy.tellUs}</h4>
          <p>{copy.tellUsDescription}</p>
        </section>

        <div className="people-add-field-stack">
          <Input
            className="people-add-form-input"
            controlClassName="people-add-form-input-control"
            defaultValue={copy.firstNameValue}
            hasHelperText={false}
            hasInformationIcon={false}
            kind="inline-add-on"
            label={copy.firstName}
            readOnly
            size="md"
          />
          <Input
            className="people-add-form-input"
            controlClassName="people-add-form-input-control"
            defaultValue={copy.lastNameValue}
            hasHelperText={false}
            hasInformationIcon={false}
            kind="inline-add-on"
            label={copy.lastName}
            readOnly
            size="md"
          />
        </div>

        <section className="people-add-worker">
          <h4>{copy.workerType}</h4>
          <a href="#background-people-add-member">{copy.learnMore}</a>
          <RadioGroup
            className="people-add-worker-options people-add-gap"
            data-gap="component"
            data-gap-id="worker-type-radio-stack"
            data-gap-severity="approximation"
            defaultValue="employee"
            hasLabel={false}
            orientation="vertical"
          >
            {workerOptions.map((option) => (
              <RadioGroupItem
                description={copy[option.descriptionKey]}
                key={option.key}
                label={copy[option.key]}
                value={option.key}
              />
            ))}
          </RadioGroup>
        </section>

        <Select
          className="people-add-country"
          dir={rtl ? "rtl" : "ltr"}
          hasLeadingIcon={false}
          hasLabel
          hasTrailingIcon={false}
          label={copy.country}
          size="md"
          triggerClassName="people-add-country-trigger"
          value={copy.selectCountry}
        >
          <SelectMenuItem label={copy.selectCountry} selected />
        </Select>

        <Input
          className="people-add-form-input people-add-email-input"
          controlClassName="people-add-form-input-control"
          hasInformationIcon={false}
          kind="inline-add-on"
          label={copy.personalEmail}
          message={copy.personalEmailHelp}
          placeholder={rtl ? "أضف بريدا" : "Add a email"}
          readOnly
          size="md"
        />
      </div>

      <footer className="people-add-panel-footer">
        <Button
          className="people-add-cancel"
          size="sm"
          type="button"
          variant="outline"
        >
          {copy.cancel}
        </Button>
        <Button className="people-add-save" size="sm" type="button">
          {copy.save}
        </Button>
      </footer>
    </aside>
  )
}

function localizePersonName(name: string) {
  const names: Record<string, string> = {
    "Agustin Trabajo": "أغوستين تراباخو",
    "Cibeles Veterinario": "سيبيليس فيتريناريو",
    "Encarna Homie": "إنكارنا هومي",
    "Esteban BBVA": "إستيبان بي بي في إيه",
    "Iver Make Up": "إيفر ميك أب",
    "Iyamiris Cel Santander": "إياميريس سيل سانتاندير",
    "Jamie Croquetas": "جيمي كروكيتاس",
    "Uziel Renta": "عزئيل رينتا",
    "Valerie Ahorro": "فاليري أهورّو",
  }

  return names[name] || name
}

function localizeDate(date: string) {
  const dates: Record<string, string> = {
    "01 Feb 2024": "01 فبراير 2024",
    "04 Jan 2024": "04 يناير 2024",
    "05 Feb 2024": "05 فبراير 2024",
    "10 Mar 2024": "10 مارس 2024",
    "14 Feb 2024": "14 فبراير 2024",
    "14 Jan 2024": "14 يناير 2024",
    "15 Mar 2024": "15 مارس 2024",
    "19 Jan 2024": "19 يناير 2024",
    "22 Feb 2024": "22 فبراير 2024",
  }

  return dates[date] || date
}
