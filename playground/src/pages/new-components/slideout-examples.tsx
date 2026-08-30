import { useId, type ReactNode } from "react"
import {
  Building2Icon,
  ChevronDownIcon,
  PaperclipIcon,
  UploadCloudIcon,
} from "lucide-react"

import { Avatar, AvatarFallback, AvatarStatus } from "@/components/ui/avatar"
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
}: {
  name: string
  online?: boolean
  size?: "sm" | "md" | "lg"
}) {
  return (
    <Avatar aria-label={name} role="img" size={size}>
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
        date: "التاريخ",
        label: "التسمية",
        names: ["أحمد جلال", "عمر مهدي", "هاني هشام", "عمر ماهر"],
        priority: "الأولوية",
        status: "الحالة",
      }
    : {
        assigned: "Assigned to",
        date: "Date",
        label: "Label",
        names: ["Ahmed Galal", "Amr Mahdy", "Hany Hisham", "Omar Maher"],
        priority: "Priority",
        status: "Status",
      }

  return (
    <div className={slotClassName}>
      <FilterSection title={text.status}>
        <CheckboxRow id={`${instanceId}-status-1`} label={text.label} />
        <CheckboxRow defaultChecked id={`${instanceId}-status-2`} label={text.label} />
        <CheckboxRow id={`${instanceId}-status-3`} label={text.label} />
      </FilterSection>
      <Divider />
      <FilterSection title={text.date}>
        <RadioField label={text.label} name={`${instanceId}-date`} />
        <RadioField label={text.label} name={`${instanceId}-date`} />
        <RadioField defaultChecked label={text.label} name={`${instanceId}-date`} />
        <RadioField label={text.label} name={`${instanceId}-date`} />
      </FilterSection>
      <Divider />
      <FilterSection title={text.priority}>
        <CheckboxRow id={`${instanceId}-priority-1`} label={text.label} />
        <CheckboxRow defaultChecked id={`${instanceId}-priority-2`} label={text.label} />
        <CheckboxRow id={`${instanceId}-priority-3`} label={text.label} />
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
                <PersonAvatar name={name} size="sm" />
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
        badgeTabs: ["عنصر القائمة", "عنصر القائمة", "عنصر القائمة", "عنصر القائمة"],
        comments: [
          "Lorem ipsum dolor sit amet consectetur @username. Cras in morbi volutpat porttitor se...",
          "",
          "Lorem ipsum dolor sit amet consectetur. Cras in morbi volutpat porttitor semper. Mattis bibendum...",
          "اسم الملف.pdf",
        ],
        name: "أحمد جلال",
        role: "مصمم المنتجات",
        secondFile: "اسم الملف الثاني.pdf",
        tabsLabel: "علامات تبويب الملف الشخصي",
        time: "اليوم الساعة 5:20 مساءً",
        titleParts: ["أحمد", "تمت إضافة تعليق جديد في", "#اسم المشروع"],
      }
    : {
        badgeCounts: [undefined, undefined, "2", "4"],
        badgeTabs: ["Activity", "Calendar", "My Work", "Asigned"],
        comments: [
          "Lorem ipsum dolor sit amet consectetur @username. Cras in morbi volutpat porttitor se...",
          "",
          "Lorem ipsum dolor sit amet consectetur. Cras in morbi volutpat porttitor semper. Mattis bibendum...",
          "file-name.pdf",
        ],
        name: "Ahmed Galal",
        role: "Product designer",
        secondFile: "Second file-name.pdf",
        tabsLabel: "Profile tabs",
        time: "Today, 5:20 pm",
        titleParts: ["Ahmed", "added a new comment in", "#project name"],
      }

  return (
    <div className={slotClassName}>
      <div className="flex items-center gap-[var(--bh-space-xl-12)]">
        <PersonAvatar name={text.name} online size="lg" />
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
        amount: "9,453,50 دولار",
        copy: "نسخة",
        date: "24 مايو، 2050، 10:23 صباحًا",
        details: "التفاصيل",
        id: "معرف المعاملة",
        name: "جاكوب جونز",
        rows: [
          ["المبلغ", "9,553,50 دولار"],
          ["الرسوم", "$100 دولار"],
          ["الإجمالي", "9,453,50 دولار"],
        ],
        showStory: "عرض القصة",
      }
    : {
        amount: "$9,453,50",
        copy: "Copy",
        date: "24 May, 2050, 10:23 AM",
        details: "Details",
        id: "Transaction ID",
        name: "Jacob Jones",
        rows: [
          ["Amount", "$9,553,50"],
          ["Fee", "$100"],
          ["Total", "$9,453,50"],
        ],
        showStory: "Show story",
      }

  return (
    <div className={slotClassName}>
      <section className="flex flex-wrap items-start justify-between gap-[var(--bh-space-xl-12)]">
        <div className="flex items-center gap-[var(--bh-space-xl-12)]">
          <PersonAvatar name={text.name} size="md" />
          <div className="grid gap-[var(--bh-space-xxs-2)]">
            <p className={bodyTextClassName}>{text.name}</p>
            <p className={mutedTextClassName}>useraccount@gmail.com</p>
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
        amount: "8,425.32 دولار",
        category: "الفئة",
        date: "31 مايو 2023 الساعة 09:42 صباحًا",
        export: "تصدير",
        fields: [
          ["BIC", "سيتيكسكس2X"],
          ["رقم الحساب المصرفي الدولي", "**** **** 4356 29"],
          ["باعث", "الشريط"],
          ["المرجع", "الشريط"],
          ["التاريخ", "31/05/2050"],
          ["العلامة", "الشريط"],
          ["التاريخ", "8,425.32 دولار"],
          ["الحالة", "البدء"],
        ],
        receipts: "الإيصالات",
        select: "السحب الآلي",
        uploadHelp: "نقبل ملفات PDF وJPG وPNG بحجم يصل إلى 10 ميجابايت",
        uploadTitle: "انقر لتحديد الملفات أو إسقاطها",
      }
    : {
        amount: "$8,425.32",
        category: "Category",
        date: "31 May, 2023, 09:42 AM",
        export: "Export",
        fields: [
          ["IBAN", "**** **** 4356 29"],
          ["BIC", "CITIXX2X"],
          ["Reference", "STRIPE"],
          ["Emitter", "Stripe"],
          ["Tag", "Stripe"],
          ["Date", "05/31/2050"],
          ["Status", "Initiated"],
          ["Date", "$8,425.32"],
        ],
        receipts: "Receipts",
        select: "Automated Cashout",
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
