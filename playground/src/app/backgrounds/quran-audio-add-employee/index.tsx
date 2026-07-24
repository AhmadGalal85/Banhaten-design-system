import {
  BellIcon,
  BotIcon,
  Building2Icon,
  ChevronDownIcon,
  ChevronRightIcon,
  DatabaseIcon,
  FileTextIcon,
  SettingsIcon,
  ShieldIcon,
} from "lucide-react"

import {
  React,
  Avatar,
  AvatarFallback,
  BriefcaseIcon,
  Button,
  ButtonGroup,
  ButtonGroupItem,
  ChevronLeftIcon,
  LayoutDashboardIcon,
  LogOutIcon,
  Select,
  SelectMenuItem,
  UsersIcon,
  cn,
  Input,
  type BackgroundImplementationProps,
} from "../shared"
import "./styles.css"

type LocalizedText = {
  en: string
  ar: string
}

type FieldDefinition = {
  key: string
  label: LocalizedText
  value: LocalizedText
  kind?: "input" | "select" | "soft"
  valueDirection?: "ltr" | "rtl"
}

type PageCopy = {
  addEmployee: string
  back: string
  breadcrumbRoot: string
  contractDetails: string
  employmentDetails: string
  employmentInformation: string
  exempt: string
  next: string
  notExempt: string
  organization: string
  personalDetails: string
  profileName: string
  welcome: string
}

const pageCopy: Record<"en" | "ar", PageCopy> = {
  en: {
    addEmployee: "Add New Employee",
    back: "Back",
    breadcrumbRoot: "Employees",
    contractDetails: "Contract Details",
    employmentDetails: "Employment Details",
    employmentInformation: "Employment Information",
    exempt: "Exempt",
    next: "Next",
    notExempt: "Not Exempt",
    organization: "People And Culture",
    personalDetails: "Personal Details",
    profileName: "Omar Ali",
    welcome: "Welcome Back Mohamed!",
  },
  ar: {
    addEmployee: "إضافة موظف جديد",
    back: "رجوع",
    breadcrumbRoot: "الموظفون",
    contractDetails: "تفاصيل العقد",
    employmentDetails: "تفاصيل التوظيف",
    employmentInformation: "معلومات التوظيف",
    exempt: "معفى",
    next: "التالي",
    notExempt: "غير معفى",
    organization: "الأفراد والثقافة",
    personalDetails: "البيانات الشخصية",
    profileName: "عمر علي",
    welcome: "مرحباً بعودتك يا محمد!",
  },
}

const navigationItems = [
  { icon: LayoutDashboardIcon, label: { en: "Dashboard", ar: "لوحة التحكم" } },
  {
    active: true,
    icon: UsersIcon,
    label: { en: "Employees", ar: "الموظفون" },
  },
  {
    icon: Building2Icon,
    label: { en: "Organisational Structure", ar: "الهيكل التنظيمي" },
  },
  { icon: FileTextIcon, label: { en: "Report", ar: "التقارير" } },
  {
    expandable: true,
    icon: ShieldIcon,
    label: { en: "Permissions", ar: "الصلاحيات" },
  },
  {
    icon: BriefcaseIcon,
    label: { en: "Company Document", ar: "مستندات الشركة" },
  },
  { icon: DatabaseIcon, label: { en: "HR Services", ar: "خدمات الموارد" } },
  {
    expandable: true,
    icon: BotIcon,
    label: { en: "Automation", ar: "الأتمتة" },
  },
  {
    expandable: true,
    icon: SettingsIcon,
    label: { en: "System Management", ar: "إدارة النظام" },
  },
] satisfies Array<{
  active?: boolean
  expandable?: boolean
  icon: React.ElementType
  label: LocalizedText
}>

const fieldRows: FieldDefinition[][] = [
  [
    field("employee-id", "Employee ID", "معرّف الموظف", "EMP-10245", "EMP-10245"),
    field(
      "full-name-en",
      "Full Name (English)",
      "الاسم الكامل (بالإنجليزية)",
      "Mohamed Ahmed Ali",
      "Mohamed Ahmed Ali",
      "input",
      "ltr"
    ),
    field(
      "full-name-ar",
      "Full Name (Arabic)",
      "الاسم الكامل (بالعربية)",
      "محمد احمد علي",
      "محمد أحمد علي",
      "input",
      "rtl"
    ),
  ],
  [
    field(
      "sponsor",
      "Sponsor Name",
      "اسم الكفيل",
      "Kaffat Company",
      "شركة كفّات",
      "select"
    ),
    field(
      "business-entity",
      "Business Entity",
      "الكيان التجاري",
      "Kaffat",
      "كفّات",
      "select"
    ),
    field(
      "hierarchy",
      "Hierarchy",
      "التسلسل الإداري",
      "Digital Solutions (Department)",
      "الحلول الرقمية (الإدارة)",
      "select"
    ),
    field(
      "job-title",
      "Job Title",
      "المسمى الوظيفي",
      "UI/UX Designer",
      "مصمم واجهات وتجربة مستخدم",
      "select"
    ),
  ],
  [
    field(
      "employment-type",
      "Employment Type",
      "نوع التوظيف",
      "Full-Time",
      "دوام كامل",
      "select"
    ),
    field("classification", "Classification", "التصنيف", "Per", "فردي"),
    field("job-grade", "Job Grade", "الدرجة الوظيفية", "Grade 7", "الدرجة 7", "select"),
    field("salary-scale", "Salary Scale", "سلم الرواتب", "3000 SAR", "٣٠٠٠ ر.س", "select"),
  ],
  [
    field(
      "direct-manager",
      "Direct Manager",
      "المدير المباشر",
      "Mohamed Kamal",
      "محمد كمال",
      "select"
    ),
    field(
      "visa-title",
      "Job Title in Visa",
      "المسمى في التأشيرة",
      "Project Manager",
      "مدير مشروع",
      "select"
    ),
    field(
      "iqama-title",
      "Job Title in Iqama",
      "المسمى في الإقامة",
      "Designer",
      "مصمم",
      "select"
    ),
    field(
      "gosi-title",
      "Job Title in GOSI",
      "المسمى في التأمينات",
      "Designer",
      "مصمم",
      "select"
    ),
  ],
  [
    field("project", "Project", "المشروع", "CC-DS-014", "CC-DS-014"),
    field(
      "project-manager",
      "Project Manager",
      "مدير المشروع",
      "Ali Ahmed",
      "علي أحمد"
    ),
    field("hire-date", "Hire Date", "تاريخ التعيين", "15 March 2022", "١٥ مارس ٢٠٢٢"),
    field("join-date", "Join Date", "تاريخ الانضمام", "15 March 2022", "١٥ مارس ٢٠٢٢"),
  ],
  [
    field("shift-plan", "Shift plan", "خطة الوردية", "Duty", "مناوبة", "select"),
    field("shift-default", "Shift Default Type", "نوع الوردية الافتراضي", "Shift", "وردية"),
    field("regular-type", "Regular Type", "نوع الدوام", "Fixed", "ثابت", "soft"),
  ],
  [
    field("card-id", "Card ID", "معرّف البطاقة", "EMP-10245", "EMP-10245"),
    field("locations", "Locations", "المواقع", "Jedda,makka", "جدة، مكة"),
    field(
      "contract-type",
      "Contract Type",
      "نوع العقد",
      "Direct Contract",
      "عقد مباشر",
      "select"
    ),
    field("contract-number", "Contract Number", "رقم العقد", "238792", "٢٣٨٧٩٢"),
  ],
  [
    field("duration", "Duration", "المدة", "2 Years", "سنتان"),
    field(
      "contract-end",
      "Contract End Date",
      "تاريخ نهاية العقد",
      "15 March 2024",
      "١٥ مارس ٢٠٢٤"
    ),
    field("phone-work", "Phone Work", "هاتف العمل", "0111032939", "٠١١١٠٣٢٩٣٩"),
    field("extension", "Extension Number", "رقم التحويلة", "2092", "٢٠٩٢"),
  ],
]

const probationField = field(
  "probation-period",
  "Probation Period in Days",
  "فترة التجربة بالأيام",
  "90 day",
  "٩٠ يوماً"
)

export function QuranAudioAddEmployeeBackground({
  rtl = false,
}: BackgroundImplementationProps) {
  const locale = rtl ? "ar" : "en"
  const copy = pageCopy[locale]

  return (
    <div
      aria-label={
        rtl
          ? "واجهة إضافة موظف جديدة للأفراد والثقافة"
          : "Quran Audio add new employee workspace"
      }
      className={cn("quran-audio-canvas", rtl && "is-rtl")}
      dir={rtl ? "rtl" : "ltr"}
      role="group"
    >
      <section
        className="quran-audio-workspace quran-audio-marker quran-audio-marker--missing"
        data-gap="layout/composition pattern"
        data-gap-id="quran-audio-workspace-shell"
      >
        <OrganizationSwitcher copy={copy} />
        <AccountHeader copy={copy} rtl={rtl} />
        <Sidebar locale={locale} rtl={rtl} />
        <EmployeeForm copy={copy} locale={locale} rtl={rtl} />
      </section>
    </div>
  )
}

export function QuranAudioAddEmployeeRtlBackground() {
  return <QuranAudioAddEmployeeBackground rtl />
}

function OrganizationSwitcher({ copy }: { copy: PageCopy }) {
  return (
    <div className="quran-audio-organization">
      <span className="quran-audio-organization-icon" aria-hidden="true">
        <UsersIcon />
      </span>
      <strong>{copy.organization}</strong>
      <ChevronDownIcon aria-hidden="true" />
    </div>
  )
}

function AccountHeader({ copy, rtl }: { copy: PageCopy; rtl: boolean }) {
  return (
    <header className="quran-audio-account-header">
      <div className="quran-audio-welcome">
        <strong>{copy.welcome}</strong>
        <span aria-hidden="true">👋🏻</span>
      </div>

      <div className="quran-audio-account-actions">
        <Button
          aria-label={rtl ? "الإشعارات" : "Notifications"}
          className="quran-audio-notification"
          size="icon-sm"
          type="button"
          variant="ghost"
        >
          <BellIcon />
        </Button>
        <span className="quran-audio-account-divider" aria-hidden="true" />
        <Avatar className="quran-audio-avatar" size="sm">
          <AvatarFallback className="quran-audio-avatar-fallback" size="sm">
            OA
          </AvatarFallback>
        </Avatar>
        <strong>{copy.profileName}</strong>
        <ChevronDownIcon aria-hidden="true" />
      </div>
    </header>
  )
}

function Sidebar({
  locale,
  rtl,
}: {
  locale: "en" | "ar"
  rtl: boolean
}) {
  return (
    <aside
      className="quran-audio-sidebar quran-audio-marker quran-audio-marker--approx"
      data-gap="component approximation"
      data-gap-id="quran-audio-sidebar-navigation"
    >
      <nav aria-label={rtl ? "التنقل الرئيسي" : "Main navigation"}>
        {navigationItems.map(({ active, expandable, icon: Icon, label }) => (
          <a
            aria-current={active ? "page" : undefined}
            className={cn("quran-audio-nav-item", active && "is-active")}
            href="#background-quran-audio-add-employee"
            key={label.en}
          >
            <Icon aria-hidden="true" />
            <span>{label[locale]}</span>
            {expandable ? (
              <ChevronRightIcon aria-hidden="true" data-rtl-flip="true" />
            ) : null}
          </a>
        ))}
      </nav>

      <a
        className="quran-audio-logout"
        href="#background-quran-audio-add-employee"
      >
        <LogOutIcon aria-hidden="true" data-rtl-flip="true" />
        <span>{rtl ? "تسجيل الخروج" : "Logout"}</span>
      </a>
    </aside>
  )
}

function EmployeeForm({
  copy,
  locale,
  rtl,
}: {
  copy: PageCopy
  locale: "en" | "ar"
  rtl: boolean
}) {
  return (
    <main className="quran-audio-main">
      <div className="quran-audio-breadcrumb">
        <UsersIcon aria-hidden="true" />
        <strong>{copy.breadcrumbRoot}</strong>
        <ChevronRightIcon aria-hidden="true" data-rtl-flip="true" />
        <span>{copy.addEmployee}</span>
      </div>

      <div className="quran-audio-main-divider" />

      <ProgressStepper copy={copy} />

      <section
        className="quran-audio-employment quran-audio-marker quran-audio-marker--approx"
        data-gap="component approximation"
        data-gap-id="quran-audio-employment-form-grid"
      >
        <h2>{copy.employmentInformation}</h2>

        <div className="quran-audio-field-rows">
          {fieldRows.map((row, rowIndex) => (
            <div className="quran-audio-field-row" key={row[0].key}>
              {row.map((definition) => (
                <EmploymentField
                  definition={definition}
                  locale={locale}
                  rtl={rtl}
                  key={definition.key}
                />
              ))}
              {rowIndex === 0 ? <span aria-hidden="true" /> : null}
            </div>
          ))}

          <div className="quran-audio-field-row quran-audio-final-row">
            <EmploymentField
              definition={probationField}
              locale={locale}
              rtl={rtl}
            />
            <section
              className="quran-audio-inferred quran-audio-marker quran-audio-marker--inferred"
              data-gap="inferred continuation"
              data-gap-id="quran-audio-inferred-probation-controls"
            >
              <span className="quran-audio-field-label">
                {rtl ? "الإعفاء من فترة التجربة" : "Exempt of Probation Period"}
              </span>
              <ButtonGroup
                aria-label={
                  rtl
                    ? "حالة الإعفاء من فترة التجربة"
                    : "Probation exemption status"
                }
                className="quran-audio-exemption"
                size="sm"
              >
                <ButtonGroupItem aria-pressed>{copy.exempt}</ButtonGroupItem>
                <ButtonGroupItem aria-pressed={false}>
                  {copy.notExempt}
                </ButtonGroupItem>
              </ButtonGroup>
            </section>
          </div>
        </div>
      </section>

      <footer className="quran-audio-form-actions">
        <Button
          className="quran-audio-back"
          size="lg"
          type="button"
          variant="outline"
        >
          <ChevronLeftIcon aria-hidden="true" data-rtl-flip="true" />
          {copy.back}
        </Button>
        <Button className="quran-audio-next" size="lg" type="button">
          {copy.next}
          <ChevronRightIcon aria-hidden="true" data-rtl-flip="true" />
        </Button>
      </footer>
    </main>
  )
}

function ProgressStepper({ copy }: { copy: PageCopy }) {
  const steps = [
    copy.personalDetails,
    copy.employmentDetails,
    copy.contractDetails,
  ]

  return (
    <section
      aria-label={copy.employmentDetails}
      className="quran-audio-stepper quran-audio-marker quran-audio-marker--approx"
      data-gap="component approximation"
      data-gap-id="quran-audio-progress-stepper"
    >
      <div className="quran-audio-stepper-track">
        {steps.map((label, index) => (
          <React.Fragment key={label}>
            <div
              className={cn(
                "quran-audio-step",
                index === 0 && "is-complete",
                index === 1 && "is-active"
              )}
            >
              <span>{index + 1}</span>
              <strong>{label}</strong>
            </div>
            {index < steps.length - 1 ? (
              <span
                aria-hidden="true"
                className={cn(
                  "quran-audio-step-line",
                  index === 0 && "is-complete"
                )}
              />
            ) : null}
          </React.Fragment>
        ))}
      </div>
    </section>
  )
}

function EmploymentField({
  definition,
  locale,
  rtl,
}: {
  definition: FieldDefinition
  locale: "en" | "ar"
  rtl: boolean
}) {
  const label = definition.label[locale]
  const value = definition.value[locale]
  const direction = rtl ? "rtl" : definition.valueDirection || "ltr"

  return (
    <div className="quran-audio-field">
      <span className="quran-audio-field-label">{label}</span>
      {definition.kind === "select" ? (
        <Select
          className="quran-audio-select"
          dir={direction}
          expandIcon={false}
          hasInformationIcon={false}
          hasLabel={false}
          hasLeadingIcon={false}
          hasTrailingIcon={false}
          size="lg"
          triggerClassName="quran-audio-select-trigger"
          value={value}
        >
          <SelectMenuItem label={value} selected />
        </Select>
      ) : (
        <Input
          className="quran-audio-input"
          controlClassName="quran-audio-input-control"
          dir={direction}
          hasHelperText={false}
          hasInformationIcon={false}
          hasLabel={false}
          kind="inline-add-on"
          readOnly
          size="lg"
          state={definition.kind === "soft" ? "disabled" : "filled"}
          value={value}
          variant={definition.kind === "soft" ? "soft" : "default"}
        />
      )}
    </div>
  )
}

function field(
  key: string,
  labelEn: string,
  labelAr: string,
  valueEn: string,
  valueAr: string,
  kind: FieldDefinition["kind"] = "input",
  valueDirection?: FieldDefinition["valueDirection"]
): FieldDefinition {
  return {
    key,
    kind,
    label: { en: labelEn, ar: labelAr },
    value: { en: valueEn, ar: valueAr },
    valueDirection,
  }
}
