import * as React from "react"
import {
  Bolt as BoltIcon,
  Group as GroupIcon,
  Star as StarIcon,
} from "@nine-thirty-five/material-symbols-react/sharp/500"
import { CheckCircle as CheckCircleFilledIcon } from "@nine-thirty-five/material-symbols-react/sharp/500/filled"

import { Button, CloseButton } from "@/components/ui/button"
import { RadioCard } from "@/components/ui/radio-card"
import { TabsList, TabsRoot, TabsTrigger } from "@/components/ui/tabs"
import { blockClass } from "../../shared/block"

export const meta = {
  summary:
    "A gym's membership sheet over a photo: monthly or yearly billing, three plans as radio cards and what the chosen plan includes.",
  components: ["Close button", "Tabs", "Radio card", "Button"],
}

const heroImage = new URL("../../../../assets/images/nature-17.jpg", import.meta.url).href

const plans = [
  {
    id: "basic",
    label: "Basic · EGP 450",
    description: "Gym floor and lockers, 6 AM to 10 PM",
    icon: <BoltIcon aria-hidden="true" />,
  },
  {
    id: "plus",
    label: "Plus · EGP 750",
    description: "Everything in Basic, plus classes and the pool",
    icon: <StarIcon aria-hidden="true" />,
  },
  {
    id: "family",
    label: "Family · EGP 1,300",
    description: "Plus for two adults and two kids",
    icon: <GroupIcon aria-hidden="true" />,
  },
]

const included = ["12 group classes a month", "Pool and sauna access", "One free session with a trainer"]

export function Screen() {
  const [billing, setBilling] = React.useState("monthly")
  const [plan, setPlan] = React.useState("plus")

  return (
    <div className={`${blockClass} flex mx-auto min-h-[874px] w-full max-w-[402px] flex-1 flex-col overflow-hidden rounded-[var(--bh-radius-6xl-28)] border border-[var(--bh-border-default)] bg-[var(--bh-bg-subtle)]`}>
      <img alt="" className="h-[220px] w-full shrink-0 object-cover" src={heroImage} />

      <section
        aria-label="Choose a membership"
        className="flex flex-1 flex-col gap-[var(--bh-space-4xl-20)] rounded-t-[var(--bh-radius-5xl-24)] bg-[var(--bh-bg-default)] p-[var(--bh-space-5xl-24)]"
      >
        <header className="flex items-center justify-between">
          <div className="flex flex-col gap-[var(--bh-space-xxs-2)]">
            <h1 className="m-0 bh-text-heading-sm-semibold text-[var(--bh-content-default)]">Choose a membership</h1>
            <p className="m-0 bh-text-body-sm-regular text-[var(--bh-content-subtle)]">Banha Fitness · Banha</p>
          </div>
          <CloseButton size="lg" variant="ghost" />
        </header>

        <TabsRoot onValueChange={setBilling} value={billing}>
          <TabsList aria-label="Billing" fullWidth size="md" variant="segment">
            <TabsTrigger value="monthly">Monthly</TabsTrigger>
            <TabsTrigger value="yearly">Yearly · save 20%</TabsTrigger>
          </TabsList>
        </TabsRoot>

        <div className="flex flex-col gap-[var(--bh-space-md-8)]" role="radiogroup" aria-label="Plan">
          {plans.map((item) => (
            <RadioCard
              key={item.id}
              checked={plan === item.id}
              className="w-full"
              description={item.description}
              icon={item.icon}
              inputProps={{ name: "gym-plan", onChange: () => setPlan(item.id), value: item.id }}
              label={item.label}
              type="with-icon"
            />
          ))}
        </div>

        <div className="flex flex-col gap-[var(--bh-space-md-8)]">
          <p className="m-0 bh-text-body-sm-semibold text-[var(--bh-content-subtle)]">Included in Plus</p>
          {included.map((line) => (
            <div key={line} className="flex items-center gap-[var(--bh-space-md-8)]">
              <CheckCircleFilledIcon
                aria-hidden="true"
                className="size-[18px] shrink-0 text-[var(--bh-content-success-default)]"
              />
              <span className="bh-text-body-sm-regular text-[var(--bh-content-default)]">{line}</span>
            </div>
          ))}
        </div>

        <div className="flex-1" />

        <Button className="w-full" size="xl">
          Join Plus for EGP 750 / month
        </Button>
      </section>
    </div>
  )
}
