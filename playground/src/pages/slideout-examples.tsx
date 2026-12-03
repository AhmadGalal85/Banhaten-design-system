import type { ReactNode } from "react"
import { Apartment as ApartmentIcon } from "@nine-thirty-five/material-symbols-react/rounded/500"

import { castPortrait, portraits } from "../lib/portraits"
import {
  AttributeCard,
  AttributeItem,
  AttributeList,
} from "@/components/ui/attribute"
import { Avatar, AvatarFallback, AvatarImage, AvatarStatus } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { CheckboxField } from "@/components/ui/checkbox"
import { Divider } from "@/components/ui/divider"
import { ActivityFeed, type ActivityFeedItemProps } from "@/components/ui/expanded/ActivityFeed"
import { FileUpload, FileUploadPresentation } from "@/components/ui/expanded/FileUpload"
import { NativeSelect } from "@/components/ui/native-select"
import { RadioField } from "@/components/ui/radio-group"
import { Tabs } from "@/components/ui/tabs"

type SlideoutSlotExampleProps = {
  dir?: "ltr" | "rtl"
}

// Every slot is built from library components; these classes only lay them out and set type.
// SlideoutBody owns the 20px padding, as in Figma, so the slot adds none.
const slotClassName = "grid w-full min-w-0 gap-[var(--bh-space-5xl-24)]"

// Figma's slot sections are 20px-padded bordered cards with no drop shadow (the lowest elevation).
const sectionCardClassName = "grid gap-[var(--bh-space-4xl-20)] p-[var(--bh-space-4xl-20)]"

const sectionTitleClassName = [
  "text-start text-[length:var(--bh-text-heading-xs-medium-font-size)]",
  "font-[var(--bh-text-heading-xs-medium-font-weight)]",
  "leading-[var(--bh-text-heading-xs-medium-line-height)]",
  "text-[var(--bh-content-default)]",
].join(" ")

const nameTextClassName = [
  "text-[length:var(--bh-text-heading-xs-medium-font-size)]",
  "font-[var(--bh-text-heading-xs-medium-font-weight)]",
  "leading-[var(--bh-text-heading-xs-medium-line-height)]",
  "text-[var(--bh-content-default)]",
].join(" ")

const subtleTextClassName = [
  "text-[length:var(--bh-text-body-md-regular-font-size)]",
  "leading-[var(--bh-text-body-md-regular-line-height)]",
  "text-[var(--bh-content-subtle)]",
].join(" ")

const amountTextClassName = [
  "text-[length:var(--bh-text-heading-md-semibold-font-size)]",
  "font-[var(--bh-text-heading-md-semibold-font-weight)]",
  "leading-[var(--bh-text-heading-md-semibold-line-height)]",
  "text-[var(--bh-content-default)]",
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
  size?: "sm" | "md" | "lg" | "2xl" | "3xl"
  src: string
}) {
  return (
    <Avatar aria-label={name} role="img" size={size}>
      <AvatarImage alt="" src={src} />
      <AvatarFallback>{initialsOf(name)}</AvatarFallback>
      {online ? <AvatarStatus status="available" /> : null}
    </Avatar>
  )
}

/** Avatar beside a name and a subtle line, as in the Figma profile and payment headers. */
function PersonHeader({
  avatar,
  subtitle,
  title,
}: {
  avatar: ReactNode
  subtitle: string
  title: string
}) {
  return (
    <div className="flex min-w-0 items-center gap-[var(--bh-space-xl-12)]">
      {avatar}
      <div className="grid min-w-0 gap-[var(--bh-space-xxs-2)]">
        <p className={nameTextClassName}>{title}</p>
        <p className={subtleTextClassName}>{subtitle}</p>
      </div>
    </div>
  )
}

export function SlideoutFiltersExample({ dir = "ltr" }: SlideoutSlotExampleProps) {
  const rtl = dir === "rtl"
  const text = rtl
    ? {
        assigned: "مخصصة لـ",
        client: "العميل",
        clients: ["مكتبة المدينة", "صيدلية الناصية", "السوق الطازج"],
        date: "التاريخ",
        dates: ["اليوم", "هذا الأسبوع", "هذا الشهر", "أي وقت"],
        names: ["أحمد جلال", "مالك عادل", "وسام طارق", "سيف محمود"],
        status: "الحالة",
        statuses: ["لم تبدأ", "قيد التنفيذ", "مكتملة"],
      }
    : {
        assigned: "Assigned to",
        client: "Client",
        clients: ["City Bookshop", "Corner Pharmacy", "Fresh Market"],
        date: "Date",
        dates: ["Today", "This week", "This month", "Any time"],
        names: ["Ahmed Galal", "Malek Adel", "Wesam Tarek", "Seif Mahmoud"],
        status: "Status",
        statuses: ["Not started", "In progress", "Done"],
      }
  const radioName = `slideout-date-${dir}`

  return (
    <div className={slotClassName}>
      <FilterSection title={text.status}>
        <CheckboxField label={text.statuses[0]} />
        <CheckboxField defaultChecked label={text.statuses[1]} />
        <CheckboxField label={text.statuses[2]} />
      </FilterSection>
      <Divider className="w-full" />
      <FilterSection title={text.date}>
        <RadioField label={text.dates[0]} name={radioName} />
        <RadioField label={text.dates[1]} name={radioName} />
        <RadioField defaultChecked label={text.dates[2]} name={radioName} />
        <RadioField label={text.dates[3]} name={radioName} />
      </FilterSection>
      <Divider className="w-full" />
      <FilterSection title={text.client}>
        <CheckboxField label={text.clients[0]} />
        <CheckboxField defaultChecked label={text.clients[1]} />
        <CheckboxField label={text.clients[2]} />
      </FilterSection>
      <Divider className="w-full" />
      <FilterSection title={text.assigned}>
        {text.names.map((name, index) => (
          <CheckboxField
            defaultChecked={index === 0 || index === 2}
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
        // Three tabs: a fourth doesn't fit the medium panel without scrolling.
        badgeCounts: [undefined, "2", "4"],
        badgeTabs: ["النشاط", "مهامي", "المسندة"],
        comments: [
          "@مالك هل يمكنك مراجعة شاشة الاستلام الجديدة؟",
          "نقلت الخريطة للأعلى وأضفت التسميات العربية. جاهز ليوم الخميس.",
        ],
        feedLabel: "النشاط",
        files: ["مسار التتبع.pdf", "نقاط الاستلام.pdf"],
        filesLabel: "المرفقات",
        download: "تنزيل",
        link: "#تطبيق-التوصيل",
        name: "أحمد جلال",
        person: "أحمد",
        role: "مصمم المنتجات",
        supportText: "أضاف تعليقًا جديدًا في",
        tabsLabel: "علامات تبويب الملف الشخصي",
        time: "اليوم الساعة 5:20 مساءً",
      }
    : {
        badgeCounts: [undefined, "2", "4"],
        badgeTabs: ["Activity", "My Work", "Assigned"],
        comments: [
          "@Malek can you check the new pickup screen?",
          "Moved the map up and added Arabic labels. Ready for Thursday.",
        ],
        feedLabel: "Activity",
        files: ["Tracker flow.pdf", "Pickup points.pdf"],
        filesLabel: "Attachments",
        download: "Download",
        link: "#delivery-app",
        name: "Ahmed Galal",
        person: "Ahmed",
        role: "Product designer",
        supportText: "added a new comment in",
        tabsLabel: "Profile tabs",
        time: "Today, 5:20 pm",
      }

  // The same four entries as the Figma slot: comment, images, comment, files.
  const entry = {
    hasActionButtons: false,
    label: text.person,
    link: text.link,
    supportText: text.supportText,
    timestamp: text.time,
  } satisfies ActivityFeedItemProps
  const feedItems: ActivityFeedItemProps[] = [
    { ...entry, caption: text.comments[0], type: "caption" },
    {
      ...entry,
      slotContent: (
        <div className="grid grid-cols-2 gap-[var(--bh-space-xl-12)]">
          {feedImages.map((src) => (
            <img
              alt=""
              className="aspect-[7/5] w-full rounded-[var(--bh-radius-lg-8)] object-cover"
              key={src}
              loading="lazy"
              src={src}
            />
          ))}
        </div>
      ),
      type: "slot",
    },
    { ...entry, caption: text.comments[1], type: "caption" },
    {
      ...entry,
      showLine: false,
      showPaddingBottom: false,
      slotContent: (
        <FileUploadPresentation
          ariaLabel={text.filesLabel}
          dir={dir}
          downloadLabel={text.download}
          files={text.files.map((name) => ({ id: name, name }))}
        />
      ),
      type: "slot",
    },
  ]

  return (
    <div className={slotClassName}>
      <PersonHeader
        avatar={<PersonAvatar name={text.name} online size="3xl" src={portraits[0]} />}
        subtitle={text.role}
        title={text.name}
      />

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

      <ActivityFeed ariaLabel={text.feedLabel} avatarSrc={portraits[0]} dir={dir} items={feedItems} />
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
      <AttributeCard className={sectionCardClassName}>
        {/* The 48px avatar matches the 48px name and email block beside it. */}
        <PersonHeader
          avatar={<PersonAvatar name={text.name} size="2xl" src={castPortrait("Naguib Fawzy")} />}
          subtitle="naguib@banhaten.com"
          title={text.name}
        />
        <div className="grid gap-[var(--bh-space-xs-4)]">
          <p className={amountTextClassName}>{text.amount}</p>
          <p className={subtleTextClassName}>{text.date}</p>
        </div>
      </AttributeCard>

      <AttributeCard className={sectionCardClassName}>
        <h3 className={sectionTitleClassName}>{text.details}</h3>
        <AttributeList density="comfortable" layout="end">
          {text.rows.map(([label, value]) => (
            <AttributeItem key={label} label={label}>
              {value}
            </AttributeItem>
          ))}
        </AttributeList>
      </AttributeCard>

      <AttributeCard className={sectionCardClassName}>
        <h3 className={sectionTitleClassName}>{text.id}</h3>
        <div className="flex items-center justify-between gap-[var(--bh-space-3xl-16)]">
          <span className={`${bodyTextClassName} min-w-0 truncate`}>45FWGERT54GSGY54WRE</span>
          <Button size="md" type="button" variant="soft">
            {text.copy}
          </Button>
        </div>
      </AttributeCard>

      <Button className="w-full" size="md" type="button" variant="ghost">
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
        browse: "انقر للتصفح",
        category: "الفئة",
        categories: ["دفعات العملاء", "رواتب", "مشتريات المكتب"],
        date: "15 نوفمبر 2026 الساعة 09:42 صباحًا",
        export: "تصدير",
        fields: [
          ["رقم الحساب المصرفي الدولي", "**** **** 4356 29"],
          ["BIC", "BNHAEGCX"],
          ["المرجع", "INV-1042"],
          ["المرسل", "مكتبة المدينة"],
          ["الوسم", "أعمال العملاء"],
          ["التاريخ", "15/11/2026"],
          ["الحالة", "تم البدء"],
          ["المبلغ", "8,425.32 ج.م"],
        ],
        prompt: "أسقط الملفات هنا، أو",
        receipts: "الإيصالات",
        uploadHelp: "نقبل ملفات PDF وJPG وPNG بحجم يصل إلى 10 ميجابايت",
      }
    : {
        amount: "EGP 8,425.32",
        browse: "click to browse",
        category: "Category",
        categories: ["Client payments", "Payroll", "Office supplies"],
        date: "15 Nov, 2026, 09:42 AM",
        export: "Export",
        fields: [
          ["IBAN", "**** **** 4356 29"],
          ["BIC", "BNHAEGCX"],
          ["Reference", "INV-1042"],
          ["Emitter", "City Bookshop"],
          ["Tag", "Client work"],
          ["Date", "15/11/2026"],
          ["Status", "Initiated"],
          ["Amount", "EGP 8,425.32"],
        ],
        prompt: "Drop your files here, or",
        receipts: "Receipts",
        uploadHelp: "We accept PDF, JPG and PNG files up to 10MB",
      }

  return (
    <div className={slotClassName}>
      <section className="flex flex-wrap items-center gap-[var(--bh-space-3xl-16)]">
        <Avatar aria-hidden="true" shape="rounded" size="3xl">
          <AvatarFallback>
            <ApartmentIcon aria-hidden="true" className="size-[var(--bh-space-5xl-24)]" />
          </AvatarFallback>
        </Avatar>
        <div className="grid min-w-0 flex-1 gap-[var(--bh-space-xs-4)]">
          <p className={amountTextClassName}>{text.amount}</p>
          <p className={subtleTextClassName}>{text.date}</p>
        </div>
        <Button size="md" type="button" variant="soft">
          {text.export}
        </Button>
      </section>

      <AttributeCard className={sectionCardClassName}>
        <AttributeList density="comfortable" layout="two-column">
          {text.fields.map(([label, value], index) => (
            <AttributeItem key={`${label}-${index}`} label={label}>
              {value}
            </AttributeItem>
          ))}
        </AttributeList>
      </AttributeCard>

      <AttributeCard className={sectionCardClassName}>
        <NativeSelect
          defaultValue="0"
          dir={dir}
          label={text.category}
          options={text.categories.map((label, index) => ({ label, value: String(index) }))}
          rootClassName="w-full min-w-0"
        />
      </AttributeCard>

      <AttributeCard className={sectionCardClassName}>
        <h3 className={sectionTitleClassName}>{text.receipts}</h3>
        <FileUpload
          accept=".pdf,.jpg,.jpeg,.png"
          browseLabel={text.browse}
          dir={dir}
          helperText={text.uploadHelp}
          multiple
          prompt={text.prompt}
          size="sm"
        />
      </AttributeCard>
    </div>
  )
}

function FilterSection({ children, title }: { children: ReactNode; title: string }) {
  return (
    <section className="grid gap-[var(--bh-space-xl-12)]">
      <h3 className={sectionTitleClassName}>{title}</h3>
      <div className="grid gap-[var(--bh-space-md-8)]">{children}</div>
    </section>
  )
}

// Two photos from the shared image library for the media post.
const feedImages = [
  new URL("../assets/images/nature-03.jpg", import.meta.url).href,
  new URL("../assets/images/nature-07.jpg", import.meta.url).href,
]
