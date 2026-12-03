import * as React from "react"
import {
  AccountBalanceWallet as AccountBalanceWalletIcon,
  ArrowOutward as ArrowOutwardIcon,
  Check as CheckIcon,
  Crown as CrownIcon,
  Receipt as ReceiptIcon,
} from "@nine-thirty-five/material-symbols-react/rounded/500"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { DataChart } from "@/components/ui/data-chart"
import type { ChartSpec } from "@/components/ui/chart-options"
import { Input } from "@/components/ui/input"
import { SegmentedControl, SegmentedControlItem } from "@/components/ui/segmented-control"
import { DemoStatus, Section, useLanguage, Widget, WidgetFooter } from "./widget"

export function MoneySection() {
  const { t } = useLanguage()
  return (
    <Section id="money" title={t("Money and insight", "المال والمؤشرات")} description={t("Payroll, expenses and plans, in Egyptian pounds.", "الرواتب والمصروفات والخطط، بالجنيه المصري.")}>
      <PayrollWidget />
      <ExpenseWidget />
      <PlanWidget />
    </Section>
  )
}

const payroll = {
  month: { current: [3180, 3420, 3650, 3510, 4100, 4520], previous: [2960, 3050, 3220, 3300, 4020, 4310] },
  quarter: { current: [9050, 10200, 10580, 12130], previous: [8420, 9510, 10030, 11630] },
}

export function PayrollWidget() {
  const { t, egp, locale } = useLanguage()
  const [period, setPeriod] = React.useState<"month" | "quarter">("month")
  const series = payroll[period]
  const latest = series.current[series.current.length - 1] * 1000
  const before = series.previous[series.previous.length - 1] * 1000
  const growth = new Intl.NumberFormat(locale, { style: "percent", maximumFractionDigits: 1 }).format(latest / before - 1)
  const labels = period === "month"
    ? [t("Jun", "يونيو"), t("Jul", "يوليو"), t("Aug", "أغسطس"), t("Sep", "سبتمبر"), t("Oct", "أكتوبر"), t("Nov", "نوفمبر")]
    : [t("Q1", "ر١"), t("Q2", "ر٢"), t("Q3", "ر٣"), t("Q4", "ر٤")]
  const spec: ChartSpec = {
    family: "area", curve: "smooth", variant: "gradient", legend: false,
    data: series.current.map((value, index) => ({ name: labels[index], current: value * 1000 })),
    series: [{ key: "current", label: t("Gross payroll", "إجمالي الرواتب"), colorIndex: 0 }],
  }

  return (
    <Widget
      icon={AccountBalanceWalletIcon}
      hue="purple"
      title={t("Payroll", "الرواتب")}
      description={t("Gross pay, all departments", "إجمالي الأجور لكل الأقسام")}
      className="md:col-span-2"
      aside={
        <SegmentedControl aria-label={t("Payroll period", "فترة الرواتب")} density="compact" value={period} onValueChange={(value) => { if (value === "month" || value === "quarter") setPeriod(value) }}>
          <SegmentedControlItem value="month">{t("Monthly", "شهري")}</SegmentedControlItem>
          <SegmentedControlItem value="quarter">{t("Quarterly", "ربع سنوي")}</SegmentedControlItem>
        </SegmentedControl>
      }
    >
      <div className="flex flex-wrap items-end gap-x-[var(--bh-space-xl-12)] gap-y-[var(--bh-space-xs-4)]" aria-live="polite">
        <strong className="bh-text-heading-xl-medium tabular-nums text-[var(--bh-content-default)]">{egp(latest)}</strong>
        <span className="flex items-center gap-[var(--bh-space-md-8)] pb-[var(--bh-space-xs-4)] bh-text-body-sm-regular text-[var(--bh-content-muted)]">
          <Badge color="green" badgeStyle="light" type="leading-icon" size="xs"><ArrowOutwardIcon aria-hidden="true" data-rtl-flip="true" />{growth}</Badge>
          {period === "month" ? t("vs. November last year", "مقارنة بنوفمبر الماضي") : t("vs. Q4 last year", "مقارنة بالربع الرابع الماضي")}
        </span>
      </div>
      <DataChart spec={spec} className="h-[200px]" label={t("Payroll trend", "اتجاه الرواتب")} description={t("Illustrative gross payroll in Egyptian pounds. It grows as the company hires.", "رواتب توضيحية بالجنيه المصري، تنمو مع التوظيف.")} />
      <WidgetFooter>
        <span>{period === "month" ? t("Last 6 months", "آخر ٦ أشهر") : t("Last 4 quarters", "آخر ٤ أرباع")}</span>
        <span>{t("Illustrative data", "بيانات توضيحية")}</span>
      </WidgetFooter>
    </Widget>
  )
}

export function ExpenseWidget() {
  const { t, egp } = useLanguage()
  const [amount, setAmount] = React.useState("")
  const [category, setCategory] = React.useState("travel")
  const [state, setState] = React.useState<"idle" | "invalid" | "sent">("idle")
  const inputRef = React.useRef<HTMLInputElement>(null)
  const categories = { travel: t("Travel", "سفر"), meals: t("Meals", "وجبات"), gear: t("Equipment", "معدات") }

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const value = Number(amount)
    if (!amount || !Number.isFinite(value) || value <= 0) {
      setState("invalid")
      inputRef.current?.focus()
      return
    }
    setState("sent")
  }

  return (
    <Widget icon={ReceiptIcon} hue="rose" title={t("New expense", "مصروف جديد")} description={t("Claim it back in a minute.", "استرده خلال دقيقة.")}>
      <form noValidate onSubmit={submit} className="flex flex-1 flex-col gap-[var(--bh-space-3xl-16)]">
        <Input
          ref={inputRef}
          className="w-full"
          inputMode="decimal"
          label={t("Amount (EGP)", "المبلغ (جنيه)")}
          placeholder="0"
          value={amount}
          state={state === "invalid" ? "error" : "default"}
          hasHelperText={state === "invalid"}
          errorMessage={t("Enter an amount above zero.", "أدخل مبلغاً أكبر من صفر.")}
          onChange={(event) => { setAmount(event.target.value); setState("idle") }}
        />
        <div className="grid gap-[var(--bh-space-sm-6)]">
          <span className="bh-text-body-sm-medium text-[var(--bh-content-default)]">{t("Category", "الفئة")}</span>
          <SegmentedControl aria-label={t("Category", "الفئة")} density="compact" className="w-full" value={category} onValueChange={(value) => { if (typeof value === "string" && value) { setCategory(value); if (state === "sent") setState("idle") } }}>
            {Object.entries(categories).map(([value, label]) => <SegmentedControlItem key={value} value={value} className="flex-1">{label}</SegmentedControlItem>)}
          </SegmentedControl>
        </div>
        <div className="mt-auto grid gap-[var(--bh-space-md-8)]">
          <Button type="submit" variant={state === "sent" ? "outline" : "default"}>
            {state === "sent" && <CheckIcon aria-hidden="true" />}
            {state === "sent" ? t("Claim submitted", "تم إرسال المطالبة") : t("Submit claim", "إرسال المطالبة")}
          </Button>
          <DemoStatus className="text-center">
            {state === "sent"
              ? t(`${egp(Number(amount))} for ${categories[category as keyof typeof categories].toLowerCase()} · demo`, `${egp(Number(amount))} لفئة ${categories[category as keyof typeof categories]} · تجربة`)
              : t("Demo only · nothing is sent", "تجربة فقط · لا يُرسل شيء")}
          </DemoStatus>
        </div>
      </form>
    </Widget>
  )
}

export function PlanWidget() {
  const { t, egp } = useLanguage()
  const [billing, setBilling] = React.useState<"monthly" | "yearly">("yearly")
  const [chosen, setChosen] = React.useState(false)
  const price = billing === "monthly" ? 350 : 280
  const features = [
    t("Unlimited employees", "عدد غير محدود من الموظفين"),
    t("Egyptian tax and social insurance built in", "الضرائب والتأمينات الاجتماعية المصرية مدمجة"),
    t("Arabic and English, side by side", "العربية والإنجليزية جنباً إلى جنب"),
  ]

  return (
    <Widget
      icon={CrownIcon}
      hue="golden"
      title={t("Business plan", "خطة الأعمال")}
      description={t("For growing teams", "للفرق النامية")}
      aside={billing === "yearly" ? <Badge color="green" badgeStyle="light" size="xs">{t("Save 20%", "وفر ٢٠٪")}</Badge> : undefined}
    >
      <SegmentedControl aria-label={t("Billing cycle", "دورة الفوترة")} density="compact" className="w-full" value={billing} onValueChange={(value) => { if (value === "monthly" || value === "yearly") { setBilling(value); setChosen(false) } }}>
        <SegmentedControlItem value="monthly" className="flex-1">{t("Monthly", "شهري")}</SegmentedControlItem>
        <SegmentedControlItem value="yearly" className="flex-1">{t("Yearly", "سنوي")}</SegmentedControlItem>
      </SegmentedControl>
      <div className="flex items-baseline gap-[var(--bh-space-sm-6)]">
        <strong className="bh-text-heading-xl-medium tabular-nums text-[var(--bh-content-default)]">{egp(price)}</strong>
        <span className="bh-text-body-sm-regular text-[var(--bh-content-muted)]">{t("per person / month", "لكل موظف / شهرياً")}</span>
      </div>
      <ul className="grid gap-[var(--bh-space-xl-12)]">
        {features.map((feature) => (
          <li key={feature} className="flex items-start gap-[var(--bh-space-md-8)] bh-text-body-sm-regular text-[var(--bh-content-default)]">
            <CheckIcon aria-hidden="true" className="mt-[var(--bh-space-xxs-2)] size-[var(--bh-space-3xl-16)] shrink-0 text-[var(--bh-content-success-default)]" />
            {feature}
          </li>
        ))}
      </ul>
      <div className="mt-auto grid gap-[var(--bh-space-md-8)]">
        <Button variant={chosen ? "outline" : "default"} aria-pressed={chosen} onClick={() => setChosen(!chosen)}>
          {chosen && <CheckIcon aria-hidden="true" />}
          {chosen ? t("Plan selected", "تم اختيار الخطة") : t("Choose Business", "اختر خطة الأعمال")}
        </Button>
        <DemoStatus className="text-center">{billing === "yearly" ? t(`${egp(price * 12)} per person, billed yearly`, `${egp(price * 12)} لكل موظف، تُدفع سنوياً`) : t(`Billed monthly · cancel anytime`, "تُدفع شهرياً · ألغِ متى شئت")}</DemoStatus>
      </div>
    </Widget>
  )
}

