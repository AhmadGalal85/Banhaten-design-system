import * as React from "react"
import {
  ArrowForward as ArrowForwardIcon,
  Check as CheckIcon,
  ChevronRight as ChevronRightIcon,
} from "@nine-thirty-five/material-symbols-react/sharp/500"

import { Button, CloseButton } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { FeaturedIcon } from "@/components/ui/featured-icon"
import { Input } from "@/components/ui/input"
import { Progress } from "@/components/ui/progress"
import { blockClass } from "../../shared/block"

export const meta = {
  summary:
    "Three onboarding cards for a security product: a short profile form, a four-step checklist with progress, and an all-set confirmation.",
  components: ["Close button", "Input", "Button", "Checkbox", "Progress", "Featured icon"],
}

const cardClass =
  "flex flex-col overflow-hidden rounded-[var(--bh-radius-3xl-16)] border border-[var(--bh-border-default)] bg-[var(--bh-bg-default)] shadow-[var(--elevation-02)]"
const headerClass =
  "flex items-center justify-between border-b border-[var(--bh-border-subtle)] px-[var(--bh-space-3xl-16)] py-[var(--bh-space-xl-12)]"
const footerClass =
  "flex items-center gap-[var(--bh-space-md-8)] border-t border-[var(--bh-border-subtle)] bg-[var(--bh-bg-subtle)] px-[var(--bh-space-3xl-16)] py-[var(--bh-space-xl-12)]"

const steps = ["Add your first asset", "Set up credentials", "Configure a scan", "Run your first scan"]

function CardHeader({ title, id }: { title: string; id: string }) {
  return (
    <div className={headerClass}>
      <h2 className="m-0 bh-text-body-sm-semibold text-[var(--bh-content-default)]" id={id}>
        {title}
      </h2>
      <CloseButton aria-label={`Close ${title.toLowerCase()}`} size="sm" />
    </div>
  )
}

export function Screen() {
  const [firstDone, setFirstDone] = React.useState(true)

  return (
    <main className={`${blockClass} flex min-h-full flex-1 flex-col items-center justify-center bg-[var(--bh-bg-subtle)] px-3 py-6`}>
      <div className="flex w-[368px] flex-col gap-[var(--bh-space-5xl-24)] max-w-full">
        <section aria-labelledby="profile-card-title" className={cardClass}>
          <CardHeader id="profile-card-title" title="Create your profile" />
          <div className="flex flex-col gap-[var(--bh-space-3xl-16)] p-[var(--bh-space-3xl-16)]">
            <Input className="w-full" defaultValue="Malek" label="First name" size="sm" state="filled" />
            <Input className="w-full" defaultValue="Fouad" label="Last name" size="sm" state="filled" />
            <Input className="w-full" label="Job title" placeholder="Enter your job title / role" size="sm" />
          </div>
          <div className={`${footerClass} justify-end`}>
            <Button size="sm" variant="ghost">
              Skip
            </Button>
            <Button size="sm">Next</Button>
          </div>
        </section>

        <section aria-labelledby="checklist-card-title" className={cardClass}>
          <CardHeader id="checklist-card-title" title="Onboarding checklist" />
          <ol className="m-0 flex list-none flex-col gap-[var(--bh-space-xxs-2)] px-[var(--bh-space-3xl-16)] py-[var(--bh-space-md-8)]">
            {steps.map((step, index) => (
              <li key={step} className="flex items-center gap-[var(--bh-space-xl-12)] py-[var(--bh-space-sm-6)]">
                {index === 0 ? (
                  <>
                    <Checkbox
                      aria-label={step}
                      checked={firstDone}
                      onCheckedChange={(checked) => setFirstDone(checked === true)}
                    />
                    <span
                      className={`flex-1 bh-text-body-sm-regular ${firstDone ? "text-[var(--bh-content-muted)]" : "text-[var(--bh-content-default)]"}`}
                    >
                      {step}
                    </span>
                  </>
                ) : (
                  <>
                    <span className="flex size-4 shrink-0 items-center justify-center rounded-[var(--bh-radius-sm-4)] bg-[var(--bh-bg-muted)] bh-text-body-3xs-medium text-[var(--bh-content-subtle)]">
                      {index + 1}
                    </span>
                    <span className="flex-1 bh-text-body-sm-regular text-[var(--bh-content-default)]">{step}</span>
                    <ChevronRightIcon aria-hidden="true" className="size-[18px] text-[var(--bh-content-subtle)]" />
                  </>
                )}
              </li>
            ))}
          </ol>
          <div className={footerClass}>
            <Progress aria-label="Checklist progress" className="w-16" labelPosition="none" size="sm" value={20} />
            <span className="flex-1 bh-text-body-xs-medium text-[var(--bh-content-default)]">1/4</span>
            <Button size="sm" variant="ghost">
              Skip
            </Button>
            <Button size="sm">Next</Button>
          </div>
        </section>

        <section aria-labelledby="all-set-title" className={cardClass}>
          <div className="flex flex-col items-center gap-[var(--bh-space-3xl-16)] px-[var(--bh-space-5xl-24)] pt-[var(--bh-space-6xl-32)] pb-[var(--bh-space-5xl-24)] text-center">
            <FeaturedIcon color="success" size="sm" variant="solid-circle">
              <CheckIcon aria-hidden="true" />
            </FeaturedIcon>
            <div className="flex flex-col items-center gap-[var(--bh-space-xs-4)]">
              <h2 className="m-0 bh-text-body-sm-semibold text-[var(--bh-content-default)]" id="all-set-title">
                You’re all set!
              </h2>
              <p className="m-0 max-w-[260px] bh-text-body-xs-regular text-[var(--bh-content-subtle)]">
                Your account is ready to start protecting your environment.
              </p>
            </div>
          </div>
          <div className={footerClass}>
            <Button className="w-full" size="sm">
              View dashboard
              <ArrowForwardIcon aria-hidden="true" data-icon="inline-end" />
            </Button>
          </div>
        </section>
      </div>
    </main>
  )
}
