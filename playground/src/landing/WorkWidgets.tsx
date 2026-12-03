import * as React from "react"
import {
  BeachAccess as BeachAccessIcon,
  Bolt as BoltIcon,
  CalendarMonth as CalendarMonthIcon,
  Check as CheckIcon,
  Checklist as ChecklistIcon,
  EventAvailable as EventAvailableIcon,
} from "@nine-thirty-five/material-symbols-react/rounded/500"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Progress } from "@/components/ui/progress"
import { SegmentedControl, SegmentedControlItem } from "@/components/ui/segmented-control"
import { castPortrait } from "../lib/portraits"
import { DemoStatus, Metric, Section, useLanguage, Widget, WidgetFooter } from "./widget"

export function WorkSection() {
  const { t } = useLanguage()
  return (
    <Section id="work" title={t("Time and work", "الوقت والعمل")} description={t("Leave, meetings, checklists and what changed today.", "الإجازات والاجتماعات وقوائم المهام وما تغيّر اليوم.")}>
      <LeaveWidget />
      <MeetingWidget />
      <ChecklistWidget />
      <ActivityWidget />
    </Section>
  )
}

export function LeaveWidget() {
  const { t, n } = useLanguage()
  const [days, setDays] = React.useState("2")
  const [requested, setRequested] = React.useState(false)
  const used = 9 + (requested ? Number(days) : 0)

  return (
    <Widget icon={BeachAccessIcon} hue="green" title={t("Annual leave", "الإجازة السنوية")} description={t("2026 balance", "رصيد ٢٠٢٦")}>
      <Metric value={t(`${n(30 - used)} days`, `${n(30 - used)} يوماً`)} label={t("left to take this year", "متبقية هذا العام")} />
      <Progress value={used} max={30} size="sm" tone="green" labelPosition="none" aria-label={t("Leave used", "الإجازة المستخدمة")} getValueLabel={(value) => t(`${n(value)} of ${n(30)} days used`, `${n(value)} من ${n(30)} يوماً مستخدمة`)} />
      <div className="grid gap-[var(--bh-space-md-8)]">
        <span aria-hidden="true" className="bh-text-body-sm-medium text-[var(--bh-content-default)]">{t("Request days", "أيام الطلب")}</span>
        <SegmentedControl aria-label={t("Request days", "أيام الطلب")} density="compact" className="w-full" value={days} onValueChange={(value) => { if (typeof value === "string" && value) { setDays(value); setRequested(false) } }}>
          {["1", "2", "5"].map((value) => <SegmentedControlItem key={value} value={value} className="flex-1">{n(Number(value))}</SegmentedControlItem>)}
        </SegmentedControl>
      </div>
      <div className="mt-auto grid gap-[var(--bh-space-md-8)]">
        <Button variant={requested ? "outline" : "default"} disabled={requested} onClick={() => setRequested(true)}>
          {requested && <CheckIcon aria-hidden="true" />}
          {requested ? t("Request sent", "أُرسل الطلب") : t("Request leave", "اطلب إجازة")}
        </Button>
        <DemoStatus className="text-center">{requested ? t("Waiting for your manager · demo", "بانتظار موافقة المدير · تجربة") : t("Next holiday: Coptic Christmas, 7 Jan", "العطلة القادمة: عيد الميلاد المجيد، ٧ يناير")}</DemoStatus>
      </div>
    </Widget>
  )
}

export function MeetingWidget() {
  const { t, n } = useLanguage()
  const [day, setDay] = React.useState(1)
  const [time, setTime] = React.useState("11:30")
  const [booked, setBooked] = React.useState(false)
  // The Egyptian work week runs Sunday to Thursday.
  const days = [
    { short: t("Sun", "أحد"), full: t("Sunday", "الأحد"), date: 15 },
    { short: t("Mon", "إثن"), full: t("Monday", "الإثنين"), date: 16 },
    { short: t("Tue", "ثلا"), full: t("Tuesday", "الثلاثاء"), date: 17 },
    { short: t("Wed", "أرب"), full: t("Wednesday", "الأربعاء"), date: 18 },
    { short: t("Thu", "خمي"), full: t("Thursday", "الخميس"), date: 19 },
  ]
  const times = ["10:00", "11:30", "14:00"]

  return (
    <Widget icon={CalendarMonthIcon} hue="sky" title={t("Book a 1:1", "احجز لقاءً فردياً")} description={t("30 min · Cairo time", "٣٠ دقيقة · بتوقيت القاهرة")}>
      <div role="group" aria-label={t("Choose a day", "اختر يوماً")} className="grid grid-cols-5 gap-[var(--bh-space-xs-4)]">
        {days.map((item, index) => (
          <Button
            key={item.date}
            variant={day === index ? "default" : "ghost"}
            aria-pressed={day === index}
            aria-label={t(`${item.full} ${item.date} November`, `${item.full} ${n(item.date)} نوفمبر`)}
            className="h-auto flex-col gap-[var(--bh-space-xxs-2)] px-[var(--bh-space-none)] py-[var(--bh-space-md-8)]"
            onClick={() => { setDay(index); setBooked(false) }}
          >
            <span className="bh-text-body-2xs-regular">{item.short}</span>
            <span className="bh-text-body-md-semibold tabular-nums">{n(item.date)}</span>
          </Button>
        ))}
      </div>
      <SegmentedControl aria-label={t("Choose a time", "اختر موعداً")} density="compact" className="w-full" value={time} onValueChange={(value) => { if (typeof value === "string" && value) { setTime(value); setBooked(false) } }}>
        {times.map((value) => <SegmentedControlItem key={value} value={value} className="flex-1 tabular-nums">{value}</SegmentedControlItem>)}
      </SegmentedControl>
      <div className="mt-auto grid gap-[var(--bh-space-md-8)]">
        <Button variant={booked ? "outline" : "default"} onClick={() => setBooked(true)}>
          {booked ? <EventAvailableIcon aria-hidden="true" /> : null}
          {booked ? t("Booked", "تم الحجز") : t("Confirm time", "تأكيد الموعد")}
        </Button>
        <DemoStatus className="text-center">
          {booked ? t(`${days[day].full} ${days[day].date} Nov at ${time} · demo`, `${days[day].full} ${n(days[day].date)} نوفمبر، ${time} · تجربة`) : t("With Laila Mansour", "مع ليلى منصور")}
        </DemoStatus>
      </div>
    </Widget>
  )
}

export function ChecklistWidget() {
  const { t, n } = useLanguage()
  const id = React.useId()
  const tasks = [
    t("Sign the offer letter", "توقيع خطاب العرض"),
    t("Set up your laptop", "تجهيز الحاسوب المحمول"),
    t("Meet your buddy", "لقاء زميلك المرشد"),
    t("Read the design principles", "قراءة مبادئ التصميم"),
  ]
  const [checked, setChecked] = React.useState([true, true, false, false])
  const done = checked.filter(Boolean).length

  return (
    <Widget
      icon={ChecklistIcon}
      hue="amber"
      title={t("First week", "الأسبوع الأول")}
      description={t("Onboarding checklist", "قائمة الانضمام")}
      aside={<Badge color={done === tasks.length ? "green" : "neutral"} badgeStyle="light" size="xs">{t(`${n(done)} of ${n(tasks.length)}`, `${n(done)} من ${n(tasks.length)}`)}</Badge>}
    >
      <Progress value={done} max={tasks.length} size="sm" tone="amber" labelPosition="none" aria-label={t("Checklist progress", "تقدم القائمة")} />
      <ul className="grid gap-[var(--bh-space-xl-12)]">
        {tasks.map((task, index) => (
          <li key={index} className="flex items-center gap-[var(--bh-space-md-8)]">
            <Checkbox
              id={`${id}-${index}`}
              checked={checked[index]}
              onCheckedChange={(value) => setChecked((current) => current.map((item, position) => (position === index ? value === true : item)))}
            />
            <label htmlFor={`${id}-${index}`} className={`bh-text-body-sm-regular cursor-pointer ${checked[index] ? "text-[var(--bh-content-muted)] line-through" : "text-[var(--bh-content-default)]"}`}>{task}</label>
          </li>
        ))}
      </ul>
      <WidgetFooter>
        <span>{done === tasks.length ? t("All done. Welcome aboard!", "اكتملت المهام. أهلاً بك!") : t("Due Thursday", "الموعد الخميس")}</span>
      </WidgetFooter>
    </Widget>
  )
}

export function ActivityWidget() {
  const { t } = useLanguage()
  const items = [
    { src: castPortrait("Laila"), name: t("Laila", "ليلى"), text: t("approved your leave request", "وافقت على طلب إجازتك"), time: t("10 min ago", "قبل ١٠ دقائق") },
    { src: castPortrait("Naguib"), name: t("Naguib", "نجيب"), text: t("commented on Payroll Q4", "علّق على رواتب الربع الرابع"), time: t("45 min ago", "قبل ٤٥ دقيقة") },
    { src: castPortrait("Menna"), name: t("Menna", "منة"), text: t("shared the release plan", "شاركت خطة الإصدار"), time: t("2 h ago", "قبل ساعتين") },
    { src: castPortrait("Seif"), name: t("Seif", "سيف"), text: t("joined the team", "انضم إلى الفريق"), time: t("Yesterday", "أمس") },
  ]

  return (
    <Widget icon={BoltIcon} hue="fuchsia" title={t("Activity", "النشاط")} description={t("Across your teams today", "في فرقك اليوم")}>
      <ol className="grid gap-[var(--bh-space-3xl-16)]">
        {items.map((item, index) => (
          <li key={index} className="flex items-start gap-[var(--bh-space-xl-12)]">
            <Avatar size="sm"><AvatarImage src={item.src} alt="" /><AvatarFallback>{item.name.slice(0, 1)}</AvatarFallback></Avatar>
            <div className="min-w-0 flex-1">
              <p className="bh-text-body-sm-regular text-[var(--bh-content-muted)]"><strong className="font-[var(--bh-text-body-sm-semibold-font-weight)] text-[var(--bh-content-default)]">{item.name}</strong> {item.text}</p>
              <p className="bh-text-body-2xs-regular text-[var(--bh-content-muted)]">{item.time}</p>
            </div>
          </li>
        ))}
      </ol>
      <WidgetFooter>
        <span>{t("Sample activity", "نشاط توضيحي")}</span>
        <Button variant="link" size="md" className="h-auto p-[var(--bh-space-none)]">{t("View all", "عرض الكل")}</Button>
      </WidgetFooter>
    </Widget>
  )
}
