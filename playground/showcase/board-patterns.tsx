import * as React from "react"
import { ArrowOutward, SouthEast } from "@nine-thirty-five/material-symbols-react/rounded/500"

import { Table, type TableColumn, type TableRowBase } from "@/banban-components/Table"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { CheckboxField } from "@/components/ui/checkbox"
import type { ChartSpec } from "@/components/ui/chart-options"
import { Divider } from "@/components/ui/divider"
import { Input } from "@/components/ui/input"
import { SegmentedControl, SegmentedControlItem } from "@/components/ui/segmented-control"
import { SkeletonText } from "@/components/ui/skeleton"
import { ToggleField } from "@/components/ui/toggle"
import { useLanguage } from "@/landing/widget"
import { castMember } from "@/lib/portraits"
import { cn } from "@/lib/utils"
import { BoardCard, BoardSection } from "./board-foundations"

const Chart = React.lazy(() => import("@/components/ui/data-chart").then((module) => ({ default: module.DataChart })))

const muted = "bh-text-body-sm-regular text-[var(--bh-content-muted)]"
const inset = "p-[var(--bh-space-5xl-24)]"

function Title({ title, note, aside }: { title: string; note?: string; aside?: React.ReactNode }) {
  return (
    <div className="flex flex-wrap items-start justify-between gap-3">
      <div className="min-w-0">
        <h3 className="bh-text-heading-xs-semibold text-[var(--bh-content-default)]">{title}</h3>
        {note && <p className={muted}>{note}</p>}
      </div>
      {aside}
    </div>
  )
}

function SignIn() {
  const { t, dir } = useLanguage()
  const title = t("Back to your bookshelf", "عودة إلى مكتبتك")
  return (
    <BoardCard aria-label={title} dir={dir} className={inset}>
      <form className="grid gap-[var(--bh-space-4xl-20)]" onSubmit={(event) => event.preventDefault()}>
        <div>
          <h3 className="bh-text-heading-sm-semibold text-[var(--bh-content-default)]">{title}</h3>
          <p className={muted}>{t("Your loans and holds are waiting.", "كتبك المستعارة والمحجوزة في انتظارك.")}</p>
        </div>
        <div className="grid gap-[var(--bh-space-3xl-16)]">
          <Input className="w-full" type="email" autoComplete="off" label={t("Email", "البريد الإلكتروني")} placeholder="name@example.com" />
          <Input className="w-full" type="password" autoComplete="off" label={t("Password", "كلمة المرور")} placeholder="••••••••" />
          <CheckboxField defaultChecked label={t("Keep me signed in", "تذكّرني")} />
        </div>
        <div className="grid justify-items-center gap-[var(--bh-space-xl-12)]">
          <Button type="submit" className="w-full" size="lg">{t("Sign in", "تسجيل الدخول")}</Button>
          <Button type="button" inline variant="link">{t("Email me a link instead", "أرسل لي رابطًا بالبريد")}</Button>
        </div>
      </form>
    </BoardCard>
  )
}

function Privacy() {
  const { t, dir } = useLanguage()
  const [saved, setSaved] = React.useState(false)
  const title = t("Who can find you", "من يمكنه العثور عليك")
  return (
    <BoardCard aria-label={title} dir={dir} className={cn(inset, "gap-[var(--bh-space-4xl-20)]")}>
      <Title title={title} note={t("Change this whenever you like.", "غيّر هذا متى شئت.")} />
      <div className="grid gap-[var(--bh-space-3xl-16)]" onClick={() => setSaved(false)}>
        <ToggleField controlPosition="end" defaultChecked label={t("Show my name", "إظهار اسمي")} description={t("To people you have messaged", "لمن راسلتهم من قبل")} />
        <ToggleField controlPosition="end" label={t("Show my city", "إظهار مدينتي")} description={t("Never your street", "دون إظهار الشارع")} />
        <ToggleField controlPosition="end" defaultChecked label={t("Read receipts", "إشعارات القراءة")} />
      </div>
      <Divider decorative className="w-full" />
      <div className="flex items-center justify-between gap-3">
        <span role="status" className={muted}>{saved ? t("Saved", "تم الحفظ") : ""}</span>
        <Button size="md" onClick={() => setSaved(true)}>{t("Save", "حفظ")}</Button>
      </div>
    </BoardCard>
  )
}

function Stats() {
  const { t, n, dir } = useLanguage()
  const stats = [
    { name: t("Orders", "الطلبات"), value: n(318), change: 12, good: true },
    { name: t("Sales", "المبيعات"), value: t("EGP 21.6K", "٢١٫٦ ألف ج.م"), change: 8, good: true },
    { name: t("Visitors", "الزوّار"), value: n(421), change: 3, good: false },
  ]
  return (
    <div dir={dir} className="grid gap-[var(--bh-space-3xl-16)] sm:grid-cols-3">
      {stats.map((stat) => (
        <BoardCard key={stat.name} aria-label={stat.name} className="gap-[var(--bh-space-md-8)] p-[var(--bh-space-4xl-20)]">
          <span className={muted}>{stat.name}</span>
          <div className="grid justify-items-start gap-[var(--bh-space-xs-4)]">
            <strong className="bh-text-heading-lg-semibold whitespace-nowrap text-[var(--bh-content-default)] tabular-nums">{stat.value}</strong>
            <span className="bh-text-body-xs-regular flex items-center gap-2 text-[var(--bh-content-muted)]">
              <Badge size="xs" type="leading-icon" color={stat.good ? "green" : "danger"}>
                {stat.good ? <ArrowOutward aria-hidden data-rtl-flip="true" /> : <SouthEast aria-hidden data-rtl-flip="true" />}{`${n(stat.change)}%`}
              </Badge>
              {t("this week", "هذا الأسبوع")}
            </span>
          </div>
        </BoardCard>
      ))}
    </div>
  )
}

const visits = {
  week: [42, 51, 38, 64, 58, 91, 77],
  month: [310, 356, 421, 398],
}

function Visits() {
  const { t, n, dir } = useLanguage()
  const [period, setPeriod] = React.useState<keyof typeof visits>("week")
  const names = period === "week"
    ? [t("Sat", "السبت"), t("Sun", "الأحد"), t("Mon", "الاثنين"), t("Tue", "الثلاثاء"), t("Wed", "الأربعاء"), t("Thu", "الخميس"), t("Fri", "الجمعة")]
    : [1, 2, 3, 4].map((week) => t(`Week ${week}`, `الأسبوع ${n(week)}`))
  const title = t("Visitors at the bookshop", "زوّار المكتبة")
  const spec: ChartSpec = {
    family: "area", categoryKey: "name", curve: "smooth", variant: "gradient", legend: false,
    data: visits[period].map((visitors, index) => ({ name: names[index], visitors })),
    series: [{ key: "visitors", label: t("Visitors", "الزوّار"), colorIndex: 0 }],
  }
  return (
    <BoardCard aria-label={title} dir={dir} className={cn(inset, "gap-[var(--bh-space-3xl-16)]")}>
      <Title
        title={title} note={t("Thursday nights are the busiest", "ليالي الخميس هي الأكثر ازدحامًا")}
        aside={
          <SegmentedControl aria-label={t("Period", "الفترة")} density="compact" value={period} onValueChange={(value) => { if (value === "week" || value === "month") setPeriod(value) }}>
            <SegmentedControlItem value="week">{t("Week", "أسبوع")}</SegmentedControlItem>
            <SegmentedControlItem value="month">{t("Month", "شهر")}</SegmentedControlItem>
          </SegmentedControl>
        }
      />
      <React.Suspense fallback={<div className="h-52"><SkeletonText lineCount={3} /></div>}>
        <Chart className="h-52" spec={spec} label={title} />
      </React.Suspense>
    </BoardCard>
  )
}

type Order = TableRowBase & { customer: string; item: [string, string]; total: number; stage: "ready" | "packing" | "late" }

const orders: Order[] = [
  { id: "1", customer: "Menna Hassan", item: ["Two novels", "روايتان"], total: 340, stage: "ready" },
  { id: "2", customer: "Seif Mahmoud", item: ["Desk lamp", "مصباح مكتب"], total: 520, stage: "packing" },
  { id: "3", customer: "Laila Mansour", item: ["Watercolor set", "ألوان مائية"], total: 275, stage: "late" },
  { id: "4", customer: "Naguib Fawzy", item: ["City map", "خريطة المدينة"], total: 90, stage: "ready" },
]

function Orders() {
  const { t, dir, egp } = useLanguage()
  const title = t("Orders to hand over", "طلبات للتسليم")
  const states = {
    ready: { label: t("Ready", "جاهز"), tone: "success" }, packing: { label: t("Packing", "قيد التغليف"), tone: "blue" }, late: { label: t("Late", "متأخر"), tone: "danger" },
  } as const
  const columns: TableColumn<Order>[] = [
    {
      id: "customer", header: t("Customer", "العميل"), minWidth: 180,
      item: (order) => {
        const person = castMember(order.customer)!
        return { type: "avatarText", name: t(person.name, person.nameAr), src: person.portrait }
      },
    },
    { id: "item", header: t("Item", "المنتج"), minWidth: 130, item: (order) => ({ type: "text", value: t(...order.item), tone: "subtle" }) },
    { id: "state", header: t("Status", "الحالة"), minWidth: 110, item: (order) => ({ type: "badges", items: [{ ...states[order.stage], dot: true }] }) },
    { id: "total", header: t("Total", "الإجمالي"), minWidth: 100, align: "end", item: (order) => ({ type: "text", value: egp(order.total) }) },
  ]
  return (
    <BoardCard aria-label={title} dir={dir}>
      <div className="px-[var(--bh-space-5xl-24)] pt-[var(--bh-space-5xl-24)] pb-[var(--bh-space-3xl-16)]">
        <Title title={title} aside={<Button size="sm" variant="outline">{t("Print labels", "اطبع الملصقات")}</Button>} />
      </div>
      <Table columns={columns} rows={orders} dir={dir} framed={false} minWidth={520} />
    </BoardCard>
  )
}

export const PatternsSection = React.memo(function PatternsSection() {
  return (
    <BoardSection id="patterns" title="Patterns" description="Parts working together, the way they do on a real screen.">
      <div className="grid items-start gap-[var(--bh-space-5xl-24)] xl:grid-cols-[minmax(0,4fr)_minmax(0,7fr)]">
        <div className="grid min-w-0 gap-[var(--bh-space-5xl-24)]"><SignIn /><Privacy /></div>
        <div className="grid min-w-0 gap-[var(--bh-space-5xl-24)]"><Stats /><Visits /><Orders /></div>
      </div>
    </BoardSection>
  )
})
