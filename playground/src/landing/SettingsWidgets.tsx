import * as React from "react"
import {
  Forum as ForumIcon,
  HardDrive as HardDriveIcon,
  Notifications as NotificationsIcon,
  Send as SendIcon,
  StarsTwo as StarsTwoIcon,
  Title as TitleIcon,
} from "@nine-thirty-five/material-symbols-react/rounded/500"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Divider } from "@/components/ui/divider"
import { Input } from "@/components/ui/input"
import { Progress } from "@/components/ui/progress"
import { SegmentedControl, SegmentedControlItem } from "@/components/ui/segmented-control"
import { Slider } from "@/components/ui/slider"
import { ToggleField } from "@/components/ui/toggle"
import { cn } from "@/lib/utils"
import { castPortrait } from "../lib/portraits"
import { DemoStatus, Section, useLanguage, Widget, WidgetFooter } from "./widget"

export function SettingsSection() {
  const { t } = useLanguage()
  return (
    <Section id="settings" title={t("Messages and settings", "الرسائل والإعدادات")} description={t("Conversations, alerts and the preferences people tune.", "المحادثات والتنبيهات والتفضيلات التي يضبطها الناس.")}>
      <MessagesWidget />
      <NotificationsWidget />
      <ReadingWidget />
      <StorageWidget />
    </Section>
  )
}

export function MessagesWidget() {
  const { t } = useLanguage()
  const [draft, setDraft] = React.useState("")
  const [sent, setSent] = React.useState<string[]>([])
  const threadRef = React.useRef<HTMLDivElement>(null)

  React.useEffect(() => {
    if (threadRef.current) threadRef.current.scrollTop = threadRef.current.scrollHeight
  }, [sent])

  function send(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!draft.trim()) return
    setSent((current) => [...current, draft.trim()])
    setDraft("")
  }

  const bubble = "max-w-[85%] rounded-[var(--bh-radius-2xl-12)] px-[var(--bh-space-xl-12)] py-[var(--bh-space-md-8)] bh-text-body-sm-regular [overflow-wrap:anywhere]"

  return (
    <Widget icon={ForumIcon} hue="blue" title={t("Design review", "مراجعة التصميم")} description={t("Laila and you", "ليلى وأنت")}>
      <div ref={threadRef} role="log" aria-label={t("Conversation", "المحادثة")} className="grid max-h-[240px] content-start gap-[var(--bh-space-md-8)] overflow-y-auto">
        <div className="flex items-end gap-[var(--bh-space-md-8)]">
          <Avatar size="xs"><AvatarImage src={castPortrait("Laila")} alt="" /><AvatarFallback>{t("L", "ل")}</AvatarFallback></Avatar>
          <p className={cn(bubble, "bg-[var(--bh-bg-neutral-subtle)] text-[var(--bh-content-default)]")}>{t("The leave screens read well in both languages.", "شاشات الإجازات واضحة في كلتا اللغتين.")}</p>
        </div>
        <p className={cn(bubble, "justify-self-end bg-[var(--bh-bg-brand-default)] text-[var(--bh-content-on-brand)]")}>{t("Thanks! Malek starts building them Sunday.", "شكراً! يبدأ مالك تنفيذها يوم الأحد.")}</p>
        {sent.map((message, index) => (
          <p key={index} dir="auto" className={cn(bubble, "justify-self-end bg-[var(--bh-bg-brand-default)] text-[var(--bh-content-on-brand)]")}>{message}</p>
        ))}
      </div>
      <form onSubmit={send} className="mt-auto grid grid-cols-[minmax(0,1fr)_auto] items-end gap-[var(--bh-space-md-8)]">
        <Input
          className="w-full"
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          placeholder={t("Write a reply…", "اكتب رداً…")}
          aria-label={t("Reply", "الرد")}
          maxLength={240}
          hasLabel={false}
          hasHelperText={false}
        />
        <Button type="submit" size="icon" aria-label={t("Send", "إرسال")} disabled={!draft.trim()}><SendIcon aria-hidden="true" data-rtl-flip="true" /></Button>
      </form>
    </Widget>
  )
}

export function NotificationsWidget() {
  const { t, n } = useLanguage()
  const [values, setValues] = React.useState([true, false, true])
  const options = [
    { label: t("Leave requests", "طلبات الإجازة"), description: t("When someone asks for time off", "عندما يطلب أحد إجازة") },
    { label: t("Payroll run", "تشغيل الرواتب"), description: t("A day before salaries go out", "قبل صرف الرواتب بيوم") },
    { label: t("Mentions", "الإشارات"), description: t("When a teammate needs you", "عندما يحتاجك زميل") },
  ]
  const enabled = values.filter(Boolean).length

  return (
    <Widget icon={NotificationsIcon} hue="amber" title={t("Notifications", "الإشعارات")} description={t("Less noise, more focus.", "ضجيج أقل وتركيز أكثر.")}>
      <div className="grid gap-[var(--bh-space-3xl-16)]">
        {options.map((option, index) => (
          <React.Fragment key={index}>
            {index > 0 && <Divider decorative className="w-full" />}
            <ToggleField
              className="w-full"
              size="sm"
              controlPosition="end"
              label={option.label}
              description={option.description}
              checked={values[index]}
              onCheckedChange={(checked) => setValues((current) => current.map((value, position) => (position === index ? checked : value)))}
            />
          </React.Fragment>
        ))}
      </div>
      <WidgetFooter>
        <DemoStatus>{t(`${n(enabled)} of ${n(options.length)} on · this preview only`, `${n(enabled)} من ${n(options.length)} مفعّلة · هذه المعاينة فقط`)}</DemoStatus>
      </WidgetFooter>
    </Widget>
  )
}

export function ReadingWidget() {
  const { t, n } = useLanguage()
  const [density, setDensity] = React.useState("comfortable")
  const [size, setSize] = React.useState(17)
  const sizeLabel = t(`${n(size)} px`, `${n(size)} بكسل`)

  return (
    <Widget icon={TitleIcon} hue="lime" title={t("Reading comfort", "راحة القراءة")} description={t("Tune text to your eyes.", "اضبط النص بما يريح عينيك.")}>
      <div className="grid gap-[var(--bh-space-sm-6)]">
        <span className="bh-text-body-sm-medium text-[var(--bh-content-default)]">{t("Density", "الكثافة")}</span>
        <SegmentedControl aria-label={t("Density", "الكثافة")} density="compact" className="w-full" value={density} onValueChange={(value) => { if (typeof value === "string" && value) setDensity(value) }}>
          <SegmentedControlItem value="compact" className="flex-1">{t("Compact", "مضغوط")}</SegmentedControlItem>
          <SegmentedControlItem value="comfortable" className="flex-1">{t("Comfortable", "مريح")}</SegmentedControlItem>
        </SegmentedControl>
      </div>
      <div className="grid min-w-0 gap-[var(--bh-space-md-8)]">
        <div className="flex items-center justify-between bh-text-body-sm-medium text-[var(--bh-content-default)]">
          <span>{t("Text size", "حجم النص")}</span>
          <span className="tabular-nums text-[var(--bh-content-muted)]">{sizeLabel}</span>
        </div>
        <Slider className="[--bh-slider-width:100%]" min={14} max={24} step={1} value={[size]} onValueChange={([value]) => setSize(value)} ariaLabels={[t("Text size", "حجم النص")]} ariaValueText={sizeLabel} />
      </div>
      <p
        className={cn(
          "mt-auto rounded-[var(--bh-radius-2xl-12)] bg-[var(--bh-bg-neutral-subtle)] text-[var(--bh-content-default)]",
          density === "compact" ? "p-[var(--bh-space-xl-12)]" : "p-[var(--bh-space-5xl-24)]"
        )}
        style={{ fontSize: size, lineHeight: 1.5 }}
      >
        {t("Good design feels like home.", "التصميم الجيد يشعرك بأنك في بيتك.")}
      </p>
    </Widget>
  )
}

export function StorageWidget() {
  const { t, n } = useLanguage()
  const [cleared, setCleared] = React.useState(false)
  const gb = (value: number) => t(`${n(value)} GB`, `${n(value)} غ.ب`)
  const rows = [
    { label: t("Documents", "المستندات"), value: 6.4, tone: "purple" as const },
    { label: t("Payslips", "قسائم الرواتب"), value: 3.1, tone: "sky" as const },
    { label: t("Cache", "الذاكرة المؤقتة"), value: cleared ? 0 : 2.5, tone: "amber" as const },
  ]
  const used = Math.round(rows.reduce((sum, row) => sum + row.value, 0) * 10) / 10

  return (
    <Widget icon={HardDriveIcon} hue="sky" title={t("Storage", "التخزين")} description={t(`${gb(used)} of ${gb(50)} used`, `${gb(used)} مستخدمة من ${gb(50)}`)}>
      <div className="grid gap-[var(--bh-space-3xl-16)]">
        {rows.map((row) => (
          <div key={row.label} className="grid gap-[var(--bh-space-sm-6)]">
            <div className="flex items-center justify-between bh-text-body-sm-regular">
              <span className="text-[var(--bh-content-default)]">{row.label}</span>
              <span className="tabular-nums text-[var(--bh-content-muted)]">{gb(row.value)}</span>
            </div>
            <Progress value={row.value} max={10} size="sm" tone={row.tone} labelPosition="none" aria-label={row.label} getValueLabel={(value) => gb(value)} />
          </div>
        ))}
      </div>
      <div className="mt-auto grid gap-[var(--bh-space-md-8)]">
        <Button variant="outline" disabled={cleared} onClick={() => setCleared(true)}>
          <StarsTwoIcon aria-hidden="true" />
          {cleared ? t("Cache cleared", "تم مسح الذاكرة المؤقتة") : t("Clear cache", "مسح الذاكرة المؤقتة")}
        </Button>
        <DemoStatus className="text-center">{cleared ? t(`${gb(2.5)} freed in this preview`, `تحرير ${gb(2.5)} في هذه المعاينة`) : t("Illustrative storage", "مساحة توضيحية")}</DemoStatus>
      </div>
    </Widget>
  )
}
