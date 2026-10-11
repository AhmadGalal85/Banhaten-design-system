import * as React from "react"
import { BellIcon, CalendarDaysIcon, CheckIcon, FolderIcon, HardDriveIcon, MessageSquareIcon, PlusIcon, SparklesIcon, UsersIcon } from "lucide-react"

import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { ToggleField } from "@/components/ui/toggle"

type CardProps = { arabic: boolean }

export function TeamCard({ arabic }: CardProps) {
  const [added, setAdded] = React.useState(false)
  const copy = (en: string, ar: string) => arabic ? ar : en
  const members = [
    { name: copy("Noura Khalid", "نورة خالد"), initials: copy("NK", "ن خ"), role: copy("Design lead", "قائدة التصميم") },
    { name: copy("Omar Hassan", "عمر حسن"), initials: copy("OH", "ع ح"), role: copy("Developer", "مطور") },
    { name: copy("Maya Ali", "مايا علي"), initials: copy("MA", "م ع"), role: copy("Product designer", "مصممة منتجات") },
    ...(added ? [{ name: copy("Sami Adel", "سامي عادل"), initials: copy("SA", "س ع"), role: copy("Demo member", "عضو تجريبي") }] : []),
  ]

  return (
    <article className="landing-card landing-team-card" dir={arabic ? "rtl" : "ltr"}>
      <div className="landing-card-heading"><div><p className="landing-card-eyebrow">{copy("MADE TOGETHER", "نصنعها معاً")}</p><h2>{copy("The creative crew", "الفريق الإبداعي")}</h2></div><span className="landing-card-icon"><UsersIcon aria-hidden="true" /></span></div>
      <ul className="landing-member-list">
        {members.map((member, index) => <li key={index}><Avatar size="sm"><AvatarFallback size="sm">{member.initials}</AvatarFallback></Avatar><div className="landing-member-copy"><strong>{member.name}</strong><span>{member.role}</span></div>{index === 0 && <Badge color="neutral" badgeStyle="light">{copy("You", "أنت")}</Badge>}</li>)}
      </ul>
      <Button size="sm" variant="outline" disabled={added} onClick={() => setAdded(true)}>{added ? <CheckIcon aria-hidden="true" /> : <PlusIcon aria-hidden="true" />}{copy(added ? "Demo member added" : "Add demo member", added ? "أُضيف العضو التجريبي" : "إضافة عضو تجريبي")}</Button>
      <p className="landing-demo-status" role="status">{copy(added ? "Sami joined this preview." : "A little team. Big ideas.", added ? "انضم سامي إلى هذه المعاينة." : "فريق صغير. أفكار كبيرة.")}</p>
    </article>
  )
}

export function NotificationsCard({ arabic }: CardProps) {
  const [preferences, setPreferences] = React.useState([true, false, true])
  const copy = (en: string, ar: string) => arabic ? ar : en
  const options = [
    { label: copy("Project updates", "تحديثات المشاريع"), description: copy("Milestones and little wins", "الإنجازات والخطوات الجديدة") },
    { label: copy("Weekly digest", "الملخص الأسبوعي"), description: copy("Everything in one quiet email", "كل المستجدات في رسالة واحدة") },
    { label: copy("Team mentions", "إشارات الفريق"), description: copy("When someone needs your eye", "عندما يحتاج أحد إلى رأيك") },
  ]
  const enabled = new Intl.NumberFormat(arabic ? "ar-AE" : "en-US").format(preferences.filter(Boolean).length)

  return (
    <article className="landing-card landing-notifications-card" dir={arabic ? "rtl" : "ltr"}>
      <div className="landing-card-heading"><span className="landing-card-icon"><BellIcon aria-hidden="true" /></span><Badge color="neutral" badgeStyle="outline">{copy("Preferences", "التفضيلات")}</Badge></div>
      <h2>{copy("Stay in the loop", "ابقَ على اطلاع")}</h2>
      <p className="landing-card-description">{copy("A little less noise. A little more focus.", "ضجيج أقل. تركيز أكثر.")}</p>
      <div className="landing-preference-list">{options.map((option, index) => <ToggleField key={index} label={option.label} description={option.description} controlPosition="end" size="sm" checked={preferences[index]} onCheckedChange={(checked) => setPreferences((current) => current.map((value, position) => position === index ? checked : value))} />)}</div>
      <p className="landing-demo-status" role="status">{copy(`${enabled} enabled · preview settings only`, `${enabled} مفعّلة · إعدادات المعاينة فقط`)}</p>
    </article>
  )
}

export function EventCard({ arabic }: CardProps) {
  const [day, setDay] = React.useState(2)
  const [time, setTime] = React.useState(1)
  const [booked, setBooked] = React.useState(false)
  const copy = (en: string, ar: string) => arabic ? ar : en
  const days = arabic ? ["إثن", "ثلا", "أرب", "خمي", "جمع", "سبت", "أحد"] : ["M", "T", "W", "T", "F", "S", "S"]
  const fullDays = arabic ? ["الإثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة", "السبت", "الأحد"] : ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"]
  const times = arabic ? ["١٠:٠٠", "١١:٣٠", "١٤:٠٠"] : ["10:00", "11:30", "14:00"]
  const number = new Intl.NumberFormat(arabic ? "ar-AE" : "en-US")

  return (
    <article className="landing-card landing-event-card" dir={arabic ? "rtl" : "ltr"}>
      <div className="landing-card-heading"><span className="landing-card-icon"><CalendarDaysIcon aria-hidden="true" /></span><Badge color="neutral" badgeStyle="light">{copy("30 min", "٣٠ دقيقة")}</Badge></div>
      <h2>{copy("Make time for ideas", "وقت للأفكار")}</h2>
      <p className="landing-card-description">{copy("Design catch-up · October 2026", "لقاء التصميم · أكتوبر ٢٠٢٦")}</p>
      <div className="landing-day-picker" role="group" aria-label={copy("Choose a day", "اختر يوماً")}>
        {days.map((label, index) => <Button key={index} size="sm" variant={day === index ? "default" : "ghost"} aria-pressed={day === index} aria-label={`${fullDays[index]} ${number.format(12 + index)}`} onClick={() => { setDay(index); setBooked(false) }}><span>{label}</span><strong>{number.format(12 + index)}</strong></Button>)}
      </div>
      <div className="landing-time-picker" role="group" aria-label={copy("Choose a time, Dubai time", "اختر موعداً بتوقيت دبي")}>
        {times.map((label, index) => <Button key={index} size="sm" variant={time === index ? "soft" : "outline"} aria-pressed={time === index} onClick={() => { setTime(index); setBooked(false) }}>{label}</Button>)}
      </div>
      <Button size="sm" onClick={() => setBooked(true)}>{booked && <CheckIcon aria-hidden="true" />}{copy(booked ? "Preview confirmed" : "Preview booking", booked ? "تم تأكيد المعاينة" : "معاينة الحجز")}</Button>
      <p className="landing-booking-status landing-demo-status" role="status">{booked ? copy(`${fullDays[day]}, Oct ${12 + day} at ${times[time]} · demo only`, `${fullDays[day]}، ${number.format(12 + day)} أكتوبر، ${times[time]} · تجريبي فقط`) : copy("Dubai time · demo calendar", "بتوقيت دبي · تقويم تجريبي")}</p>
    </article>
  )
}

export function ActivityCard({ arabic }: CardProps) {
  const copy = (en: string, ar: string) => arabic ? ar : en
  const items = [
    { icon: SparklesIcon, title: copy("A fresh start", "بداية جديدة"), description: copy("Noura published the brand kit", "نشرت نورة دليل الهوية"), time: copy("10 minutes ago", "منذ ١٠ دقائق") },
    { icon: MessageSquareIcon, title: copy("Good things to say", "أفكار تستحق المشاركة"), description: copy("Omar left feedback on your draft", "أضاف عمر ملاحظاته على المسودة"), time: copy("45 minutes ago", "منذ ٤٥ دقيقة") },
    { icon: FolderIcon, title: copy("All in one place", "كل شيء في مكان واحد"), description: copy("Maya organized the project files", "رتّبت مايا ملفات المشروع"), time: copy("2 hours ago", "منذ ساعتين") },
  ]

  return (
    <article className="landing-card landing-activity-card" dir={arabic ? "rtl" : "ltr"}>
      <div className="landing-card-heading"><div><p className="landing-card-eyebrow">{copy("THE LITTLE MOMENTS", "التفاصيل الصغيرة")}</p><h2>{copy("Around the studio", "في الاستوديو")}</h2></div><Badge color="green" badgeStyle="light">{copy("Today", "اليوم")}</Badge></div>
      <ol className="landing-activity-list">{items.map((item, index) => <li key={index}><span className="landing-activity-dot"><item.icon aria-hidden="true" /></span><div><strong>{item.title}</strong><p>{item.description}</p><span className="landing-activity-time">{item.time}</span></div></li>)}</ol>
      <div className="landing-card-footer"><span>{copy("A sample of a good day's work", "لمحة توضيحية عن يوم عمل جميل")}</span></div>
    </article>
  )
}

export function StorageCard({ arabic }: CardProps) {
  const [cleaned, setCleaned] = React.useState(false)
  const copy = (en: string, ar: string) => arabic ? ar : en
  const number = new Intl.NumberFormat(arabic ? "ar-AE" : "en-US", { maximumFractionDigits: 1 })
  const categories = [
    { label: copy("Design files", "ملفات التصميم"), value: 4.8 },
    { label: copy("Images & assets", "الصور والموارد"), value: 2.4 },
    { label: copy("Cache", "الذاكرة المؤقتة"), value: cleaned ? 0 : 1.2 },
  ]
  const total = categories.reduce((sum, category) => sum + category.value, 0)
  const size = (value: number) => `${number.format(value)} ${copy("GB", "غيغابايت")}`

  return (
    <article className="landing-card landing-storage-card" dir={arabic ? "rtl" : "ltr"}>
      <div className="landing-card-heading"><div><p className="landing-card-eyebrow">{copy("ROOM TO CREATE", "مساحة للإبداع")}</p><h2>{copy("Your cloud, organized", "سحابتك مرتّبة")}</h2></div><span className="landing-card-icon"><HardDriveIcon aria-hidden="true" /></span></div>
      <div className="landing-storage-summary"><strong>{size(total)}</strong><span>{copy(`of ${size(20)} used`, `مستخدمة من ${size(20)}`)}</span></div>
      <div className="landing-storage-categories">{categories.map((category, index) => <div key={index} data-category={index}><div className="landing-storage-label"><span>{category.label}</span><strong>{size(category.value)}</strong></div><Progress value={category.value} max={20} size="sm" labelPosition="none" aria-label={category.label} getValueLabel={(value) => size(value)} /></div>)}</div>
      <Button size="sm" variant="outline" disabled={cleaned} onClick={() => setCleaned(true)}>{cleaned ? <CheckIcon aria-hidden="true" /> : <SparklesIcon aria-hidden="true" />}{copy(cleaned ? "Cache cleared" : "Clean demo cache", cleaned ? "أُفرغت الذاكرة المؤقتة" : "تنظيف الذاكرة التجريبية")}</Button>
      <p className="landing-demo-status" role="status">{copy(cleaned ? `${size(1.2)} freed in this preview` : "Illustrative storage · local demo", cleaned ? `تم توفير ${size(1.2)} في المعاينة` : "مساحة توضيحية · تجربة محلية")}</p>
    </article>
  )
}
