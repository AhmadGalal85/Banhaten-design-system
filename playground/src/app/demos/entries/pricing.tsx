import * as React from "react"
import { Check as CheckIcon } from "@nine-thirty-five/material-symbols-react/rounded/500"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { CardSurface } from "@/components/ui/card"
import {
  SegmentedControl,
  SegmentedControlItem,
} from "@/components/ui/segmented-control"

import type { DemoDirection } from "../types"

type Period = "monthly" | "yearly"

const prices = {
  business: { monthly: 3950, yearly: 3150 },
  starter: { monthly: 0, yearly: 0 },
  team: { monthly: 1200, yearly: 950 },
} as const

const copy = {
  ltr: {
    billing: "Billing period",
    billedYearly: "Billed yearly",
    monthly: "Monthly",
    perMonth: "/ month",
    plans: [
      {
        cta: "Start for free",
        features: ["Up to 3 projects", "2 team members", "Community support"],
        id: "starter",
        name: "Starter",
        summary: "For side projects and trying things out.",
      },
      {
        cta: "Start 14-day trial",
        features: ["Unlimited projects", "Up to 15 team members", "Role-based access", "Priority email support"],
        id: "team",
        name: "Team",
        summary: "For product teams shipping every week.",
      },
      {
        cta: "Talk to sales",
        features: ["Everything in Team", "Single sign-on", "Audit log and exports", "Dedicated success manager"],
        id: "business",
        name: "Business",
        summary: "For organizations with security needs.",
      },
    ],
    popular: "Popular",
    save: "Save 20%",
    yearly: "Yearly",
  },
  rtl: {
    billing: "فترة الفوترة",
    billedYearly: "تُدفع سنوياً",
    monthly: "شهري",
    perMonth: "/ شهر",
    plans: [
      {
        cta: "ابدأ مجاناً",
        features: ["حتى 3 مشاريع", "عضوان في الفريق", "دعم المجتمع"],
        id: "starter",
        name: "المبتدئ",
        summary: "للمشاريع الجانبية وتجربة الأفكار.",
      },
      {
        cta: "ابدأ تجربة 14 يوماً",
        features: ["مشاريع غير محدودة", "حتى 15 عضواً في الفريق", "صلاحيات حسب الدور", "دعم بريدي ذو أولوية"],
        id: "team",
        name: "الفريق",
        summary: "لفرق المنتجات التي تطلق كل أسبوع.",
      },
      {
        cta: "تحدث مع المبيعات",
        features: ["كل ما في خطة الفريق", "تسجيل دخول موحد", "سجل التدقيق والتصدير", "مدير نجاح مخصص"],
        id: "business",
        name: "الأعمال",
        summary: "للمؤسسات ذات متطلبات الأمان.",
      },
    ],
    popular: "الأكثر شيوعاً",
    save: "وفّر 20%",
    yearly: "سنوي",
  },
} as const

export function Demo({ direction }: { direction: DemoDirection }) {
  const text = copy[direction]
  const [period, setPeriod] = React.useState<Period>("yearly")

  return (
    <div className="grid w-full gap-[var(--bh-space-5xl-24)]" dir={direction}>
      <div className="flex flex-wrap items-center justify-center gap-[var(--bh-space-xl-12)]">
        <SegmentedControl
          aria-label={text.billing}
          density="default"
          onValueChange={(next) => {
            if (next === "monthly" || next === "yearly") setPeriod(next)
          }}
          value={period}
        >
          <SegmentedControlItem value="monthly">{text.monthly}</SegmentedControlItem>
          <SegmentedControlItem value="yearly">{text.yearly}</SegmentedControlItem>
        </SegmentedControl>
        <Badge color="green">{text.save}</Badge>
      </div>

      <div className="grid gap-[var(--bh-space-3xl-16)] [grid-template-columns:repeat(auto-fit,minmax(15rem,1fr))]">
        {text.plans.map((plan) => {
          const popular = plan.id === "team"
          const price = prices[plan.id][period]

          return (
            <CardSurface
              className={
                popular
                  ? "w-full p-[var(--bh-space-5xl-24)] [--bh-card-border:var(--bh-border-brand-strong)]"
                  : "w-full p-[var(--bh-space-5xl-24)]"
              }
              key={plan.id}
            >
              <div className="flex h-full flex-col gap-[var(--bh-space-3xl-16)]">
                <div className="grid gap-[var(--bh-space-xs-4)]">
                  <div className="flex items-center justify-between gap-[var(--bh-space-md-8)]">
                    <h3 className="m-0 text-base font-semibold text-foreground">{plan.name}</h3>
                    {popular ? <Badge color="blue">{text.popular}</Badge> : null}
                  </div>
                  <p className="m-0 text-sm text-muted-foreground">{plan.summary}</p>
                </div>

                <div className="grid gap-[var(--bh-space-xxs-2)]">
                  <p className="m-0 flex items-baseline gap-[var(--bh-space-xs-4)]">
                    <span className="text-3xl font-semibold text-foreground" dir="ltr">
                      {direction === "rtl"
                        ? `${price.toLocaleString("en-US")} ج.م`
                        : `EGP ${price.toLocaleString("en-US")}`}
                    </span>
                    <span className="text-sm text-muted-foreground">{text.perMonth}</span>
                  </p>
                  <p className="m-0 min-h-5 text-xs text-muted-foreground">
                    {period === "yearly" && price > 0 ? text.billedYearly : null}
                  </p>
                </div>

                <ul className="m-0 grid list-none gap-[var(--bh-space-md-8)] p-0">
                  {plan.features.map((feature) => (
                    <li className="flex items-start gap-[var(--bh-space-md-8)] text-sm text-foreground" key={feature}>
                      <CheckIcon aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-[var(--bh-content-brand-default)]" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <Button className="mt-auto w-full" variant={popular ? "default" : "outline"}>
                  {plan.cta}
                </Button>
              </div>
            </CardSurface>
          )
        })}
      </div>
    </div>
  )
}
