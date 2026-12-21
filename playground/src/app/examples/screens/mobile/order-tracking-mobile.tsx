import {
  CheckCircle as CheckCircleFilledIcon,
  LocalShipping as LocalShippingFilledIcon,
  PackageTwo as PackageFilledIcon,
  Timer as TimerFilledIcon,
} from "@nine-thirty-five/material-symbols-react/sharp/500/filled"

import { Badge } from "@/components/ui/badge"
import { Button, CloseButton } from "@/components/ui/button"
import { FeaturedIcon } from "@/components/ui/featured-icon"
import { blockClass } from "../../shared/block"


// Exported from the Figma frame (parcel photo image fill).
const parcelImage = new URL("../../assets/parcel-box.png", import.meta.url).href

export const meta = {
  summary:
    "The older order-tracking sheet: estimated delivery time, order details, a three-step progress and a button to track the order.",
  components: ["Close button", "Badge", "Featured icon", "Button", "Link button"],
}

const details = [
  { label: "Ordered from", value: "Kasongo Stores" },
  { label: "Payment Mode", value: "On Delivery" },
  { label: "Delivery Method", value: "Door Delivery" },
]

function StepLine() {
  return <span aria-hidden="true" className="h-[3px] min-w-0 flex-1 rounded-[var(--bh-radius-sm-4)] bg-[var(--bh-bg-neutral-medium)]" />
}

export function Screen() {
  return (
    <div className={`${blockClass} relative flex mx-auto min-h-[874px] w-full max-w-[402px] flex-1 flex-col overflow-hidden rounded-[40px] border border-[var(--bh-border-default)] bg-[var(--bh-bg-muted)]`}>
      <section
        aria-label="Order #4356234"
        className="relative mt-auto flex min-h-[693px] flex-col items-end overflow-hidden rounded-t-[var(--bh-radius-5xl-24)] border-t border-[var(--bh-border-subtle)] bg-[var(--bh-bg-raised)] p-[var(--bh-space-5xl-24)] @max-sm/block:px-4"
      >
        <span
          aria-hidden="true"
          className="absolute left-1/2 -translate-x-1/2 top-[18px] h-[6px] w-[56px] rounded-[var(--bh-radius-full)] bg-[var(--bh-bg-neutral-medium)]"
        />
        <CloseButton className="absolute end-3 top-[33px]" size="lg" variant="ghost" />

        <div className="flex w-full flex-col items-center gap-[var(--bh-space-6xl-32)] pt-[var(--bh-space-4xl-20)]">
          <div className="flex flex-col items-center gap-[9px]">
            <img alt="" className="size-[96px] object-cover" src={parcelImage} />
            <p className="m-0 bh-text-body-md-regular text-[var(--bh-content-subtle)]">
              Order ID <span className="bh-text-body-md-semibold text-[var(--bh-content-default)]">#4356234</span>
            </p>
          </div>

          <div className="flex w-full max-w-[336px] flex-col items-center gap-[var(--bh-space-4xl-20)]">
            <div className="flex items-end gap-[var(--bh-space-xl-12)] rounded-[var(--bh-radius-full)] bg-[var(--bh-bg-subtle-alpha)] py-[var(--bh-space-xs-4)] pe-[var(--bh-space-xs-4)] ps-[var(--bh-space-xl-12)]">
              <span className="bh-text-body-md-medium text-[var(--bh-content-subtle)]">Est. Delivery Time</span>
              <Badge badgeStyle="light" color="green" size="lg" type="leading-icon">
                <TimerFilledIcon aria-hidden="true" />
                2HRS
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

          <div className="flex w-full max-w-[311px] flex-col items-center gap-[var(--bh-space-5xl-24)]">
            <div aria-label="Packaged, on the way, delivered" className="flex w-full items-center gap-[var(--bh-space-xxs-2)]" role="img">
              <FeaturedIcon color="brand" size="xl" variant="solid-circle">
                <PackageFilledIcon aria-hidden="true" />
              </FeaturedIcon>
              <StepLine />
              <FeaturedIcon color="default" size="xl" variant="circle-light">
                <LocalShippingFilledIcon aria-hidden="true" />
              </FeaturedIcon>
              <StepLine />
              <FeaturedIcon color="default" size="xl" variant="circle-light">
                <CheckCircleFilledIcon aria-hidden="true" />
              </FeaturedIcon>
            </div>
            <p className="m-0 rounded-[var(--bh-radius-full)] bg-[var(--bh-bg-muted)] px-[var(--bh-space-3xl-16)] py-[var(--bh-space-md-8)] bh-text-body-md-medium text-[var(--bh-content-subtle)]">
              Order is being packaged!
            </p>
          </div>

          <div className="flex w-full flex-col items-center gap-[var(--bh-space-3xl-16)]">
            <Button className="w-full" size="xl">
              Track order
            </Button>
            <p className="m-0 flex flex-wrap items-center justify-center gap-[var(--bh-space-xs-4)] bh-text-body-md-medium text-[var(--bh-content-subtle)]">
              Have an issue with this order?
              <Button inline linkStyle="primary" size="default" underline variant="link">
                Contact Us
              </Button>
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}
