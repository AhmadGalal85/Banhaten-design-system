import * as React from "react"
import { Check as CheckIcon } from "@nine-thirty-five/material-symbols-react/sharp/500"

import { Button, CloseButton } from "@/components/ui/button"
import { TabsContent, TabsList, TabsRoot, TabsTrigger } from "@/components/ui/tabs"
import { blockClass } from "../../shared/block"

export const meta = {
  summary:
    "The older delivery-plan sheet: three plan tabs over a photo, the chosen package's description and which features it includes.",
  components: ["Close button", "Tabs", "Button"],
}

// Figma uses its own misty-mountains photo; the closest playground image.
const backgroundImage = new URL("../../assets/mist.jpg", import.meta.url).href

const packages = [
  {
    value: "basic",
    tab: "Basic",
    title: "Basic Package",
    description:
      "Perfect for small businesses and local merchants starting out with deliveries. Get essential features for managing your daily last-mile logistics.",
    included: 2,
    price: "$5,000 USD",
  },
  {
    value: "standard",
    tab: "Standard",
    title: "Standard Package",
    description:
      "For growing stores with steady daily orders. Adds live fleet tracking so you always know where every rider is.",
    included: 3,
    price: "$9,000 USD",
  },
  {
    value: "premium",
    tab: "Premium",
    title: "Premium Package",
    description:
      "For busy operations that cannot afford a missed delivery. Everything in Standard with a dedicated support team and an SLA.",
    included: 4,
    price: "$14,000 USD",
  },
]

const features = [
  "Up to 50 Deliveries / Month",
  "Standard Route Optimization",
  "Real-Time Fleet Tracking",
  "Dedicated Support & SLA",
]

export function Screen() {
  const [tab, setTab] = React.useState("basic")
  const current = packages.find((item) => item.value === tab) ?? packages[0]

  return (
    <div className={`${blockClass} relative flex mx-auto min-h-[874px] w-full max-w-[402px] flex-1 flex-col overflow-hidden rounded-[40px] border border-[var(--bh-border-default)] bg-[var(--bh-bg-dim)]`}>
      <img alt="" className="absolute inset-0 size-full object-cover" src={backgroundImage} />

      <section
        aria-label="Plan options"
        className="relative mt-auto flex min-h-[615px] flex-col gap-[var(--bh-space-5xl-24)] @max-sm/block:px-4 overflow-hidden rounded-t-[var(--bh-radius-3xl-16)] border-t border-[var(--bh-border-subtle)] bg-[var(--bh-bg-raised)] p-[var(--bh-space-5xl-24)]"
      >
        <header className="flex items-center justify-between">
          <h1 className="m-0 bh-text-heading-sm-semibold text-[var(--bh-content-default)]">Plan Options</h1>
          <CloseButton size="lg" variant="ghost" />
        </header>

        <TabsRoot className="flex flex-1 flex-col gap-[var(--bh-space-5xl-24)]" onValueChange={setTab} value={tab}>
          <TabsList aria-label="Plans" fullWidth size="lg" variant="rounded">
            {packages.map((item) => (
              <TabsTrigger key={item.value} value={item.value}>
                {item.tab}
              </TabsTrigger>
            ))}
          </TabsList>
          {packages.map((item) => (
            <TabsContent
              key={item.value}
              className="flex flex-col gap-[var(--bh-space-5xl-24)] px-[var(--bh-space-md-8)]"
              value={item.value}
            >
              <div className="flex flex-col gap-[var(--bh-space-xl-12)]">
                <h2 className="m-0 bh-text-heading-xs-semibold text-[var(--bh-content-default)]">{item.title}</h2>
                <p className="m-0 bh-text-body-md-regular text-[var(--bh-content-subtle)]">{item.description}</p>
              </div>
              <ul className="m-0 flex list-none flex-col gap-[var(--bh-space-xs-4)] p-0">
                {features.map((feature, index) => {
                  const on = index < item.included
                  return (
                    <li
                      key={feature}
                      className="flex items-center gap-[var(--bh-space-xl-12)] py-[var(--bh-space-md-8)]"
                    >
                      <CheckIcon
                        aria-hidden="true"
                        className={`size-[18px] shrink-0 ${on ? "text-[var(--bh-content-success-default)]" : "text-[var(--bh-content-disabled)]"}`}
                      />
                      <span
                        className={`bh-text-body-md-regular ${on ? "text-[var(--bh-content-default)]" : "text-[var(--bh-content-disabled)]"}`}
                      >
                        {feature}
                      </span>
                    </li>
                  )
                })}
              </ul>
            </TabsContent>
          ))}
        </TabsRoot>

        <Button className="w-full" size="xl">
          {`Continue - ${current.price}`}
        </Button>
      </section>
    </div>
  )
}
