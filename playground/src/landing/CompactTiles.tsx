import * as React from "react"
import {
  Add as AddIcon,
  FormatAlignCenter as FormatAlignCenterIcon,
  FormatAlignLeft as FormatAlignLeftIcon,
  FormatAlignRight as FormatAlignRightIcon,
  Share as ShareIcon,
} from "@nine-thirty-five/material-symbols-react/rounded/500"

import { Alert } from "@/components/ui/alert"
import { Avatar, AvatarFallback, AvatarGroup, AvatarGroupCount, AvatarImage, AvatarStatus } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/button-group"
import { CardSurface } from "@/components/ui/card"
import { CheckboxField } from "@/components/ui/checkbox"
import { Calendar } from "@/components/ui/date-picker"
import { Input } from "@/components/ui/input"
import { Item, ItemActions, ItemContent, ItemDescription, ItemGroup, ItemMedia, ItemTitle } from "@/components/ui/item"
import { KbdShortcut } from "@/components/ui/kbd"
import { NativeSelect } from "@/components/ui/native-select"
import { Pagination } from "@/components/ui/pagination"
import { Progress } from "@/components/ui/progress"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { SegmentedControl, SegmentedControlItem } from "@/components/ui/segmented-control"
import { Scrubber, Slider } from "@/components/ui/slider"
import { Spinner } from "@/components/ui/spinner"
import { Tabs } from "@/components/ui/tabs"
import { Tag } from "@/components/ui/tag"
import { Textarea } from "@/components/ui/textarea"
import { ToggleField } from "@/components/ui/toggle"
import { cn } from "@/lib/utils"
import { cast, castPortrait } from "../lib/portraits"
import { useLanguage } from "./widget"

/** One component per tile, on the library Card surface with a 16px inset. */
function Tile({ label, children, className }: { label: string; children: React.ReactNode; className?: string }) {
  const { dir } = useLanguage()
  return (
    <CardSurface aria-label={label} dir={dir} className={cn("w-full max-w-none flex-col gap-[var(--bh-space-xl-12)] p-[var(--bh-space-3xl-16)]", className)}>
      {children}
    </CardSurface>
  )
}

export function ButtonsTile() {
  const { t } = useLanguage()
  return (
    <Tile label={t("Buttons", "الأزرار")} className="flex-row flex-wrap items-center gap-[var(--bh-space-md-8)]">
      <Button size="sm">{t("Save", "حفظ")}</Button>
      <Button size="sm" variant="secondary">{t("Cancel", "إلغاء")}</Button>
      <Button size="sm" variant="soft-danger">{t("Delete", "حذف")}</Button>
      <Button size="icon-sm" variant="outline" aria-label={t("Share", "مشاركة")}><ShareIcon aria-hidden="true" /></Button>
    </Tile>
  )
}

export function BadgesTile() {
  const { t } = useLanguage()
  return (
    <Tile label={t("Badges", "الشارات")} className="flex-row flex-wrap gap-[var(--bh-space-sm-6)]">
      <Badge color="green">{t("Paid", "مدفوع")}</Badge>
      <Badge color="amber">{t("Pending", "قيد الانتظار")}</Badge>
      <Badge color="blue" type="dot">{t("New", "جديد")}</Badge>
      <Badge color="danger" badgeStyle="solid">{t("Overdue", "متأخر")}</Badge>
      <Badge color="neutral" badgeStyle="outline">{t("Draft", "مسودة")}</Badge>
      <Badge color="purple">{t("Beta", "تجريبي")}</Badge>
    </Tile>
  )
}

export function CheckboxTile() {
  const { t } = useLanguage()
  return (
    <Tile label={t("Notifications", "الإشعارات")}>
      <CheckboxField defaultChecked label={t("Order updates", "تحديثات الطلب")} description={t("A text when your order leaves the shop.", "رسالة عند خروج طلبك من المحل.")} />
      <CheckboxField defaultChecked label={t("Friday market deals", "عروض سوق الجمعة")} />
      <CheckboxField label={t("Weekly summary", "ملخص أسبوعي")} />
    </Tile>
  )
}

export function SwitchesTile() {
  const { t } = useLanguage()
  return (
    <Tile label={t("Settings", "الإعدادات")}>
      <ToggleField controlPosition="end" defaultChecked label={t("Wi-Fi", "واي فاي")} />
      <ToggleField controlPosition="end" label={t("Share my location", "شارك موقعي")} />
    </Tile>
  )
}

export function SlidersTile() {
  const { t, n } = useLanguage()
  return (
    <Tile label={t("Sliders", "أشرطة التمرير")} className="gap-[var(--bh-space-3xl-16)]">
      <Scrubber label={t("Brightness", "السطوع")} defaultValue={70} editableValue={false} className="w-full" formatValue={(value) => `${n(Math.round(value))}%`} />
      <Slider aria-label={t("Price range", "نطاق السعر")} ariaLabels={[t("Lowest price", "أقل سعر"), t("Highest price", "أعلى سعر")]} defaultValue={[25, 72]} />
    </Tile>
  )
}

export function TabsTile() {
  const { t, dir } = useLanguage()
  return (
    <Tile label={t("Tabs", "التبويبات")}>
      <Tabs dir={dir} ariaLabel={t("Station", "المحطة")} items={[t("Departures", "المغادرة"), t("Arrivals", "الوصول"), t("Tickets", "التذاكر")]} variant="underline" />
    </Tile>
  )
}

export function SegmentTile() {
  const { t } = useLanguage()
  const [view, setView] = React.useState("week")
  return (
    <Tile label={t("Calendar view", "عرض التقويم")}>
      <SegmentedControl aria-label={t("Calendar view", "عرض التقويم")} className="w-full" value={view} onValueChange={(value) => { if (typeof value === "string" && value) setView(value) }}>
        <SegmentedControlItem value="day" className="flex-1">{t("Day", "يوم")}</SegmentedControlItem>
        <SegmentedControlItem value="week" className="flex-1">{t("Week", "أسبوع")}</SegmentedControlItem>
        <SegmentedControlItem value="month" className="flex-1">{t("Month", "شهر")}</SegmentedControlItem>
      </SegmentedControl>
    </Tile>
  )
}

export function AlignTile() {
  const { t } = useLanguage()
  return (
    <Tile label={t("Text alignment", "محاذاة النص")} className="flex-row items-center justify-between">
      <ToggleGroup aria-label={t("Text alignment", "محاذاة النص")} defaultValue="start">
        <ToggleGroupItem value="start" aria-label={t("Align start", "محاذاة للبداية")}><FormatAlignLeftIcon aria-hidden="true" data-rtl-flip="true" /></ToggleGroupItem>
        <ToggleGroupItem value="center" aria-label={t("Align center", "توسيط")}><FormatAlignCenterIcon aria-hidden="true" /></ToggleGroupItem>
        <ToggleGroupItem value="end" aria-label={t("Align end", "محاذاة للنهاية")}><FormatAlignRightIcon aria-hidden="true" data-rtl-flip="true" /></ToggleGroupItem>
      </ToggleGroup>
      <Button size="sm" variant="secondary"><AddIcon aria-hidden="true" data-icon="inline-start" />{t("Block", "قسم")}</Button>
    </Tile>
  )
}

export function AvatarsTile() {
  const { t } = useLanguage()
  const people = cast.slice(0, 4)
  return (
    <Tile label={t("Team", "الفريق")} className="flex-row items-center justify-between">
      <AvatarGroup>
        {people.map((member) => (
          <Avatar key={member.name}><AvatarImage src={member.portrait} alt={t(member.name, member.nameAr)} /><AvatarFallback>{member.name[0]}</AvatarFallback></Avatar>
        ))}
        <AvatarGroupCount>+6</AvatarGroupCount>
      </AvatarGroup>
      <Avatar size="md"><AvatarImage src={castPortrait("Menna Hassan")} alt="" /><AvatarFallback>M</AvatarFallback><AvatarStatus status="available" /></Avatar>
    </Tile>
  )
}

export function FormTile() {
  const { t } = useLanguage()
  return (
    <Tile label={t("Sign up", "التسجيل")}>
      <Input label={t("Email", "البريد الإلكتروني")} placeholder="name@banhaten.com" className="[--bh-input-width:100%]" />
      <NativeSelect
        label={t("City", "المدينة")}
        defaultValue="banha"
        options={[
          { label: t("Banha", "بنها"), value: "banha" },
          { label: t("Cairo", "القاهرة"), value: "cairo" },
          { label: t("Tanta", "طنطا"), value: "tanta" },
        ]}
      />
    </Tile>
  )
}

export function NoteTile() {
  const { t } = useLanguage()
  return (
    <Tile label={t("Note", "ملاحظة")}>
      <Textarea label={t("Reason for leave", "سبب الإجازة")} placeholder={t("Write a short note", "اكتب ملاحظة قصيرة")} />
    </Tile>
  )
}

export function PaginationTile() {
  const { t, n, dir } = useLanguage()
  return (
    <Tile label={t("Pages", "الصفحات")} className="items-center">
      <Pagination
        dir={dir}
        page={2}
        type="summary"
        messages={dir === "rtl"
          ? { previous: "السابق", next: "التالي", previousAriaLabel: "الصفحة السابقة", nextAriaLabel: "الصفحة التالية", navigation: "الصفحات", summary: `صفحة ${n(2)} من ${n(10)}` }
          : { summary: "Page 2 of 10" }}
      />
    </Tile>
  )
}

export function ShortcutsTile() {
  const { t } = useLanguage()
  const rows: [string, string, string[]][] = [
    ["Search", "بحث", ["Mod", "K"]],
    ["New message", "رسالة جديدة", ["Mod", "N"]],
    ["Close", "إغلاق", ["Esc"]],
  ]
  return (
    <Tile label={t("Shortcuts", "الاختصارات")} className="gap-[var(--bh-space-md-8)]">
      {rows.map(([en, ar, keys]) => (
        <div key={en} className="flex items-center justify-between gap-[var(--bh-space-xl-12)] bh-text-body-sm-regular text-[var(--bh-content-muted)]">
          <span>{t(en, ar)}</span>
          <KbdShortcut keys={keys} />
        </div>
      ))}
    </Tile>
  )
}

export function TagsTile() {
  const { t, dir } = useLanguage()
  const all: [string, string][] = [["Design", "تصميم"], ["Banha", "بنها"], ["Remote", "عن بعد"], ["Full time", "دوام كامل"]]
  const [tags, setTags] = React.useState(all)
  return (
    <Tile label={t("Filters", "الفلاتر")} className="flex-row flex-wrap gap-[var(--bh-space-sm-6)]">
      {tags.map(([en, ar]) => (
        <Tag key={en} dir={dir} showCloseButton closeLabel={t(`Remove ${en}`, `إزالة ${ar}`)} onClose={() => setTags((list) => list.length > 1 ? list.filter(([name]) => name !== en) : all)}>
          {t(en, ar)}
        </Tag>
      ))}
    </Tile>
  )
}

export function UploadTile() {
  const { t, n } = useLanguage()
  return (
    <Tile label={t("Upload", "الرفع")}>
      <Progress value={64} label={t("contract.pdf", "contract.pdf")} getValueLabel={(_, percent) => `${n(Math.round(percent))}%`} />
      <span role="status" className="flex items-center gap-[var(--bh-space-md-8)] bh-text-body-sm-regular text-[var(--bh-content-muted)]">
        <Spinner />
        {t("Syncing 3 files", `مزامنة ${n(3)} ملفات`)}
      </span>
    </Tile>
  )
}

export function DeliveryTile() {
  const { t } = useLanguage()
  const [speed, setSpeed] = React.useState("standard")
  return (
    <Tile label={t("Delivery", "التوصيل")}>
      <RadioGroup aria-label={t("Delivery", "التوصيل")} value={speed} onValueChange={setSpeed}>
        <RadioGroupItem value="standard" label={t("Standard · free", "عادي · مجاناً")} />
        <RadioGroupItem value="express" label={t("Express · EGP 40", "سريع · ٤٠ ج.م")} />
      </RadioGroup>
    </Tile>
  )
}

export function PersonTile() {
  const { t } = useLanguage()
  const laila = cast.find((member) => member.name === "Laila Mansour") ?? cast[0]
  return (
    <Tile label={t(laila.name, laila.nameAr)} className="p-[var(--bh-space-md-8)]">
      <ItemGroup variant="plain" size="sm">
        <Item>
          <ItemMedia variant="default"><Avatar size="md"><AvatarImage src={laila.portrait} alt="" /><AvatarFallback>L</AvatarFallback></Avatar></ItemMedia>
          <ItemContent>
            <ItemTitle>{t(laila.name, laila.nameAr)}</ItemTitle>
            <ItemDescription>{t("Product designer", "مصممة منتجات")}</ItemDescription>
          </ItemContent>
          <ItemActions><Badge color="green" type="dot">{t("Online", "متصلة")}</Badge></ItemActions>
        </Item>
      </ItemGroup>
    </Tile>
  )
}

export function NoticeTile() {
  const { t, dir } = useLanguage()
  return (
    <div dir={dir}>
      <Alert status="warning" title={t("Your passport expires in March", "جواز سفرك ينتهي في مارس")} />
    </div>
  )
}

const calendarToday = new Date(2026, 10, 27)
const calendarPick = new Date(2026, 11, 4)

export function CalendarTile() {
  const { t, dir } = useLanguage()
  return (
    <Tile label={t("Calendar", "التقويم")} className="items-center p-[var(--bh-space-md-8)]">
      <Calendar className="[--bh-date-surface-width-calendar:100%]" dir={dir} today={calendarToday} defaultValue={calendarPick} previousLabel={t("Previous month", "الشهر السابق")} nextLabel={t("Next month", "الشهر التالي")} />
    </Tile>
  )
}
