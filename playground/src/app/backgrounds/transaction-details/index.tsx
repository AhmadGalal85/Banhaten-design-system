import {
  CalendarDaysIcon,
  CheckIcon,
  ChevronUpIcon,
  CreditCardIcon,
  DownloadIcon,
  FileTextIcon,
  HashIcon,
  MailIcon,
  MoreVerticalIcon,
  Share2Icon,
  TagIcon,
  UserIcon,
  XIcon,
} from "lucide-react"

import {
  Avatar,
  AvatarFallback,
  Badge,
  React,
  cn,
} from "../shared"
import "./styles.css"

type TransactionDetailsBackgroundProps = {
  rtl?: boolean
}

type DetailRow = {
  icon: React.ElementType
  label: string
  value: React.ReactNode
}

const ltrRows: DetailRow[] = [
  { icon: HashIcon, label: "Invoice no.", value: "INV-1430" },
  { icon: TagIcon, label: "Transaction type", value: "Payout" },
  {
    icon: CheckIcon,
    label: "Status",
    value: <StatusPill approvedLabel="Approved" />,
  },
  {
    icon: UserIcon,
    label: "Sender",
    value: <PersonChip initials="LH" name="Lily Hayes" />,
  },
  {
    icon: MailIcon,
    label: "Sender email",
    value: <InlineChip>lilyhaydes124@gmail.com</InlineChip>,
  },
  {
    icon: CreditCardIcon,
    label: "Account",
    value: <PaymentChip digits="1638" />,
  },
  {
    icon: CalendarDaysIcon,
    label: "Date",
    value: (
      <span className="transaction-date-value">
        15 Dec 2025, 3:32 PM <InlineChip>EST</InlineChip>
      </span>
    ),
  },
]

const rtlRows: DetailRow[] = [
  { icon: HashIcon, label: "رقم الفاتورة", value: "INV-1430" },
  { icon: TagIcon, label: "نوع المعاملة", value: "دفعة" },
  {
    icon: CheckIcon,
    label: "الحالة",
    value: <StatusPill approvedLabel="معتمد" />,
  },
  {
    icon: UserIcon,
    label: "المرسل",
    value: <PersonChip initials="LH" name="ليلي هايز" />,
  },
  {
    icon: MailIcon,
    label: "بريد المرسل",
    value: <InlineChip dir="ltr">lilyhaydes124@gmail.com</InlineChip>,
  },
  {
    icon: CreditCardIcon,
    label: "الحساب",
    value: <PaymentChip digits="1638" />,
  },
  {
    icon: CalendarDaysIcon,
    label: "التاريخ",
    value: (
      <span className="transaction-date-value">
        <span>15 ديسمبر 2025، 3:32 م</span> <InlineChip>EST</InlineChip>
      </span>
    ),
  },
]

const ltrBillingRows = [
  ["Street address", "842 Pinecrest Drive"],
  ["City", "Redwood City"],
  ["State", "California"],
  ["Zip code", "94063"],
  ["Email", "lilyhaydes124@gmail.com"],
  ["Mobile number", "415-982-7614"],
] as const

const rtlBillingRows = [
  ["عنوان الشارع", "842 طريق باينكريست"],
  ["المدينة", "ردوود سيتي"],
  ["الولاية", "كاليفورنيا"],
  ["الرمز البريدي", "94063"],
  ["البريد الإلكتروني", "lilyhaydes124@gmail.com"],
  ["رقم الجوال", "415-982-7614"],
] as const

export function TransactionDetailsBackground({
  rtl = false,
}: TransactionDetailsBackgroundProps) {
  const rows = rtl ? rtlRows : ltrRows
  const billingRows = rtl ? rtlBillingRows : ltrBillingRows

  return (
    <div
      aria-label={
        rtl ? "خلفية تفاصيل المعاملة" : "Transaction Details Background"
      }
      className="transaction-canvas"
      data-rtl={rtl ? "true" : "false"}
      dir={rtl ? "rtl" : "ltr"}
      role="group"
    >
      <GridLines />

      <main
        className="transaction-sheet transaction-gap transaction-gap--missing"
        data-gap="component"
        data-gap-id="transaction-detail-sheet"
      >
        <header className="transaction-sheet__header">
          <h3>{rtl ? "تفاصيل المعاملة" : "Transaction details"}</h3>
          <div className="transaction-sheet__actions" aria-label="Actions">
            <IconButton label={rtl ? "تنزيل" : "Download"}>
              <DownloadIcon />
            </IconButton>
            <IconButton label={rtl ? "مشاركة" : "Share"}>
              <Share2Icon />
            </IconButton>
            <IconButton label={rtl ? "المزيد" : "More"}>
              <MoreVerticalIcon />
            </IconButton>
            <span className="transaction-action-divider" aria-hidden="true" />
            <IconButton label={rtl ? "إغلاق" : "Close"}>
              <XIcon />
            </IconButton>
          </div>
        </header>

        <section className="transaction-sheet__body">
          <div className="transaction-amount">
            <span>{rtl ? "المبلغ" : "Amount"}</span>
            <strong dir="ltr">
              $23,000<span>.00</span>
            </strong>
          </div>

          <div
            className="transaction-field-list transaction-gap transaction-gap--composed"
            data-gap="component"
            data-gap-id="transaction-metadata-list"
          >
            {rows.map((row) => (
              <DetailRowView key={row.label} row={row} />
            ))}
          </div>

          <section
            className="transaction-billing transaction-gap transaction-gap--composed"
            data-gap="component"
            data-gap-id="transaction-disclosure-panel"
          >
            <header>
              <h4>{rtl ? "معلومات الفواتير" : "Billing information"}</h4>
              <ChevronUpIcon aria-hidden="true" />
            </header>
            <dl>
              {billingRows.map(([label, value]) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd dir={value.includes("@") ? "ltr" : "auto"}>{value}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section className="transaction-attachments">
            <h4>{rtl ? "المرفقات" : "Attachments"}</h4>
            <div
              className="transaction-attachment-row transaction-gap transaction-gap--composed"
              data-gap="component"
              data-gap-id="transaction-attachment-row"
            >
              <span className="transaction-pdf-icon" aria-hidden="true">
                <FileTextIcon />
                <small>PDF</small>
              </span>
              <strong dir="ltr">INV-1430.pdf</strong>
              <span className="transaction-attachment-size">347 KB</span>
              <span className="transaction-action-divider" aria-hidden="true" />
              <IconButton label={rtl ? "خيارات المرفق" : "Attachment options"}>
                <MoreVerticalIcon />
              </IconButton>
            </div>
          </section>
        </section>
      </main>

      <footer className="transaction-reference-footer" aria-hidden="true">
        <span className="transaction-author">
          <Avatar className="transaction-author__avatar" size="sm">
            <AvatarFallback className="transaction-author__fallback" size="sm">
              DM
            </AvatarFallback>
          </Avatar>
          <span dir="ltr">@disarto_max</span>
        </span>
        <span>{rtl ? "تفاصيل المعاملة" : "Transaction details"}</span>
      </footer>
    </div>
  )
}

function GridLines() {
  return (
    <div className="transaction-grid-lines" aria-hidden="true">
      <span className="transaction-grid-line transaction-grid-line--vertical transaction-grid-line--one" />
      <span className="transaction-grid-line transaction-grid-line--vertical transaction-grid-line--two" />
      <span className="transaction-grid-line transaction-grid-line--vertical transaction-grid-line--three" />
      <span className="transaction-grid-line transaction-grid-line--horizontal transaction-grid-line--top" />
      <span className="transaction-grid-line transaction-grid-line--horizontal transaction-grid-line--bottom" />
    </div>
  )
}

function IconButton({
  children,
  label,
}: {
  children: React.ReactNode
  label: string
}) {
  return (
    <button className="transaction-icon-button" type="button" aria-label={label}>
      {children}
    </button>
  )
}

function DetailRowView({ row }: { row: DetailRow }) {
  const Icon = row.icon

  return (
    <div className="transaction-field-row">
      <span className="transaction-field-row__icon" aria-hidden="true">
        <Icon />
      </span>
      <span className="transaction-field-row__label">{row.label}</span>
      <span className="transaction-field-row__value">{row.value}</span>
    </div>
  )
}

function StatusPill({ approvedLabel }: { approvedLabel: string }) {
  return (
    <Badge
      badgeStyle="light"
      className="transaction-status-pill"
      color="green"
      type="leading-icon"
    >
      <CheckIcon aria-hidden="true" />
      {approvedLabel}
    </Badge>
  )
}

function PersonChip({
  initials,
  name,
}: {
  initials: string
  name: string
}) {
  return (
    <span
      className="transaction-inline-chip transaction-person-chip transaction-gap transaction-gap--composed"
      data-gap="component"
      data-gap-id="transaction-person-chip"
    >
      <Avatar className="transaction-person-avatar" size="sm">
        <AvatarFallback className="transaction-person-avatar__fallback" size="sm">
          {initials}
        </AvatarFallback>
      </Avatar>
      <span>{name}</span>
    </span>
  )
}

function InlineChip({
  children,
  className,
  dir = "auto",
}: {
  children: React.ReactNode
  className?: string
  dir?: "auto" | "ltr" | "rtl"
}) {
  return (
    <span className={cn("transaction-inline-chip", className)} dir={dir}>
      {children}
    </span>
  )
}

function PaymentChip({ digits }: { digits: string }) {
  return (
    <span
      className="transaction-inline-chip transaction-payment-chip transaction-gap transaction-gap--composed"
      data-gap="component"
      data-gap-id="transaction-payment-chip"
      dir="ltr"
    >
      <span className="transaction-card-mark" aria-hidden="true">
        <span />
        <span />
      </span>
      <span className="transaction-card-dots" aria-hidden="true">
        <i />
        <i />
        <i />
        <i />
      </span>
      <span>{digits}</span>
    </span>
  )
}
