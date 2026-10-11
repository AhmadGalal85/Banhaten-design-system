import * as React from "react"
import { ArrowUpRightIcon, CheckIcon, CreditCardIcon, LayersIcon, SendIcon } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { DataChart } from "@/components/ui/data-chart"
import type { ChartSpec } from "@/components/ui/chart-options"
import { Input } from "@/components/ui/input"
import { Progress } from "@/components/ui/progress"
import { SegmentedControl, SegmentedControlItem } from "@/components/ui/segmented-control"
import { AudienceCard, PerformanceCard, SalesCard } from "./AnalyticsCards"
import { ActivityCard, EventCard, NotificationsCard, StorageCard, TeamCard } from "./WorkspaceCards"
import { ButtonsCard, MessageCard, PlanCard, PreferencesCard, ProfileCard } from "./ComponentCards"

type ShowcaseProps = { arabic: boolean }
type Period = "week" | "month"

const revenue = {
  week: [1650, 2100, 1880, 2740, 2320, 3180, 3570],
  month: [8240, 11620, 10480, 14860],
}
const previous = { week: [1420, 1760, 1660, 2320, 2110, 2870, 2940], month: [7620, 9870, 9460, 11940] }

export function Showcase({ arabic }: ShowcaseProps) {
  return (
    <div className="landing-showcase">
      <RevenueCard arabic={arabic} />
      <ProfileCard arabic={arabic} />
      <NotificationsCard arabic={arabic} />
      <ButtonsCard arabic={arabic} />
      <ProjectCard arabic={arabic} />
      <AudienceCard arabic={arabic} />
      <TeamCard arabic={arabic} />
      <PreferencesCard arabic={arabic} />
      <PaymentCard arabic={arabic} />
      <EventCard arabic={arabic} />
      <SalesCard arabic={arabic} />
      <MessageCard arabic={arabic} />
      <PlanCard arabic={arabic} />
      <PerformanceCard arabic={arabic} />
      <StorageCard arabic={arabic} />
      <ActivityCard arabic={arabic} />
    </div>
  )
}

function RevenueCard({ arabic }: ShowcaseProps) {
  const [period, setPeriod] = React.useState<Period>("week")
  const copy = (english: string, translation: string) => arabic ? translation : english
  const format = new Intl.NumberFormat(arabic ? "ar-AE" : "en-US", {
    style: "currency", currency: "USD", maximumFractionDigits: 0,
  })
  const total = revenue[period].reduce((sum, value) => sum + value, 0)
  const baseline = previous[period].reduce((sum, value) => sum + value, 0)
  const growth = new Intl.NumberFormat(arabic ? "ar-AE" : "en-US", {
    style: "percent", maximumFractionDigits: 1,
  }).format(total / baseline - 1)
  const spec = React.useMemo<ChartSpec>(() => {
    const labels = period === "week"
      ? arabic ? ["إثنين", "ثلاثاء", "أربعاء", "خميس", "جمعة", "سبت", "أحد"] : ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]
      : arabic ? ["الأسبوع ١", "الأسبوع ٢", "الأسبوع ٣", "الأسبوع ٤"] : ["Week 1", "Week 2", "Week 3", "Week 4"]
    return {
      family: "area", curve: "smooth", variant: "gradient", legend: false,
      data: revenue[period].map((value, index) => ({ name: labels[index], revenue: value })),
      series: [{ key: "revenue", label: arabic ? "الإيرادات" : "Revenue", colorIndex: 0 }],
    }
  }, [arabic, period])

  return (
    <article className="landing-card landing-revenue" dir={arabic ? "rtl" : "ltr"}>
      <div className="landing-card-heading">
        <div><p className="landing-card-eyebrow">{copy("YOUR BUSINESS, AT A GLANCE", "أعمالك في لمحة")}</p><h2>{copy("Revenue overview", "نظرة على الإيرادات")}</h2></div>
        <SegmentedControl aria-label={copy("Revenue period", "فترة الإيرادات")} density="compact" value={period}
          onValueChange={(value) => { if (value === "week" || value === "month") setPeriod(value) }}>
          <SegmentedControlItem value="week">{copy("Week", "أسبوع")}</SegmentedControlItem>
          <SegmentedControlItem value="month">{copy("Month", "شهر")}</SegmentedControlItem>
        </SegmentedControl>
      </div>
      <div className="landing-revenue-summary" aria-live="polite">
        <strong className="landing-revenue-total">{format.format(total)}</strong>
        <div className="landing-revenue-trend"><Badge color="green" badgeStyle="light" type="leading-icon"><ArrowUpRightIcon aria-hidden="true" />{growth}</Badge><span>{copy("vs. previous period", "مقارنة بالفترة السابقة")}</span></div>
      </div>
      <DataChart className="landing-revenue-chart" spec={spec} label={copy("Revenue trend", "اتجاه الإيرادات")}
        description={copy(`Illustrative ${period} revenue totals ${format.format(total)}.`, `إجمالي الإيرادات التوضيحية ${format.format(total)} خلال ${period === "week" ? "الأسبوع" : "الشهر"}.`)} />
      <div className="landing-card-footer"><span className="landing-chart-legend"><i aria-hidden="true" />{copy("Revenue", "الإيرادات")}</span><span>{copy("Illustrative data", "بيانات توضيحية")}</span></div>
    </article>
  )
}

function ProjectCard({ arabic }: ShowcaseProps) {
  const [checked, setChecked] = React.useState([true, false, false])
  const taskId = React.useId()
  const copy = (english: string, translation: string) => arabic ? translation : english
  const tasks = arabic ? ["تحديد الهوية البصرية", "تصميم المكونات", "مشاركة النموذج الأولي"] : ["Define the visual identity", "Design the components", "Share the prototype"]
  const complete = checked.filter(Boolean).length
  const count = new Intl.NumberFormat(arabic ? "ar-AE" : "en-US").format(complete)
  const total = new Intl.NumberFormat(arabic ? "ar-AE" : "en-US").format(tasks.length)

  return (
    <article className="landing-card landing-project" dir={arabic ? "rtl" : "ltr"}>
      <div className="landing-card-heading">
        <span className="landing-card-icon"><LayersIcon aria-hidden="true" /></span>
        <Badge color="neutral" badgeStyle="outline">{copy("In progress", "قيد التنفيذ")}</Badge>
      </div>
      <h2>{copy("Studio workspace", "مساحة عمل الاستوديو")}</h2>
      <p className="landing-card-description">{copy("Small steps. Beautiful things.", "خطوات صغيرة. نتائج جميلة.")}</p>
      <ul className="landing-task-list">
        {tasks.map((task, index) => (
          <li key={index} data-complete={checked[index]}>
            <Checkbox id={`${taskId}-${index}`} checked={checked[index]}
              onCheckedChange={(value) => setChecked((current) => current.map((item, position) => position === index ? value === true : item))} />
            <label htmlFor={`${taskId}-${index}`}>{task}</label>
          </li>
        ))}
      </ul>
      <div className="landing-project-progress">
        <div aria-live="polite"><span>{copy("Project progress", "تقدم المشروع")}</span><strong>{copy(`${count} of ${total}`, `${count} من ${total}`)}</strong></div>
        <Progress aria-label={copy("Project progress", "تقدم المشروع")} labelPosition="none" size="sm" value={complete} max={tasks.length} />
      </div>
      <div className="landing-card-footer"><span className="landing-team-avatars" aria-hidden="true"><i>{arabic ? "ن" : "N"}</i><i>{arabic ? "ع" : "A"}</i><i>{arabic ? "م" : "M"}</i></span><span>{copy("Better, together", "معاً نصنع الأفضل")}</span></div>
    </article>
  )
}

function PaymentCard({ arabic }: ShowcaseProps) {
  const [email, setEmail] = React.useState("")
  const [state, setState] = React.useState<"idle" | "invalid" | "ready">("idle")
  const emailRef = React.useRef<HTMLInputElement>(null)
  const previewId = React.useId()
  const copy = (english: string, translation: string) => arabic ? translation : english
  const amount = new Intl.NumberFormat(arabic ? "ar-AE" : "en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(2400)

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!emailRef.current?.validity.valid) {
      setState("invalid")
      emailRef.current?.focus()
      return
    }
    setState("ready")
  }

  return (
    <article className="landing-card landing-payment" dir={arabic ? "rtl" : "ltr"}>
      <div className="landing-card-heading"><span className="landing-card-icon"><CreditCardIcon aria-hidden="true" /></span><Badge color="neutral" badgeStyle="light">{copy("Demo", "تجريبي")}</Badge></div>
      <h2>{copy("Good work. Paid.", "عمل مميز. أجر مستحق.")}</h2>
      <p className="landing-card-description">{copy("Your next invoice, beautifully simple.", "فاتورتك القادمة، ببساطة جميلة.")}</p>
      <div className="landing-invoice-amount"><span>{copy("Design services", "خدمات التصميم")}</span><strong>{amount}</strong></div>
      <form className="landing-payment-form" noValidate onSubmit={submit}>
        <Input ref={emailRef} type="email" required autoComplete="email" label={copy("Recipient email", "بريد المستلم")}
          placeholder={copy("name@example.com", "البريد الإلكتروني")}
          value={email} state={state === "invalid" ? "error" : "default"}
          errorMessage={<span role="alert">{copy("Enter a valid email address.", "أدخل بريداً إلكترونياً صحيحاً.")}</span>} hasHelperText={state === "invalid"}
          onChange={(event) => { setEmail(event.target.value); setState("idle") }} />
        <Button type="submit" className="landing-invoice-button">
          {state === "ready" ? <CheckIcon aria-hidden="true" /> : <SendIcon aria-hidden="true" />}
          {state === "ready" ? copy("Preview ready", "المعاينة جاهزة") : copy("Preview invoice", "معاينة الفاتورة")}
        </Button>
        <p className="landing-payment-status" role="status">{state === "ready" ? copy("Invoice preview created.", "تم إنشاء معاينة الفاتورة.") : copy("Try it with any example email.", "جرّبها بأي بريد إلكتروني تجريبي.")}</p>
      </form>
      {state === "ready" && (
        <section className="landing-invoice-preview" aria-labelledby={previewId}>
          <h3 id={previewId}>{copy("Invoice preview", "معاينة الفاتورة")}</h3>
          <dl>
            <div><dt>{copy("Recipient", "المستلم")}</dt><dd><bdi dir="ltr">{email.trim()}</bdi></dd></div>
            <div><dt>{copy("Service", "الخدمة")}</dt><dd>{copy("Design services", "خدمات التصميم")}</dd></div>
            <div><dt>{copy("Total", "الإجمالي")}</dt><dd><strong>{amount}</strong></dd></div>
          </dl>
          <p>{copy("Demo only · nothing is sent", "عرض تجريبي فقط · لا يتم إرسال أي شيء")}</p>
        </section>
      )}
    </article>
  )
}
