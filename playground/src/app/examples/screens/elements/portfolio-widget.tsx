import * as React from "react"
import {
  Add as AddIcon,
  ArrowOutward as ArrowOutwardIcon,
  ChevronLeft as ChevronLeftIcon,
  ChevronRight as ChevronRightIcon,
  KeyboardArrowDown as KeyboardArrowDownIcon,
  ViewList as ViewListIcon,
} from "@nine-thirty-five/material-symbols-react/sharp/500"
import { Dashboard as DashboardFilledIcon } from "@nine-thirty-five/material-symbols-react/sharp/500/filled"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Divider } from "@/components/ui/divider"
import { TabsList, TabsRoot, TabsTrigger } from "@/components/ui/tabs"
import { blockClass } from "../../shared/block"

export const meta = {
  summary:
    "The original portfolio widget: delivery savings with its gain, two holdings and a sideways strip of related news.",
  components: ["Button", "Tabs", "Badge", "Divider"],
}

const holdings = [
  { ticker: "AAPL", shares: "10 shares", name: "Apple Inc", value: "$2,324.70", change: "3.50%" },
  { ticker: "META", shares: "5 shares", name: "Meta platforms Inc", value: "$2,324.70", change: "3.50%" },
]

const news = [
  { tag: "AI", time: "7 minutes ago", title: "Tokyo Electron Plans Expansion Despite Al Spending Doubts" },
  { tag: "Big Tech", time: "7 minutes ago", title: "Tokyo Electron Plans Expansion Despite Al Spending Doubts" },
]

const mono = "[--bh-font-family:var(--bh-font-family-mono)]"
const panel =
  "flex flex-col overflow-hidden rounded-[var(--bh-radius-2xl-12)] bg-[var(--bh-bg-muted)] outline-solid outline-[length:var(--bh-border-width-default)] outline-offset-[calc(var(--bh-border-width-default)*-1)] outline-[color:var(--bh-border-default)]"
const iconClass = "size-[18px] shrink-0"

function Gain({ value }: { value: string }) {
  return (
    <span className="flex items-center gap-[var(--bh-space-xxs-2)] text-[var(--bh-content-success-default)]">
      <ArrowOutwardIcon aria-hidden="true" className={iconClass} />
      <span className="bh-text-body-md-semibold">{value}</span>
    </span>
  )
}

export function Screen() {
  const [view, setView] = React.useState("cards")

  return (
    <div className={`${blockClass} flex w-full max-w-[461px] flex-col gap-[var(--bh-space-3xl-16)]`}>
      <section
        aria-label="Fleet performance"
        className="flex flex-col gap-[var(--bh-space-4xl-20)] rounded-[var(--bh-radius-2xl-12)] bg-[var(--bh-bg-muted)] p-[var(--bh-space-3xl-16)]"
      >
        <div className="flex items-end justify-between">
          <Button size="lg" variant="soft">
            Fleet Performance
            <KeyboardArrowDownIcon aria-hidden="true" data-icon="inline-end" />
          </Button>
          <TabsRoot onValueChange={setView} value={view}>
            <TabsList aria-label="View" size="md" variant="segment">
              <TabsTrigger aria-label="List" value="list">
                <ViewListIcon aria-hidden="true" className={iconClass} />
              </TabsTrigger>
              <TabsTrigger aria-label="Cards" value="cards">
                <DashboardFilledIcon aria-hidden="true" className={iconClass} />
              </TabsTrigger>
            </TabsList>
          </TabsRoot>
        </div>
        <div className="flex items-end justify-between">
          <div className="flex flex-col gap-[var(--bh-space-5xl-24)]">
            <div className="flex flex-col gap-[var(--bh-space-xs-4)]">
              <p className="m-0 bh-text-body-md-regular text-[var(--bh-content-subtle)]">Delivery Savings</p>
              <p className={`m-0 bh-text-heading-xl-bold text-[var(--bh-content-default)] ${mono}`}>$5,849.05</p>
            </div>
            <div className="flex items-center gap-[var(--bh-space-xl-12)]">
              <Gain value="110.28%" />
              <span className="bh-text-body-md-regular text-[var(--bh-content-subtle)]">Efficiency Gain</span>
            </div>
          </div>
          <span className="bh-text-body-md-regular text-[var(--bh-content-subtle)]">Nov 24, 2024</span>
        </div>
      </section>

      <section aria-label="Holdings" className={panel}>
        <div className="flex items-center justify-between px-[var(--bh-space-3xl-16)] py-[var(--bh-space-md-8)]">
          <h2 className="m-0 bh-text-body-md-regular text-[var(--bh-content-subtle)]">Holdings</h2>
          <AddIcon aria-hidden="true" className={`${iconClass} text-[var(--bh-content-subtle)]`} />
        </div>
        <div className="flex flex-col overflow-hidden rounded-[var(--bh-radius-2xl-12)]">
          {holdings.map((holding, index) => (
            <React.Fragment key={holding.ticker}>
              {index > 0 ? <Divider className="w-full" /> : null}
              <div className="flex items-center justify-between bg-[var(--bh-bg-default)] p-[var(--bh-space-3xl-16)]">
                <div className="flex flex-col gap-[var(--bh-space-xl-12)]">
                  <div className="flex items-center gap-[var(--bh-space-md-8)]">
                    <Badge badgeStyle="light" color="blue" size="lg">
                      {holding.ticker}
                    </Badge>
                    <span className="bh-text-body-md-regular text-[var(--bh-content-subtle)]">{holding.shares}</span>
                  </div>
                  <p className="m-0 bh-text-body-lg-medium text-[var(--bh-content-default)]">{holding.name}</p>
                </div>
                <div className="flex flex-col items-end gap-[var(--bh-space-3xl-16)]">
                  <p className={`m-0 bh-text-heading-sm-medium text-[var(--bh-content-default)] ${mono}`}>{holding.value}</p>
                  <Gain value={holding.change} />
                </div>
              </div>
            </React.Fragment>
          ))}
        </div>
      </section>

      <section aria-label="Related news" className={panel}>
        <div className="flex items-center justify-between px-[var(--bh-space-3xl-16)] py-[var(--bh-space-md-8)]">
          <h2 className="m-0 bh-text-body-md-regular text-[var(--bh-content-subtle)]">Related news</h2>
          <div className="flex items-center gap-[var(--bh-space-md-8)]">
            <ChevronLeftIcon aria-hidden="true" className={`${iconClass} text-[var(--bh-content-disabled)]`} />
            <ChevronRightIcon aria-hidden="true" className={`${iconClass} text-[var(--bh-content-subtle)]`} />
          </div>
        </div>
        <div className="flex gap-[var(--bh-space-xxs-2)] snap-x overflow-x-auto">
          {news.map((story) => (
            <article
              key={story.tag}
              className="flex w-[340px] shrink-0 flex-col gap-[var(--bh-space-xl-12)] rounded-[var(--bh-radius-2xl-12)] bg-[var(--bh-bg-default)] p-[var(--bh-space-3xl-16)] max-w-full snap-start"
            >
              <div className="flex items-center justify-between gap-[var(--bh-space-4xl-20)]">
                <div className="flex items-center gap-[var(--bh-space-md-8)]">
                  <Badge badgeStyle="light" color="neutral" size="lg">
                    {story.tag}
                  </Badge>
                  <span className="bh-text-body-md-regular text-[var(--bh-content-subtle)]">{story.time}</span>
                </div>
                <ArrowOutwardIcon aria-hidden="true" className={`${iconClass} text-[var(--bh-content-subtle)]`} />
              </div>
              <p className="m-0 bh-text-body-lg-medium text-[var(--bh-content-default)]">{story.title}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  )
}
