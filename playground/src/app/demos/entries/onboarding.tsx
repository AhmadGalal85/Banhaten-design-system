import * as React from "react"
import {
  ArrowCircleRight as ArrowCircleRightIcon,
  CheckCircle as CheckCircleIcon,
  Circle as CircleIcon,
} from "@nine-thirty-five/material-symbols-react/rounded/500"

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
      domain: { action: "Start", hint: "Naguib has your laptop and login.", title: "Set up your laptop" },
      launch: { action: "Open task", hint: "Menna picked a small first task.", title: "Ship your first task" },
      payments: { action: "Add", hint: "Salaries go out on the 25th of each month.", title: "Add bank details" },
      profile: { action: "Sign", hint: "We sent it to your email.", title: "Sign your contract" },
      team: { action: "Upload", hint: "A photo of your national ID card.", title: "Upload your ID" },
    },
    summary: "Setup progress",
    title: "Welcome to the team",
  },
  rtl: {
    allDone: "اكتمل الإعداد",
    count: (done: number, total: number) => `اكتمل ${done} من ${total}`,
    steps: {
      domain: { action: "ابدأ", hint: "حاسوبك وبيانات الدخول مع نجيب.", title: "جهّز حاسوبك" },
      launch: { action: "فتح المهمة", hint: "اختارت منة مهمة أولى صغيرة.", title: "أنجز أول مهمة" },
      payments: { action: "إضافة", hint: "تُصرف الرواتب يوم 25 من كل شهر.", title: "أضف بيانات البنك" },
      profile: { action: "توقيع", hint: "أرسلناه إلى بريدك.", title: "وقّع عقدك" },
      team: { action: "رفع", hint: "صورة من بطاقة الرقم القومي.", title: "ارفع بطاقتك" },
    },
    summary: "تقدم الإعداد",
    title: "أهلاً بك في الفريق",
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
      <ItemGroup aria-label={text.title} className="gap-[var(--bh-space-md-8)]" variant="plain">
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
                  <CheckCircleIcon />
                ) : isCurrent ? (
                  <ArrowCircleRightIcon data-rtl-flip="true" />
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
                    size="md"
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
