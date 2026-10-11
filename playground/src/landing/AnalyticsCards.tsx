import * as React from "react"
import { ArrowUpRight, BarChart3, Globe2, Activity } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { DataChart } from "@/components/ui/data-chart"
import type { ChartSpec } from "@/components/ui/chart-options"
import { SegmentedControl, SegmentedControlItem } from "@/components/ui/segmented-control"

type Props = { arabic: boolean }

export function SalesCard({ arabic }: Props) {
  const [channel, setChannel] = React.useState("all")
  const t = (en: string, ar: string) => arabic ? ar : en
  const spec = React.useMemo<ChartSpec>(() => ({
    family: "bar", variant: "gradient", legend: false,
    data: [32, 48, 39, 64, 53, 82, 71].map((sales, i) => ({ name: (arabic ? ["إثنين", "ثلاثاء", "أربعاء", "خميس", "جمعة", "سبت", "أحد"] : ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"])[i], sales: channel === "all" ? sales : Math.round(sales * .62) })),
    series: [{ key: "sales", label: arabic ? "الطلبات" : "Orders" }],
  }), [arabic, channel])
  const total = spec.data.reduce((sum, row) => sum + Number(row.sales), 0)
  return <article className="landing-card landing-sales" dir={arabic ? "rtl" : "ltr"}>
    <div className="landing-card-heading"><span className="landing-card-icon"><BarChart3 aria-hidden="true" /></span><Badge color="green" badgeStyle="light">{t("This week", "هذا الأسبوع")}</Badge></div>
    <h2>{t("Good things are growing", "نمو يستحق المتابعة")}</h2><p className="landing-card-description">{t("A little momentum, every day.", "خطوة إلى الأمام، كل يوم.")}</p>
    <div className="landing-metric"><strong>{total}</strong><span>{t("orders this week", "طلباً هذا الأسبوع")}</span></div>
    <DataChart spec={spec} className="landing-mini-chart" label={t("Weekly orders", "الطلبات الأسبوعية")} description={t("Illustrative orders per day.", "طلبات يومية توضيحية.")} />
    <SegmentedControl density="compact" aria-label={t("Sales channel", "قناة المبيعات")} value={channel} onValueChange={value => { if (value === "all" || value === "online") setChannel(value) }}><SegmentedControlItem value="all">{t("All channels", "كل القنوات")}</SegmentedControlItem><SegmentedControlItem value="online">{t("Online", "عبر الإنترنت")}</SegmentedControlItem></SegmentedControl>
  </article>
}

export function AudienceCard({ arabic }: Props) {
  const t = (en: string, ar: string) => arabic ? ar : en
  const labels = arabic ? ["مباشر", "بحث", "إحالات"] : ["Direct", "Search", "Referral"]
  const spec: ChartSpec = { family: "pie", variant: "donut", legend: false, labels: "none", data: [48, 32, 20].map((value, i) => ({ name: labels[i], value })), series: [{ key: "value", label: t("Audience", "الجمهور") }] }
  return <article className="landing-card landing-audience" dir={arabic ? "rtl" : "ltr"}>
    <div className="landing-card-heading"><h2>{t("Find your people", "تعرّف على جمهورك")}</h2><Globe2 aria-hidden="true" /></div><p className="landing-card-description">{t("Where your visitors come from", "من أين يأتي زوارك")}</p>
    <div className="landing-donut"><DataChart spec={spec} className="landing-donut-chart" label={t("Traffic sources", "مصادر الزيارات")} description={t("Direct 48%, search 32%, referral 20%.", "مباشر ٤٨٪، بحث ٣٢٪، إحالات ٢٠٪.")} /><div className="landing-donut-center"><strong>12.8k</strong><span>{t("visitors", "زائر")}</span></div></div>
    <div className="landing-source-list">{labels.map((label, i) => <div key={i}><i className={`landing-swatch-${i}`} aria-hidden="true" /><span>{label}</span><strong>{[48,32,20][i]}%</strong></div>)}</div>
  </article>
}

export function PerformanceCard({ arabic }: Props) {
  const t = (en: string, ar: string) => arabic ? ar : en
  const spec: ChartSpec = { family: "line", curve: "smooth", legend: false, data: [240,190,218,155,172,130,142,118].map((value,i) => ({name:`${9+i}:00`,value})), series: [{key:"value",label:t("Response time", "زمن الاستجابة"),dots:false}] }
  return <article className="landing-card landing-performance" dir={arabic ? "rtl" : "ltr"}>
    <div className="landing-card-heading"><span className="landing-card-icon"><Activity aria-hidden="true" /></span><Badge color="green" badgeStyle="light">{t("Healthy", "مستقر")}</Badge></div><h2>{t("Every millisecond matters", "كل جزء من الثانية مهم")}</h2>
    <div className="landing-metric"><strong>118<small> {t("ms", "مللي ثانية")}</small></strong><span><ArrowUpRight aria-hidden="true" />{t("Faster by 24%", "أسرع بنسبة ٢٤٪")}</span></div>
    <DataChart spec={spec} className="landing-mini-chart" label={t("Response time over the day", "زمن الاستجابة خلال اليوم")} description={t("Illustrative performance data in milliseconds.", "بيانات أداء توضيحية بالمللي ثانية.")} />
    <div className="landing-card-footer"><span>{t("API response time", "استجابة واجهة البرمجة")}</span><span>{t("Demo metrics", "مقاييس تجريبية")}</span></div>
  </article>
}
