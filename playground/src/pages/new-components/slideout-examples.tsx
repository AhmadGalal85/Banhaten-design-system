import { useId, type ReactNode } from "react"
import {
  Building2Icon,
  ChevronDownIcon,
  PaperclipIcon,
  UploadCloudIcon,
} from "lucide-react"

import { castPortrait, portraits } from "../../lib/portraits"
import { Avatar, AvatarFallback, AvatarImage, AvatarStatus } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Divider } from "@/components/ui/divider"
import { Label } from "@/components/ui/label"
import { RadioField } from "@/components/ui/radio-group"
import { Tabs } from "@/components/ui/tabs"

type SlideoutSlotExampleProps = {
  dir?: "ltr" | "rtl"
}

const slotClassName =
  "ds-slideout-slot grid gap-[var(--bh-space-5xl-24)] p-[var(--bh-space-4xl-20)]"

const cardClassName = [
  "grid gap-[var(--bh-space-xl-12)] rounded-[var(--bh-radius-2xl-12)]",
  "border border-[var(--bh-border-subtle)] bg-[var(--bh-bg-raised)]",
  "p-[var(--bh-space-4xl-20)] shadow-[var(--elevation-component-default)]",
].join(" ")

const cardTitleClassName = [
  "text-start text-[length:var(--bh-text-heading-xs-medium-font-size)]",
  "font-[var(--bh-text-heading-xs-medium-font-weight)]",
  "leading-[var(--bh-text-heading-xs-medium-line-height)]",
  "text-[var(--bh-content-default)]",
].join(" ")

const mutedTextClassName = [
  "text-[length:var(--bh-text-body-2xs-regular-font-size)]",
  "leading-[var(--bh-text-body-2xs-regular-line-height)]",
  "text-[var(--bh-content-subtle)]",
].join(" ")

const bodyTextClassName = [
  "text-[length:var(--bh-text-body-md-regular-font-size)]",
  "leading-[var(--bh-text-body-md-regular-line-height)]",
  "text-[var(--bh-content-default)]",
].join(" ")

// Each assignee shows their own cast portrait.
const assigneePortraits = [
  castPortrait("Ahmed Galal"),
  castPortrait("Malek Adel"),
  castPortrait("Wesam Tarek"),
  castPortrait("Seif Mahmoud"),
]

function initialsOf(name: string) {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
}

function PersonAvatar({
  name,
  online = false,
  size = "sm",
  src,
}: {
  name: string
  online?: boolean
  size?: "sm" | "md" | "lg"
  src: string
}) {
  return (
    <Avatar aria-label={name} role="img" size={size}>
      <AvatarImage alt="" src={src} />
      <AvatarFallback>{initialsOf(name)}</AvatarFallback>
      {online ? <AvatarStatus size="small" status="available" /> : null}
    </Avatar>
  )
}

export function SlideoutFiltersExample({ dir = "ltr" }: SlideoutSlotExampleProps) {
  const instanceId = useId()
  const rtl = dir === "rtl"
  const text = rtl
    ? {
        assigned: "مخصصة لـ",
        client: "العميل",
        clients: ["النيل للشحن", "عيادات أتريب", "قليوبية فريش"],
        date: "التاريخ",
        dates: ["اليوم", "هذا الأسبوع", "هذا الشهر", "أي وقت"],
        names: ["أحمد جلال", "مالك عادل", "وسام طارق", "سيف محمود"],
        status: "الحالة",
        statuses: ["لم تبدأ", "قيد التنفيذ", "مكتملة"],
      }
    : {
        assigned: "Assigned to",
        client: "Client",
        clients: ["Nile Shipping", "Atrib Clinics", "Qalyubia Fresh"],
        date: "Date",
        dates: ["Today", "This week", "This month", "Any time"],
        names: ["Ahmed Galal", "Malek Adel", "Wesam Tarek", "Seif Mahmoud"],
        status: "Status",
        statuses: ["Not started", "In progress", "Done"],
      }

  return (
    <div className={slotClassName}>
      <FilterSection title={text.status}>
        <CheckboxRow id={`${instanceId}-status-1`} label={text.statuses[0]} />
        <CheckboxRow defaultChecked id={`${instanceId}-status-2`} label={text.statuses[1]} />
        <CheckboxRow id={`${instanceId}-status-3`} label={text.statuses[2]} />
      </FilterSection>
      <Divider />
      <FilterSection title={text.date}>
        <RadioField label={text.dates[0]} name={`${instanceId}-date`} />
        <RadioField label={text.dates[1]} name={`${instanceId}-date`} />
        <RadioField defaultChecked label={text.dates[2]} name={`${instanceId}-date`} />
        <RadioField label={text.dates[3]} name={`${instanceId}-date`} />
      </FilterSection>
      <Divider />
      <FilterSection title={text.client}>
        <CheckboxRow id={`${instanceId}-priority-1`} label={text.clients[0]} />
        <CheckboxRow defaultChecked id={`${instanceId}-priority-2`} label={text.clients[1]} />
        <CheckboxRow id={`${instanceId}-priority-3`} label={text.clients[2]} />
      </FilterSection>
      <Divider />
      <FilterSection title={text.assigned}>
        {text.names.map((name, index) => (
          <CheckboxRow
            defaultChecked={index === 0 || index === 2}
            id={`${instanceId}-assignee-${index}`}
            key={name}
            label={
              <span className="flex items-center gap-[var(--bh-space-md-8)]">
                <PersonAvatar name={name} size="sm" src={assigneePortraits[index]} />
                <span>{name}</span>
              </span>
            }
          />
        ))}
      </FilterSection>
    </div>
  )
}

export function SlideoutUserProfileExample({ dir = "ltr" }: SlideoutSlotExampleProps) {
  const rtl = dir === "rtl"
  const text = rtl
    ? {
        badgeCounts: [undefined, undefined, "2", "4"],
        badgeTabs: ["النشاط", "التقويم", "مهامي", "المسندة"],
        comments: [
          "@مالك شاشة الشحنة تعرض الآن محطة بنها كنقطة استلام. هل يمكنك مراجعتها؟",
          "",
          "نقلت خريطة الاستلام فوق مسار التوصيل وأضفت التسميات العربية. كل شيء جاهز ليوم الخميس.",
          "مسار التتبع.pdf",
        ],
        name: "أحمد جلال",
        role: "مصمم المنتجات",
        secondFile: "نقاط الاستلام.pdf",
        tabsLabel: "علامات تبويب الملف الشخصي",
        time: "اليوم الساعة 5:20 مساءً",
        titleParts: ["أحمد", "أضاف تعليقًا جديدًا في", "#متتبع-النيل"],
      }
    : {
        badgeCounts: [undefined, undefined, "2", "4"],
        badgeTabs: ["Activity", "Calendar", "My Work", "Assigned"],
        comments: [
          "@Malek the parcel screen now shows Banha station as the pickup point. Can you check it?",
          "",
          "Moved the pickup map above the delivery timeline and added the Arabic labels. Ready for Thursday.",
          "Tracker flow.pdf",
        ],
        name: "Ahmed Galal",
        role: "Product designer",
        secondFile: "Pickup points.pdf",
        tabsLabel: "Profile tabs",
        time: "Today, 5:20 pm",
        titleParts: ["Ahmed", "added a new comment in", "#nile-tracker"],
      }

  return (
    <div className={slotClassName}>
      <div className="flex items-center gap-[var(--bh-space-xl-12)]">
        <PersonAvatar name={text.name} online size="lg" src={portraits[0]} />
        <div className="grid gap-[var(--bh-space-xxs-2)]">
          <p
            className={[
              "text-[length:var(--bh-text-heading-xs-semibold-font-size)]",
              "font-[var(--bh-text-heading-xs-semibold-font-weight)]",
              "leading-[var(--bh-text-heading-xs-semibold-line-height)]",
              "text-[var(--bh-content-default)]",
            ].join(" ")}
          >
            {text.name}
          </p>
          <p className={mutedTextClassName}>{text.role}</p>
        </div>
      </div>

      <Tabs
        ariaLabel={text.tabsLabel}
        dir={dir}
        items={text.badgeTabs.map((tab, index) => ({
          label: (
            <span className="flex items-center gap-[var(--bh-space-xs-4)]">
              <span>{tab}</span>
              {text.badgeCounts[index] ? (
                <Badge badgeStyle="light" color="neutral" size="sm">
                  {text.badgeCounts[index]}
                </Badge>
              ) : null}
            </span>
          ),
          value: `profile-tab-${index}`,
        }))}
      />

      <div className="grid gap-[var(--bh-space-4xl-20)]">
        {text.comments.map((comment, index) => (
          <FeedItem
            comment={comment}
            index={index}
            key={`${comment}-${index}`}
            rtl={rtl}
            secondFile={text.secondFile}
            time={text.time}
            titleParts={text.titleParts}
          />
        ))}
      </div>
    </div>
  )
}

export function SlideoutPaymentDetailExample({ dir = "ltr" }: SlideoutSlotExampleProps) {
  const rtl = dir === "rtl"
  const text = rtl
    ? {
        amount: "9,453.50 ج.م",
        copy: "نسخ",
        date: "12 نوفمبر، 2026، 10:23 صباحًا",
        details: "التفاصيل",
        id: "معرف المعاملة",
        name: "نجيب فوزي",
        rows: [
          ["المبلغ", "9,553.50 ج.م"],
          ["الرسوم", "100 ج.م"],
          ["الإجمالي", "9,453.50 ج.م"],
        ],
        showStory: "عرض السجل",
      }
    : {
        amount: "EGP 9,453.50",
        copy: "Copy",
        date: "12 Nov, 2026, 10:23 AM",
        details: "Details",
        id: "Transaction ID",
        name: "Naguib Fawzy",
        rows: [
          ["Amount", "EGP 9,553.50"],
          ["Fee", "EGP 100"],
          ["Total", "EGP 9,453.50"],
        ],
        showStory: "Show history",
      }

  return (
    <div className={slotClassName}>
      <section className="flex flex-wrap items-start justify-between gap-[var(--bh-space-xl-12)]">
        <div className="flex items-center gap-[var(--bh-space-xl-12)]">
          <PersonAvatar name={text.name} size="md" src={castPortrait("Naguib Fawzy")} />
          <div className="grid gap-[var(--bh-space-xxs-2)]">
            <p className={bodyTextClassName}>{text.name}</p>
            <p className={mutedTextClassName}>naguib@banhaten.com</p>
          </div>
        </div>
        <div className="grid gap-[var(--bh-space-xxs-2)] text-end">
          <p
            className={[
              "text-[length:var(--bh-text-heading-md-semibold-font-size)]",
              "leading-[var(--bh-text-heading-md-semibold-line-height)]",
              "text-[var(--bh-content-default)]",
            ].join(" ")}
          >
            {text.amount}
          </p>
          <p className={mutedTextClassName}>{text.date}</p>
        </div>
      </section>

      <section className={cardClassName}>
        <h3 className={cardTitleClassName}>{text.details}</h3>
        <div className="grid gap-[var(--bh-space-md-8)]">
          {text.rows.map(([label, value]) => (
            <div className="flex items-center justify-between gap-[var(--bh-space-xl-12)]" key={label}>
              <span className={mutedTextClassName}>{label}</span>
              <strong className={bodyTextClassName}>{value}</strong>
            </div>
          ))}
        </div>
      </section>

      <section className={cardClassName}>
        <h3 className={cardTitleClassName}>{text.id}</h3>
        <div className="flex flex-wrap items-center justify-between gap-[var(--bh-space-md-8)]">
          <span className={bodyTextClassName}>45FWGERT54GSGY54WRE</span>
          <Button size="sm" type="button" variant="outline">
            {text.copy}
          </Button>
        </div>
      </section>

      <Button className="justify-self-start" type="button" variant="ghost">
        {text.showStory}
      </Button>
    </div>
  )
}

export function SlideoutPaymentFormExample({ dir = "ltr" }: SlideoutSlotExampleProps) {
  const rtl = dir === "rtl"
  const text = rtl
    ? {
        amount: "8,425.32 ج.م",
        category: "الفئة",
        date: "15 نوفمبر 2026 الساعة 09:42 صباحًا",
        export: "تصدير",
        fields: [
          ["رقم الحساب المصرفي الدولي", "**** **** 4356 29"],
          ["BIC", "BNHAEGCX"],
          ["المرجع", "INV-1042"],
          ["المرسل", "النيل للشحن"],
          ["الوسم", "أعمال العملاء"],
          ["التاريخ", "15/11/2026"],
          ["الحالة", "تم البدء"],
          ["المبلغ", "8,425.32 ج.م"],
        ],
        receipts: "الإيصالات",
        select: "دفعات العملاء",
        uploadHelp: "نقبل ملفات PDF وJPG وPNG بحجم يصل إلى 10 ميجابايت",
        uploadTitle: "انقر لتحديد الملفات أو إسقاطها",
      }
    : {
        amount: "EGP 8,425.32",
        category: "Category",
        date: "15 Nov, 2026, 09:42 AM",
        export: "Export",
        fields: [
          ["IBAN", "**** **** 4356 29"],
          ["BIC", "BNHAEGCX"],
          ["Reference", "INV-1042"],
          ["Emitter", "Nile Shipping"],
          ["Tag", "Client work"],
          ["Date", "15/11/2026"],
          ["Status", "Initiated"],
          ["Amount", "EGP 8,425.32"],
        ],
        receipts: "Receipts",
        select: "Client payments",
        uploadHelp: "We accept PDF, JPG and PNG files up to 10MB",
        uploadTitle: "Click to select or drop files",
      }

  return (
    <div className={slotClassName}>
      <section className="flex flex-wrap items-center gap-[var(--bh-space-xl-12)]">
        <Avatar aria-hidden="true" shape="rounded" size="md">
          <AvatarFallback>
            <Building2Icon aria-hidden="true" />
          </AvatarFallback>
        </Avatar>
        <div className="grid flex-1 gap-[var(--bh-space-xxs-2)]">
          <p
            className={[
              "text-[length:var(--bh-text-heading-md-semibold-font-size)]",
              "leading-[var(--bh-text-heading-md-semibold-line-height)]",
              "text-[var(--bh-content-default)]",
            ].join(" ")}
          >
            {text.amount}
          </p>
          <p className={mutedTextClassName}>{text.date}</p>
        </div>
        <Button size="sm" type="button" variant="outline">
          {text.export}
        </Button>
      </section>

      <section className={`${cardClassName} sm:grid-cols-2`}>
        {text.fields.map(([label, value], index) => (
          <div className="grid gap-[var(--bh-space-xxs-2)]" key={`${label}-${index}`}>
            <span className={mutedTextClassName}>{label}</span>
            <strong className={bodyTextClassName}>{value}</strong>
          </div>
        ))}
      </section>

      <section className={cardClassName}>
        <h3 className={cardTitleClassName}>{text.category}</h3>
        <Button className="w-full justify-between" type="button" variant="outline">
          <span>{text.select}</span>
          <ChevronDownIcon aria-hidden="true" data-icon="inline-end" />
        </Button>
      </section>

      <section className={cardClassName}>
        <h3 className={cardTitleClassName}>{text.receipts}</h3>
        <div
          className={[
            "grid justify-items-center gap-[var(--bh-space-md-8)] rounded-[var(--bh-radius-lg-8)]",
            "border border-dashed border-[var(--bh-border-default)] bg-[var(--bh-bg-muted)]",
            "p-[var(--bh-space-6xl-32)] text-center",
          ].join(" ")}
        >
          <UploadCloudIcon aria-hidden="true" className="text-[var(--bh-content-subtle)]" />
          <strong className={bodyTextClassName}>{text.uploadTitle}</strong>
          <span className={mutedTextClassName}>{text.uploadHelp}</span>
        </div>
      </section>
    </div>
  )
}

function FilterSection({ children, title }: { children: ReactNode; title: string }) {
  return (
    <section className="grid gap-[var(--bh-space-xl-12)]">
      <h3 className={cardTitleClassName}>{title}</h3>
      <div className="grid gap-[var(--bh-space-md-8)]">{children}</div>
    </section>
  )
}

function CheckboxRow({
  defaultChecked = false,
  id,
  label,
}: {
  defaultChecked?: boolean
  id: string
  label: ReactNode
}) {
  return (
    <div className="flex items-center gap-[var(--bh-space-md-8)]">
      <Checkbox defaultChecked={defaultChecked} id={id} />
      <Label className="min-w-0 flex-1" htmlFor={id}>
        {label}
      </Label>
    </div>
  )
}

function FeedItem({
  comment,
  index,
  rtl,
  secondFile,
  time,
  titleParts,
}: {
  comment: string
  index: number
  rtl: boolean
  secondFile: string
  time: string
  titleParts: string[]
}) {
  return (
    <article className="grid gap-[var(--bh-space-md-8)]">
      <div className="flex items-start justify-between gap-[var(--bh-space-md-8)]">
        <div className="grid min-w-0 gap-[var(--bh-space-xxs-2)]">
          <p className={bodyTextClassName}>
            <strong>{titleParts[0]}</strong> <span>{titleParts[1]}</span>{" "}
            <a className="text-[var(--bh-content-link)]" href="#top">
              {titleParts[2]}
            </a>
          </p>
          <time className={mutedTextClassName}>{time}</time>
        </div>
        <span
          aria-hidden="true"
          className="mt-[var(--bh-space-xs-4)] size-[var(--bh-space-md-8)] shrink-0 rounded-[var(--bh-radius-full)] bg-[var(--bh-bg-brand-default)]"
        />
      </div>

      {index === 1 ? (
        <div className="grid grid-cols-2 gap-[var(--bh-space-md-8)]">
          <span className="h-[var(--bh-space-11xl-96)] rounded-[var(--bh-radius-lg-8)] bg-[var(--bh-bg-muted)]" />
          <span className="h-[var(--bh-space-11xl-96)] rounded-[var(--bh-radius-lg-8)] bg-[var(--bh-bg-neutral-subtle)]" />
        </div>
      ) : index === 3 ? (
        <div className="grid gap-[var(--bh-space-md-8)]">
          <FileRow label={comment} rtl={rtl} />
          <FileRow label={secondFile} rtl={rtl} />
        </div>
      ) : (
        <p className={mutedTextClassName}>{comment}</p>
      )}
    </article>
  )
}

function FileRow({ label, rtl }: { label: string; rtl: boolean }) {
  return (
    <div
      className={[
        "flex items-center gap-[var(--bh-space-md-8)] rounded-[var(--bh-radius-lg-8)]",
        "border border-[var(--bh-border-subtle)] bg-[var(--bh-bg-raised)]",
        "p-[var(--bh-space-xl-12)]",
      ].join(" ")}
    >
      <PaperclipIcon aria-hidden="true" className="shrink-0 text-[var(--bh-content-subtle)]" />
      <span className={`min-w-0 flex-1 truncate ${bodyTextClassName}`}>{label}</span>
      <Button size="sm" type="button" variant="ghost">
        {rtl ? "تنزيل" : "Download"}
      </Button>
    </div>
  )
}
