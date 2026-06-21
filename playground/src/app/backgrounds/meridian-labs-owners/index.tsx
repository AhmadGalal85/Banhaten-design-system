import { Alert } from "@/components/ui/alert"

import {
  React,
  Avatar,
  AvatarFallback,
  Badge,
  Button,
  CheckIcon,
  ChevronDownIcon,
  ChevronLeftIcon,
  Input,
  MoreHorizontalIcon,
  Select,
  SelectMenuItem,
  UsersIcon,
  cn,
  type BackgroundImplementationProps,
} from "../shared"
import "./styles.css"

type MeridianCopy = {
  accountEmail: string
  accountName: string
  actionNeeded: string
  admin: string
  back: string
  businessInfo: string
  businessInfoCaption: string
  citizenshipDescription: string
  citizenshipLabel: string
  citizenshipTitle: string
  dateBirthQuestion: string
  dateBirthTitle: string
  day: string
  documents: string
  documentsCaption: string
  esc: string
  fixNow: string
  founderRole: string
  inProgress: string
  missingId: string
  month: string
  nonResident: string
  owners: string
  ownersCaption: string
  ownershipDescription: string
  ownershipDetails: string
  phoneCode: string
  phoneLabel: string
  reviewSubmit: string
  reviewSubmitCaption: string
  setupTitle: string
  stakeholderDescription: string
  stakeholderTitle: string
  verified: string
  year: string
}

type OwnerStatus = "verified" | "action" | "progress"

type Owner = {
  initials: string
  name: string
  nameAr: string
  role: string
  roleAr: string
  status: OwnerStatus
}

export const meridianLabsOwnersImplementationMap = [
  {
    element: "Outer grey stage, rounded product frame, topbar, dashed guide rails",
    primitive: "Local layout composition using Banhaten surface, border, radius, shadow, and neutral background tokens",
    status: "missing",
  },
  {
    element: "Meridian Labs brand mark and bottom account avatar artwork",
    primitive: "Tokenized CSS placeholders plus Banhaten Avatar fallback for the account user",
    status: "approximated",
  },
  {
    element: "Left setup navigation with completed, current, and future steps",
    primitive: "Local status-aware stepper composition using Banhaten typography, spacing, border, and accent tokens",
    status: "missing",
  },
  {
    element: "Owner list rows, status badges, overflow actions, and fix action",
    primitive: "Banhaten Avatar, Badge, Button, and icon primitives inside a local owner-row composition",
    status: "approximated",
  },
  {
    element: "Missing government ID warning strip",
    primitive: "Banhaten Alert warning component inside the owner-row composition",
    status: "approximated",
  },
  {
    element: "Expanded owner form sections and dividers",
    primitive: "Local form-section layout using Banhaten typography, divider, spacing, and surface tokens",
    status: "approximated",
  },
  {
    element: "Citizenship, phone, and date-of-birth controls",
    primitive: "Banhaten Select and Input primitives with existing control tokens",
    status: "implemented",
  },
  {
    element: "Lower date-of-birth continuation clipped by the reference crop",
    primitive: "Banhaten Input primitives in an inferred continuation marked in Missing mode",
    status: "inferred",
  },
] as const

const ltrCopy: MeridianCopy = {
  accountEmail: "info@timothymaarv.me",
  accountName: "Timothy M.",
  actionNeeded: "Action needed",
  admin: "Admin",
  back: "Back to dashboard",
  businessInfo: "Business info",
  businessInfoCaption: "Tell us about your company",
  citizenshipDescription:
    "If Jeff is not a citizen, that's okay. We support founders across the globe.",
  citizenshipLabel: "Citizenship status",
  citizenshipTitle: "Citizenship status",
  dateBirthQuestion: "What is Jeff's date of birth?",
  dateBirthTitle: "Date of Birth",
  day: "Day",
  documents: "Documents",
  documentsCaption: "Upload your verification files",
  esc: "esc",
  fixNow: "Fix now",
  founderRole: "Founder",
  inProgress: "In progress",
  missingId: "Missing government-issued ID",
  month: "Month",
  nonResident: "Non-Resident",
  owners: "Owners",
  ownersCaption: "Tell us about your stakeholders",
  ownershipDescription:
    "Tell us about your stakeholders, or anyone with 25% or more stake in your company.",
  ownershipDetails: "Ownership details",
  phoneCode: "+1",
  phoneLabel: "Phone number (with country code)",
  reviewSubmit: "Review & Submit",
  reviewSubmitCaption: "Confirm and submit",
  setupTitle: "Set up your account",
  stakeholderDescription: "We also need to know where Jeff comes from.",
  stakeholderTitle: "Stakeholder information",
  verified: "Verified",
  year: "Year",
}

const rtlCopy: MeridianCopy = {
  accountEmail: "info@timothymaarv.me",
  accountName: "تيموثي م.",
  actionNeeded: "يتطلب إجراء",
  admin: "مدير",
  back: "العودة إلى لوحة التحكم",
  businessInfo: "معلومات النشاط",
  businessInfoCaption: "أخبرنا عن شركتك",
  citizenshipDescription:
    "إذا لم يكن جيف مواطنا، فلا بأس. نحن ندعم المؤسسين حول العالم.",
  citizenshipLabel: "حالة الجنسية",
  citizenshipTitle: "حالة الجنسية",
  dateBirthQuestion: "ما تاريخ ميلاد جيف؟",
  dateBirthTitle: "تاريخ الميلاد",
  day: "اليوم",
  documents: "المستندات",
  documentsCaption: "ارفع ملفات التحقق",
  esc: "esc",
  fixNow: "إصلاح الآن",
  founderRole: "مؤسس",
  inProgress: "قيد التنفيذ",
  missingId: "بطاقة هوية حكومية مفقودة",
  month: "الشهر",
  nonResident: "غير مقيم",
  owners: "المالكون",
  ownersCaption: "أخبرنا عن أصحاب الحصص",
  ownershipDescription:
    "أخبرنا عن أصحاب الحصص أو أي شخص يمتلك 25% أو أكثر في شركتك.",
  ownershipDetails: "تفاصيل الملكية",
  phoneCode: "+1",
  phoneLabel: "رقم الهاتف (مع رمز الدولة)",
  reviewSubmit: "المراجعة والإرسال",
  reviewSubmitCaption: "تأكيد وإرسال",
  setupTitle: "إعداد حسابك",
  stakeholderDescription: "نحتاج أيضا إلى معرفة مصدر جيف.",
  stakeholderTitle: "معلومات صاحب الحصة",
  verified: "تم التحقق",
  year: "السنة",
}

const ownerRows: Owner[] = [
  {
    initials: "M",
    name: "Mitchell Jordan",
    nameAr: "ميتشل جوردان",
    role: "Founder",
    roleAr: "مؤسس",
    status: "verified",
  },
  {
    initials: "J",
    name: "Jeff Kurt",
    nameAr: "جيف كورت",
    role: "CFO",
    roleAr: "المدير المالي",
    status: "action",
  },
  {
    initials: "J",
    name: "Jeff Kurt",
    nameAr: "جيف كورت",
    role: "CFO",
    roleAr: "المدير المالي",
    status: "progress",
  },
]

const setupSteps = [
  {
    captionKey: "businessInfoCaption",
    key: "businessInfo",
    state: "complete",
  },
  {
    captionKey: "ownersCaption",
    key: "owners",
    state: "current",
  },
  {
    captionKey: "documentsCaption",
    key: "documents",
    state: "upcoming",
  },
  {
    captionKey: "reviewSubmitCaption",
    key: "reviewSubmit",
    state: "upcoming",
  },
] as const satisfies Array<{
  captionKey:
    | "businessInfoCaption"
    | "documentsCaption"
    | "ownersCaption"
    | "reviewSubmitCaption"
  key: "businessInfo" | "documents" | "owners" | "reviewSubmit"
  state: "complete" | "current" | "upcoming"
}>

export function MeridianLabsOwnersBackground({
  rtl = false,
}: BackgroundImplementationProps) {
  const copy = rtl ? rtlCopy : ltrCopy

  return (
    <div
      aria-label={rtl ? "خلفية مالكي Meridian Labs" : "Meridian Labs Owners Background"}
      className={cn("meridian-owners-canvas", rtl && "is-rtl")}
      dir={rtl ? "rtl" : "ltr"}
      role="group"
    >
      <section
        className="meridian-shell meridian-gap"
        data-gap="layout/composition pattern"
        data-gap-id="meridian-onboarding-shell"
      >
        <Topbar copy={copy} rtl={rtl} />
        <div className="meridian-body">
          <Sidebar copy={copy} rtl={rtl} />
          <OwnersWorkspace copy={copy} rtl={rtl} />
        </div>
      </section>
    </div>
  )
}

export function MeridianLabsOwnersRtlBackground() {
  return <MeridianLabsOwnersBackground rtl />
}

function Topbar({ copy, rtl }: { copy: MeridianCopy; rtl: boolean }) {
  return (
    <header className="meridian-topbar">
      <div
        className="meridian-brand meridian-gap"
        data-gap="icon asset"
        data-gap-id="meridian-brand-and-account-assets"
        data-gap-severity="approximation"
      >
        <span className="meridian-brand-mark" aria-hidden="true">
          <span />
        </span>
        <span className="meridian-brand-divider" aria-hidden="true" />
        <strong>Meridian Labs</strong>
      </div>

      <Button
        className="meridian-back-button"
        size="sm"
        type="button"
        variant="ghost"
      >
        <ChevronLeftIcon data-icon="inline-start" data-rtl-flip="true" />
        {copy.back}
        <kbd>{rtl ? copy.esc : copy.esc}</kbd>
      </Button>
    </header>
  )
}

function Sidebar({ copy, rtl }: { copy: MeridianCopy; rtl: boolean }) {
  return (
    <aside
      aria-label={copy.setupTitle}
      className="meridian-sidebar meridian-gap"
      data-gap="component"
      data-gap-id="meridian-sidebar-stepper"
    >
      <div className="meridian-sidebar-heading">
        <UsersIcon aria-hidden="true" />
        <strong>{copy.setupTitle}</strong>
      </div>

      <ol className="meridian-step-list">
        {setupSteps.map((step) => (
          <li className="meridian-step" data-state={step.state} key={step.key}>
            <span className="meridian-step-marker" aria-hidden="true">
              {step.state === "complete" ? <CheckIcon /> : null}
            </span>
            <span className="meridian-step-copy">
              <strong>{copy[step.key]}</strong>
              <small>{copy[step.captionKey]}</small>
            </span>
          </li>
        ))}
      </ol>

      <div
        className="meridian-account-card meridian-gap"
        data-gap="image asset"
        data-gap-id="meridian-brand-and-account-assets"
        data-gap-severity="approximation"
      >
        <Avatar className="meridian-account-avatar" size="sm">
          <AvatarFallback className="meridian-account-avatar-fallback" size="sm">
            TM
          </AvatarFallback>
        </Avatar>
        <span>
          <strong>{copy.accountName}</strong>
          <small dir="ltr">{copy.accountEmail}</small>
        </span>
        <ChevronDownIcon aria-hidden="true" />
      </div>
    </aside>
  )
}

function OwnersWorkspace({ copy, rtl }: { copy: MeridianCopy; rtl: boolean }) {
  return (
    <main className="meridian-workspace">
      <header className="meridian-page-header">
        <h2>{copy.owners}</h2>
      </header>

      <section className="meridian-owner-area" aria-label={copy.ownershipDetails}>
        <div className="meridian-section-intro">
          <h3>{copy.ownershipDetails}</h3>
          <p>{copy.ownershipDescription}</p>
        </div>

        <div
          className="meridian-owner-list meridian-gap"
          data-gap="component"
          data-gap-id="meridian-owner-card-list"
          data-gap-severity="approximation"
        >
          <OwnerCard copy={copy} owner={ownerRows[0]} rtl={rtl} />
          <OwnerCard copy={copy} owner={ownerRows[1]} rtl={rtl} />
          <OwnerCard copy={copy} expanded owner={ownerRows[2]} rtl={rtl} />
        </div>
      </section>
    </main>
  )
}

function OwnerCard({
  copy,
  expanded = false,
  owner,
  rtl,
}: {
  copy: MeridianCopy
  expanded?: boolean
  owner: Owner
  rtl: boolean
}) {
  const statusMeta = getOwnerStatusMeta(copy, owner.status)
  const displayName = rtl ? owner.nameAr : owner.name
  const displayRole = rtl ? owner.roleAr : owner.role

  return (
    <article
      className={cn(
        "meridian-owner-card",
        owner.status === "action" && "has-alert",
        expanded && "is-expanded"
      )}
    >
      <div className="meridian-owner-summary">
        <Avatar className="meridian-owner-avatar" size="sm">
          <AvatarFallback className="meridian-owner-avatar-fallback" size="sm">
            {owner.initials}
          </AvatarFallback>
        </Avatar>

        <div className="meridian-owner-copy">
          <h3>
            <span>{displayName}</span>
            <Badge badgeStyle="light" color={statusMeta.color} size="xs">
              {statusMeta.label}
            </Badge>
          </h3>
          <p>
            {displayRole}
            <span aria-hidden="true"> · </span>
            {owner.status === "verified" ? "60%" : "30%"}{" "}
            {rtl ? "ملكية" : "ownership"}
          </p>
        </div>

        <div className="meridian-owner-actions">
          {owner.status === "action" ? (
            <Button size="xs" type="button" variant="outline">
              {copy.fixNow}
            </Button>
          ) : null}
          <Button
            aria-label={rtl ? "خيارات المالك" : "Owner actions"}
            size="icon-xs"
            type="button"
            variant="outline"
          >
            <MoreHorizontalIcon />
          </Button>
        </div>
      </div>

      {owner.status === "action" ? (
        <Alert
          className="meridian-owner-alert meridian-gap"
          data-gap="component"
          data-gap-id="meridian-owner-alert"
          data-gap-severity="approximation"
          dir={rtl ? "rtl" : "ltr"}
          showActions={false}
          showCloseButton={false}
          status="warning"
          title={copy.missingId}
        />
      ) : null}

      {expanded ? <OwnerForm copy={copy} rtl={rtl} /> : null}
    </article>
  )
}

function OwnerForm({ copy, rtl }: { copy: MeridianCopy; rtl: boolean }) {
  return (
    <div
      className="meridian-owner-form meridian-gap"
      data-gap="layout/composition pattern"
      data-gap-id="meridian-owner-form-sections"
      data-gap-severity="approximation"
    >
      <FormSection
        description={copy.citizenshipDescription}
        title={copy.citizenshipTitle}
      >
        <Select
          className="meridian-field"
          defaultSelectValue="non-resident"
          dir={rtl ? "rtl" : "ltr"}
          hasHelperText={false}
          hasInformationIcon={false}
          hasLeadingIcon={false}
          label={copy.citizenshipLabel}
          size="md"
          value={copy.nonResident}
        >
          <SelectMenuItem label={copy.nonResident} selected value="non-resident" />
        </Select>
      </FormSection>

      <FormSection
        description={copy.stakeholderDescription}
        title={copy.stakeholderTitle}
      >
        <div className="meridian-phone-group">
          <span className="meridian-field-label">{copy.phoneLabel}</span>
          <div className="meridian-phone-controls">
            <Select
              className="meridian-country-select"
              defaultSelectValue="us"
              dir={rtl ? "rtl" : "ltr"}
              hasHelperText={false}
              hasInformationIcon={false}
              hasLabel={false}
              hasLeadingIcon={false}
              size="md"
              value={<CountryFlag />}
            >
              <SelectMenuItem label="US" selected value="us" />
            </Select>
            <Input
              className="meridian-phone-input"
              defaultValue={copy.phoneCode}
              dir={rtl ? "rtl" : "ltr"}
              hasHelperText={false}
              hasInformationIcon={false}
              hasLabel={false}
              readOnly
              size="md"
              state="filled"
            />
          </div>
        </div>
      </FormSection>

      <FormSection
        className="meridian-date-section"
        description={copy.dateBirthQuestion}
        title={copy.dateBirthTitle}
      >
        <div
          className="meridian-date-grid meridian-gap"
          data-gap="inferred continuation"
          data-gap-id="meridian-cropped-date-continuation"
        >
          <Input
            className="meridian-date-input"
            dir={rtl ? "rtl" : "ltr"}
            hasHelperText={false}
            hasInformationIcon={false}
            label={copy.month}
            placeholder="MM"
            readOnly
            size="md"
          />
          <Input
            className="meridian-date-input"
            dir={rtl ? "rtl" : "ltr"}
            hasHelperText={false}
            hasInformationIcon={false}
            label={copy.day}
            placeholder="DD"
            readOnly
            size="md"
          />
          <Input
            className="meridian-date-input"
            dir={rtl ? "rtl" : "ltr"}
            hasHelperText={false}
            hasInformationIcon={false}
            label={copy.year}
            placeholder="YYYY"
            readOnly
            size="md"
          />
        </div>
      </FormSection>
    </div>
  )
}

function FormSection({
  children,
  className,
  description,
  title,
}: {
  children: React.ReactNode
  className?: string
  description: string
  title: string
}) {
  return (
    <section className={cn("meridian-form-section", className)}>
      <div className="meridian-form-section-copy">
        <h3>{title}</h3>
        <p>{description}</p>
      </div>
      {children}
    </section>
  )
}

function CountryFlag() {
  return (
    <span
      aria-label="United States"
      className="meridian-country-flag meridian-gap"
      data-gap="icon asset"
      data-gap-id="meridian-phone-country-asset"
      data-gap-severity="approximation"
      role="img"
    >
      <span />
    </span>
  )
}

function getOwnerStatusMeta(copy: MeridianCopy, status: OwnerStatus) {
  if (status === "verified") {
    return {
      color: "green" as const,
      label: copy.verified,
    }
  }

  if (status === "action") {
    return {
      color: "amber" as const,
      label: copy.actionNeeded,
    }
  }

  return {
    color: "blue" as const,
    label: copy.inProgress,
  }
}
