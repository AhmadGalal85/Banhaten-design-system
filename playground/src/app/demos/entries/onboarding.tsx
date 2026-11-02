import * as React from "react"
import { CircleArrowRightIcon, CircleCheckIcon, CircleIcon } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { CardSurface } from "@/components/ui/card"
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemMedia,
  ItemTitle,
} from "@/components/ui/item"
import { Progress } from "@/components/ui/progress"

import type { DemoDirection } from "../types"

const steps = ["profile", "team", "payments", "domain", "launch"] as const
type StepId = (typeof steps)[number]

const copy = {
  ltr: {
    allDone: "All set",
    count: (done: number, total: number) => `${done} of ${total} complete`,
    steps: {
      domain: { action: "Add domain", hint: "Use your own address for the storefront.", title: "Connect a custom domain" },
      launch: { action: "Go live", hint: "Publish your store to customers.", title: "Launch your store" },
      payments: { action: "Connect", hint: "Accept cards and bank transfers.", title: "Set up payments" },
      profile: { action: "Edit", hint: "Name, logo and business details.", title: "Complete your profile" },
      team: { action: "Invite", hint: "Add the people who manage orders.", title: "Invite your team" },
    },
    summary: "Setup progress",
    title: "Get your store ready",
  },
  rtl: {
    allDone: "اكتمل الإعداد",
    count: (done: number, total: number) => `اكتمل ${done} من ${total}`,
    steps: {
      domain: { action: "إضافة نطاق", hint: "استخدم عنوانك الخاص للمتجر.", title: "اربط نطاقاً مخصصاً" },
      launch: { action: "ابدأ الآن", hint: "انشر متجرك لعملائك.", title: "أطلق متجرك" },
      payments: { action: "ربط", hint: "اقبل البطاقات والتحويلات البنكية.", title: "إعداد المدفوعات" },
      profile: { action: "تعديل", hint: "الاسم والشعار وبيانات النشاط.", title: "أكمل ملفك التعريفي" },
      team: { action: "دعوة", hint: "أضف من يديرون الطلبات.", title: "ادعُ فريقك" },
    },
    summary: "تقدم الإعداد",
    title: "جهّز متجرك",
  },
} as const

export function Demo({ direction }: { direction: DemoDirection }) {
  const text = copy[direction]
  const [done, setDone] = React.useState<StepId[]>(["profile", "team"])
  const current = steps.find((step) => !done.includes(step))
  const percent = Math.round((done.length / steps.length) * 100)

  return (
    <CardSurface
      className="flex w-full max-w-md flex-col gap-[var(--bh-space-3xl-16)] p-[var(--bh-space-5xl-24)]"
      dir={direction}
    >
      <div className="flex items-center justify-between gap-[var(--bh-space-xl-12)]">
        <h3 className="m-0 text-base font-semibold text-foreground">{text.title}</h3>
        {current ? null : <Badge color="green">{text.allDone}</Badge>}
      </div>
      <Progress
        getValueLabel={() => text.count(done.length, steps.length)}
        indicator={text.count(done.length, steps.length)}
        label={text.summary}
        value={percent}
      />
      <ItemGroup aria-label={text.title} className="gap-[var(--bh-space-md-8)]">
        {steps.map((step) => {
          const isDone = done.includes(step)
          const isCurrent = step === current
          const item = text.steps[step]

          return (
            <Item
              key={step}
              role="listitem"
              variant={isCurrent ? "outline" : "default"}
            >
              <ItemMedia
                className={
                  isDone
                    ? "bg-transparent text-[var(--bh-content-success-default)]"
                    : isCurrent
                      ? "bg-transparent text-[var(--bh-content-brand-default)]"
                      : "bg-transparent text-[var(--bh-content-muted)]"
                }
              >
                {isDone ? (
                  <CircleCheckIcon />
                ) : isCurrent ? (
                  <CircleArrowRightIcon data-rtl-flip="true" />
                ) : (
                  <CircleIcon />
                )}
              </ItemMedia>
              <ItemContent>
                <ItemTitle
                  className={isDone ? "text-muted-foreground line-through" : undefined}
                >
                  {item.title}
                </ItemTitle>
                {isCurrent ? <ItemDescription>{item.hint}</ItemDescription> : null}
              </ItemContent>
              {isCurrent ? (
                <ItemActions>
                  <Button
                    onClick={() => setDone((value) => [...value, step])}
                    size="sm"
                  >
                    {item.action}
                  </Button>
                </ItemActions>
              ) : null}
            </Item>
          )
        })}
      </ItemGroup>
    </CardSurface>
  )
}
