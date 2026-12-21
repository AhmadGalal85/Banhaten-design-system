import { CheckCircle as CheckCircleIcon, Timer as TimerIcon } from "@nine-thirty-five/material-symbols-react/sharp/500"
import {
  LocalShipping as LocalShippingFilledIcon,
  PackageTwo as PackageFilledIcon,
} from "@nine-thirty-five/material-symbols-react/sharp/500/filled"

import { Badge } from "@/components/ui/badge"
import { Button, CloseButton } from "@/components/ui/button"
import { FeaturedIcon } from "@/components/ui/featured-icon"
import { blockClass } from "../../shared/block"


const boxAddIllustration = new URL("../../assets/empty-box-add.png", import.meta.url).href

export const meta = {
  summary:
    "A pharmacy order on its way: arrival time, order details, a three-step delivery progress and a button to track the rider.",
  components: ["Close button", "Badge", "Featured icon", "Button", "Link button"],
}

const details = [
  { label: "Pharmacy", value: "Corner Pharmacy" },
  { label: "Payment", value: "Card •• 4417" },
  { label: "Delivery", value: "Express rider" },
]

function StepLine() {
  return <span aria-hidden="true" className="h-[3px] min-w-0 max-w-[68px] flex-1 rounded-[var(--bh-radius-xs-2)] bg-[var(--bh-bg-neutral-medium)]" />
}

export function Screen() {
  return (
    <div className={`${blockClass} flex mx-auto min-h-[874px] w-full max-w-[402px] flex-1 flex-col overflow-hidden rounded-[var(--bh-radius-6xl-28)] border border-[var(--bh-border-default)] bg-[var(--bh-bg-muted)]`}>
      <div className="flex-1" />

      <section
        aria-label="Order #58213"
        className="relative flex min-h-[693px] shrink-0 flex-col rounded-t-[var(--bh-radius-6xl-28)] border border-[var(--bh-border-subtle)] bg-[var(--bh-bg-raised)] p-[var(--bh-space-5xl-24)] @max-sm/block:px-4"
      >
        <span
          aria-hidden="true"
          className="absolute left-1/2 -translate-x-1/2 top-[18px] h-[6px] w-[56px] rounded-[var(--bh-radius-full)] bg-[var(--bh-bg-neutral-medium)]"
        />
        <CloseButton className="absolute end-3 top-[33px]" size="md" variant="ghost" />

        <div className="flex flex-col items-center gap-[var(--bh-space-6xl-32)] pt-[var(--bh-space-4xl-20)]">
          <div className="flex flex-col items-center gap-[var(--bh-space-md-8)]">
            {/* Figma "Illustrations/Empty State/Box add"; the library ships no illustration artwork, so it is exported from Figma. */}
            <img alt="" className="size-[96px]" src={boxAddIllustration} />
            <p className="m-0 flex flex-wrap items-center justify-center gap-[var(--bh-space-xs-4)]">
              <span className="bh-text-body-md-regular text-[var(--bh-content-subtle)]">Order ID</span>
              <span className="bh-text-body-md-semibold text-[var(--bh-content-default)]">#58213</span>
            </p>
          </div>

          <div className="flex w-full max-w-[336px] flex-col items-center gap-[var(--bh-space-4xl-20)]">
            <div className="flex items-center gap-[var(--bh-space-xl-12)] rounded-[var(--bh-radius-full)] bg-[var(--bh-bg-subtle-alpha)] py-[var(--bh-space-xs-4)] pe-[var(--bh-space-xs-4)] ps-[var(--bh-space-xl-12)]">
              <span className="bh-text-body-md-medium text-[var(--bh-content-subtle)]">Arrives in</span>
              <Badge badgeStyle="light" color="green" size="lg" type="leading-icon">
                <TimerIcon aria-hidden="true" />
                25 MIN
              </Badge>
            </div>
            <dl className="m-0 flex w-full flex-col gap-[var(--bh-space-xl-12)] rounded-[var(--bh-radius-3xl-16)] bg-[var(--bh-bg-subtle-alpha)] p-[var(--bh-space-4xl-20)] @max-sm/block:p-3">
              {details.map((row) => (
                <div key={row.label} className="flex flex-wrap items-center justify-between gap-x-2">
                  <dt className="bh-text-body-md-regular text-[var(--bh-content-subtle)]">{row.label}</dt>
                  <dd className="m-0 bh-text-body-md-semibold text-[var(--bh-content-default)]">{row.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="flex w-full max-w-[320px] flex-col items-center gap-[var(--bh-space-5xl-24)]">
            <div aria-label="Picked up, on the way, delivered" className="flex w-full items-center justify-center gap-[var(--bh-space-xxs-2)]" role="img">
              <FeaturedIcon color="brand" size="xl" variant="solid-circle">
                <PackageFilledIcon aria-hidden="true" />
              </FeaturedIcon>
              <StepLine />
              <FeaturedIcon color="brand" size="xl" variant="solid-circle">
                <LocalShippingFilledIcon aria-hidden="true" />
              </FeaturedIcon>
              <StepLine />
              <FeaturedIcon color="default" size="xl" variant="circle-light">
                <CheckCircleIcon aria-hidden="true" />
              </FeaturedIcon>
            </div>
            <p className="m-0 rounded-[var(--bh-radius-full)] bg-[var(--bh-bg-muted)] px-[var(--bh-space-3xl-16)] py-[var(--bh-space-md-8)] bh-text-body-md-medium text-[var(--bh-content-subtle)]">
              Seif is on the way to you
            </p>
          </div>

          <div className="flex w-full flex-col items-center gap-[var(--bh-space-3xl-16)]">
            <Button className="w-full" size="xl">
              Track rider
            </Button>
            <p className="m-0 flex flex-wrap items-center justify-center gap-[var(--bh-space-xs-4)] bh-text-body-md-regular text-[var(--bh-content-default)]">
              Need help with this order?
              <Button inline linkStyle="primary" size="default" variant="link">
                Contact us
              </Button>
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}
