import * as React from "react"
import {
  AddIcon,
  ArrowForwardIcon,
  ContentCopyIcon,
  DeleteIcon,
  EditIcon,
  KeyboardArrowDownIcon,
  MailIcon,
  MoreHorizIcon,
  NotificationsIcon,
  SearchIcon,
  ShareIcon,
} from "@/components/ui/icons"

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Alert } from "@/components/ui/alert"
import { Avatar, AvatarFallback, AvatarGroup, AvatarGroupCount, AvatarImage, AvatarStatus } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { CheckboxField } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import {
  MenuContent, MenuItem, MenuItemIcon, MenuItemText, MenuItemTitle, MenuPortal, MenuRoot, MenuSeparator, MenuTrigger,
} from "@/components/ui/menu"
import {
  ModalActionButton, ModalActions, ModalBody, ModalClose, ModalCloseButton, ModalContent, ModalDescription, ModalFooter, ModalHeader,
  ModalRoot, ModalTitle, ModalTrigger,
} from "@/components/ui/modal"
import { Progress } from "@/components/ui/progress"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { SegmentedControl, SegmentedControlItem } from "@/components/ui/segmented-control"
import { Select, SelectMenuItem } from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"
import { Tabs } from "@/components/ui/tabs"
import { Tag } from "@/components/ui/tag"
import { Textarea } from "@/components/ui/textarea"
import { ToggleField } from "@/components/ui/toggle"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { useLanguage } from "@/landing/widget"
import { cast } from "@/lib/portraits"
import { cn } from "@/lib/utils"
import { BoardCard, BoardSection } from "./board-foundations"

function Sample({ title, children, className }: { title: string; children: React.ReactNode; className?: string }) {
  const { dir } = useLanguage()
  return (
    <BoardCard aria-label={title} dir={dir} className="gap-[var(--bh-space-4xl-20)] p-[var(--bh-space-5xl-24)]">
      <h3 className="bh-text-heading-xs-semibold text-[var(--bh-content-default)]">{title}</h3>
      <div className={cn("grid grid-cols-1 gap-[var(--bh-space-3xl-16)]", className)}>{children}</div>
    </BoardCard>
  )
}

const row = "flex min-w-0 flex-wrap items-center gap-[var(--bh-space-md-8)]"

function Buttons() {
  const { t } = useLanguage()
  const book = t("Book", "احجز")
  return (
    <Sample title={t("Buttons", "الأزرار")}>
      <div className={row}>
        <Button>{t("Primary", "أساسي")}</Button>
        <Button variant="secondary">{t("Secondary", "ثانوي")}</Button>
        <Button variant="soft">{t("Soft", "هادئ")}</Button>
        <Button variant="outline">{t("Outline", "محدّد")}</Button>
        <Button variant="ghost">{t("Ghost", "شفاف")}</Button>
      </div>
      <div className={row}>
        <Button variant="danger">{t("Delete", "حذف")}</Button>
        <Button variant="soft-danger">{t("Remove", "إزالة")}</Button>
        <Button disabled>{t("Disabled", "معطّل")}</Button>
        <Button shape="pill" variant="secondary">{t("Pill", "دائري")}<ArrowForwardIcon aria-hidden data-icon="inline-end" data-rtl-flip="true" /></Button>
      </div>
      <div className={row}>
        <Button size="sm">{book}</Button>
        <Button size="md">{book}</Button>
        <Button size="lg">{book}</Button>
        <Button size="xl">{book}</Button>
        <Button size="icon-md" variant="outline" aria-label={t("Share", "مشاركة")}><ShareIcon aria-hidden /></Button>
        <Button size="icon-md" variant="ghost" aria-label={t("Edit", "تعديل")}><EditIcon aria-hidden /></Button>
      </div>
    </Sample>
  )
}

function Fields() {
  const { t } = useLanguage()
  return (
    <Sample title={t("Fields", "الحقول")} className="items-start sm:grid-cols-2">
      <Input className="w-full" label={t("Email", "البريد الإلكتروني")} placeholder="name@example.com" leadingIcon={<MailIcon aria-hidden />} />
      <Select label={t("City", "المدينة")} defaultSelectValue="banha">
        <SelectMenuItem value="banha" label={t("Banha", "بنها")} />
        <SelectMenuItem value="cairo" label={t("Cairo", "القاهرة")} />
        <SelectMenuItem value="alex" label={t("Alexandria", "الإسكندرية")} />
      </Select>
      <Input
        className="w-full" label={t("Phone", "الهاتف")} defaultValue="0100 23" state="error" hasHelperText dir="ltr"
        errorMessage={t("Add the missing digits.", "أكمل الأرقام الناقصة.")}
      />
      <Input className="w-full" kind="shortcut" label={t("Search", "بحث")} placeholder={t("Shops and streets", "محلات وشوارع")} leadingIcon={<SearchIcon aria-hidden />} shortcutKeys={["Mod", "K"]} />
      <div className="sm:col-span-2">
        <Textarea label={t("Note for the driver", "ملاحظة للسائق")} placeholder={t("Ring twice, the bell is shy", "رنّ مرتين، الجرس خجول")} />
      </div>
    </Sample>
  )
}

function Choices() {
  const { t } = useLanguage()
  return (
    <Sample title={t("Choices", "الاختيارات")} className="sm:grid-cols-2">
      <div className="grid content-start gap-[var(--bh-space-xl-12)]">
        <CheckboxField defaultChecked label={t("Gift wrap", "تغليف هدية")} />
        <CheckboxField checked="indeterminate" label={t("All rooms", "كل الغرف")} />
        <CheckboxField label={t("Paper receipt", "إيصال ورقي")} />
        <CheckboxField disabled label={t("Sold out", "نفدت الكمية")} />
      </div>
      <RadioGroup aria-label={t("Delivery", "التوصيل")} defaultValue="today" className="content-start">
        <RadioGroupItem value="today" label={t("Today, before 9 pm", "اليوم قبل ٩ مساءً")} />
        <RadioGroupItem value="tomorrow" label={t("Tomorrow morning", "صباح الغد")} />
        <RadioGroupItem value="pickup" label={t("I will pick it up", "سأستلمه بنفسي")} />
      </RadioGroup>
      <div className="grid gap-[var(--bh-space-xl-12)]">
        <ToggleField controlPosition="end" defaultChecked label={t("Wi-Fi", "واي فاي")} />
        <ToggleField controlPosition="end" label={t("Airplane mode", "وضع الطيران")} />
      </div>
      <div className="grid content-center">
        <Slider
          className="data-[orientation=horizontal]:w-full" defaultValue={[20, 65]} ariaLabels={[t("Lowest price", "أقل سعر"), t("Highest price", "أعلى سعر")]}
          aria-label={t("Price range", "نطاق السعر")}
        />
      </div>
    </Sample>
  )
}

const badgeColors = ["neutral", "blue", "green", "amber", "danger", "purple", "rose", "golden"] as const
const badgeNames: Record<(typeof badgeColors)[number], [string, string]> = {
  neutral: ["Draft", "مسودة"], blue: ["New", "جديد"], green: ["Paid", "مدفوع"], amber: ["Pending", "معلّق"],
  danger: ["Late", "متأخر"], purple: ["Beta", "تجريبي"], rose: ["Gift", "هدية"], golden: ["Star", "مميز"],
}

function Badges() {
  const { t, dir } = useLanguage()
  return (
    <Sample title={t("Badges and tags", "الشارات والوسوم")}>
      {(["light", "solid", "outline"] as const).map((style) => (
        <div key={style} className={row}>
          {badgeColors.map((color) => (
            <Badge key={color} color={color} badgeStyle={style} type={style === "outline" ? "dot" : "default"}>{t(...badgeNames[color])}</Badge>
          ))}
        </div>
      ))}
      <div className={row}>
        {([["Bakery", "مخبز"], ["Open now", "مفتوح الآن"], ["Near me", "قريب مني"]] as const).map(([en, ar]) => (
          <Tag key={en} dir={dir}>{t(en, ar)}</Tag>
        ))}
      </div>
    </Sample>
  )
}

function Navigation() {
  const { t, dir } = useLanguage()
  const [view, setView] = React.useState("week")
  return (
    <Sample title={t("Tabs and switches", "التبويبات والتبديل")}>
      <Tabs
        dir={dir} variant="underline" ariaLabel={t("Station", "المحطة")}
        items={[t("Departures", "المغادرة"), t("Arrivals", "الوصول"), t("Tickets", "التذاكر")]}
      />
      <Tabs
        dir={dir} variant="pill" ariaLabel={t("Library", "المكتبة")}
        items={[t("Novels", "روايات"), t("Cooking", "طبخ"), t("Travel", "سفر")]}
      />
      <SegmentedControl aria-label={t("Calendar view", "عرض التقويم")} value={view} onValueChange={(value) => { if (typeof value === "string" && value) setView(value) }}>
        <SegmentedControlItem value="day">{t("Day", "يوم")}</SegmentedControlItem>
        <SegmentedControlItem value="week">{t("Week", "أسبوع")}</SegmentedControlItem>
        <SegmentedControlItem value="month">{t("Month", "شهر")}</SegmentedControlItem>
      </SegmentedControl>
    </Sample>
  )
}

function PeopleAndProgress() {
  const { t, n } = useLanguage()
  return (
    <Sample title={t("People and progress", "الأشخاص والتقدّم")}>
      <div className="flex flex-wrap items-center justify-between gap-[var(--bh-space-3xl-16)]">
        <AvatarGroup aria-label={t("Neighbours", "الجيران")}>
          {cast.slice(1, 5).map((person) => (
            <Avatar key={person.name}><AvatarImage src={person.portrait} alt={t(person.name, person.nameAr)} /><AvatarFallback>{person.name[0]}</AvatarFallback></Avatar>
          ))}
          <AvatarGroupCount>{`+${n(8)}`}</AvatarGroupCount>
        </AvatarGroup>
        <div className={row}>
          {(["sm", "md", "lg", "xl"] as const).map((size, index) => (
            <Avatar key={size} size={size}>
              <AvatarImage src={cast[index + 5].portrait} alt="" /><AvatarFallback>{cast[index + 5].name[0]}</AvatarFallback>
              {size === "xl" && <AvatarStatus status="available" />}
            </Avatar>
          ))}
        </div>
      </div>
      <Progress value={68} label={t("Backing up photos", "نسخ الصور احتياطيًا")} indicator={`${n(68)}%`} getValueLabel={() => `${n(68)}%`} />
      <Progress value={100} size="sm" tone="green" labelPosition="none" aria-label={t("Backup finished", "اكتمل النسخ")} />
    </Sample>
  )
}

function Messages() {
  const { t, dir } = useLanguage()
  return (
    <Sample title={t("Messages", "الرسائل")} className="gap-[var(--bh-space-xl-12)]">
      <Alert dir={dir} status="info" title={t("Water is off on Sunday, 10 to 2", "المياه مقطوعة الأحد من ١٠ إلى ٢")} />
      <Alert dir={dir} status="success" title={t("Your table is booked for Friday", "تم حجز طاولتك يوم الجمعة")} />
      <Alert dir={dir} status="warning" title={t("Your passport expires in March", "جواز سفرك ينتهي في مارس")} />
      <Alert dir={dir} status="danger" title={t("The card was declined", "رُفضت البطاقة")} description={t("Try another card or pay in cash.", "جرّب بطاقة أخرى أو ادفع نقدًا.")} />
    </Sample>
  )
}

function Overlays() {
  const { t, dir } = useLanguage()
  return (
    <Sample title={t("Menus, tooltips and dialogs", "القوائم والتلميحات والنوافذ")}>
      <div className={row}>
        <MenuRoot dir={dir}>
          <MenuTrigger asChild>
            <Button variant="outline"><MoreHorizIcon aria-hidden data-icon="inline-start" />{t("Actions", "إجراءات")}<KeyboardArrowDownIcon aria-hidden data-icon="inline-end" /></Button>
          </MenuTrigger>
          <MenuPortal>
            <MenuContent align="start" sideOffset={6} aria-label={t("Actions", "إجراءات")}>
              <MenuItem><MenuItemIcon><EditIcon aria-hidden /></MenuItemIcon><MenuItemText><MenuItemTitle>{t("Rename", "إعادة تسمية")}</MenuItemTitle></MenuItemText></MenuItem>
              <MenuItem><MenuItemIcon><ContentCopyIcon aria-hidden /></MenuItemIcon><MenuItemText><MenuItemTitle>{t("Duplicate", "تكرار")}</MenuItemTitle></MenuItemText></MenuItem>
              <MenuSeparator />
              <MenuItem><MenuItemIcon><DeleteIcon aria-hidden /></MenuItemIcon><MenuItemText><MenuItemTitle>{t("Delete", "حذف")}</MenuItemTitle></MenuItemText></MenuItem>
            </MenuContent>
          </MenuPortal>
        </MenuRoot>
        <ModalRoot>
          <ModalTrigger asChild><Button variant="secondary"><AddIcon aria-hidden data-icon="inline-start" />{t("New album", "ألبوم جديد")}</Button></ModalTrigger>
          <ModalContent size="sm" dir={dir}>
            <ModalHeader><ModalTitle>{t("Name your album", "سمِّ الألبوم")}</ModalTitle><ModalCloseButton /></ModalHeader>
            <ModalBody>
              <div className="grid gap-[var(--bh-space-3xl-16)]">
                <ModalDescription>{t("You can rename it any time.", "يمكنك تغيير الاسم في أي وقت.")}</ModalDescription>
                <Input className="w-full" label={t("Album name", "اسم الألبوم")} defaultValue={t("Ras El Bar, summer", "رأس البر، الصيف")} />
              </div>
            </ModalBody>
            <ModalFooter>
              <ModalActions>
                <ModalClose asChild><ModalActionButton variant="soft">{t("Cancel", "إلغاء")}</ModalActionButton></ModalClose>
                <ModalClose asChild><ModalActionButton>{t("Create", "إنشاء")}</ModalActionButton></ModalClose>
              </ModalActions>
            </ModalFooter>
          </ModalContent>
        </ModalRoot>
        <TooltipProvider delayDuration={100}>
          <Tooltip>
            <TooltipTrigger asChild><Button size="icon-md" variant="ghost" aria-label={t("Notifications", "الإشعارات")}><NotificationsIcon aria-hidden /></Button></TooltipTrigger>
            <TooltipContent>{t("3 new", "٣ جديدة")}</TooltipContent>
          </Tooltip>
        </TooltipProvider>
      </div>
      <Accordion type="single" collapsible defaultValue="returns" variant="bordered">
        <AccordionItem value="returns">
          <AccordionTrigger>{t("Can I return a plant?", "هل يمكنني إرجاع نبتة؟")}</AccordionTrigger>
          <AccordionContent>{t("Yes, within a week. Bring it back in its pot.", "نعم، خلال أسبوع. أعدها في أصيصها.")}</AccordionContent>
        </AccordionItem>
        <AccordionItem value="hours">
          <AccordionTrigger>{t("When are you open?", "متى تفتحون؟")}</AccordionTrigger>
          <AccordionContent>{t("Every day from nine to nine.", "كل يوم من التاسعة إلى التاسعة.")}</AccordionContent>
        </AccordionItem>
      </Accordion>
    </Sample>
  )
}

export const ComponentsSection = React.memo(function ComponentsSection() {
  return (
    <BoardSection id="components" title="Components" description="The library parts themselves. Open a menu, type in a field or move a slider.">
      <div className="grid items-start gap-[var(--bh-space-5xl-24)] xl:grid-cols-2">
        <div className="grid min-w-0 gap-[var(--bh-space-5xl-24)]"><Buttons /><Fields /><Navigation /><PeopleAndProgress /></div>
        <div className="grid min-w-0 gap-[var(--bh-space-5xl-24)]"><Choices /><Badges /><Messages /><Overlays /></div>
      </div>
    </BoardSection>
  )
})
