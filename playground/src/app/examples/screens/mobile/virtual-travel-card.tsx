import {
  Add as AddIcon,
  Lock as LockIcon,
  MoreHoriz as MoreHorizIcon,
} from "@nine-thirty-five/material-symbols-react/sharp/500"
import { Verified as VerifiedFilledIcon } from "@nine-thirty-five/material-symbols-react/sharp/500/filled"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Item, ItemActions, ItemContent, ItemDescription, ItemMedia, ItemTitle } from "@/components/ui/item"
import { castPortrait } from "@/lib/portraits"
import { blockClass } from "../../shared/block"

export const meta = {
  summary:
    "A team's virtual travel card: the card carousel, quick actions, where the card is in its issue steps and the latest transactions.",
  components: ["Icon button", "Button", "Item", "Avatar"],
}

// Figma fills the card with its own silk photo; the closest playground image.
const cardImage = new URL("../../assets/abstract-4.jpg", import.meta.url).href

const steps = [
  { label: "Requested", when: "2h ago", done: true },
  { label: "Approved", when: "1h ago", done: true },
  { label: "Issued", when: "Now", done: true },
  { label: "First use", when: "---", done: false },
]

const cardFace =
  "flex h-[203px] w-full max-w-[356px] snap-center shrink-0 flex-col justify-between overflow-hidden rounded-[var(--bh-radius-3xl-16)] p-[var(--bh-space-4xl-20)] text-[var(--bh-content-on-color)]"

function TrackerDot({ done }: { done: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={`size-[var(--bh-space-md-8)] shrink-0 rounded-[var(--bh-radius-full)] ${done ? "bg-[var(--bh-content-inverse)]" : "bg-[var(--bh-content-disabled)]"}`}
    />
  )
}

export function Screen() {
  return (
    <div className={`${blockClass} flex mx-auto min-h-[874px] w-full max-w-[402px] flex-1 flex-col overflow-hidden rounded-[var(--bh-radius-6xl-28)] border border-[var(--bh-border-default)] bg-[var(--bh-bg-default)] py-[var(--bh-space-3xl-16)]`}>
      <div className="flex snap-x snap-mandatory gap-[var(--bh-space-lg-10)] overflow-x-auto px-[var(--bh-space-xl-12)] pb-[var(--bh-space-3xl-16)]">
        <div className="flex w-full max-w-[356px] shrink-0 snap-center flex-col items-center gap-[var(--bh-space-xl-12)]">
          <div className={`${cardFace} relative`}>
            <img alt="" className="absolute inset-0 size-full object-cover" src={cardImage} />
            <VerifiedFilledIcon aria-hidden="true" className="relative size-[var(--bh-space-7xl-40)]" />
            <p className="relative m-0 bh-text-heading-md-medium">**** 2291</p>
          </div>
          <p className="m-0 bh-text-body-lg-medium text-[var(--bh-content-subtle)]">Virtual</p>
        </div>
        <div className={`${cardFace} bg-[var(--bh-bg-accent-sky-default)]`}>
          <VerifiedFilledIcon aria-hidden="true" className="size-[var(--bh-space-7xl-40)]" />
          <p className="m-0 bh-text-heading-md-medium">**** 7730</p>
        </div>
      </div>

      <div className="flex items-center justify-center gap-[var(--bh-space-5xl-24)] p-[var(--bh-space-xl-12)]">
        <Button aria-label="Add money" shape="pill" size="icon-xl" variant="soft">
          <AddIcon aria-hidden="true" />
        </Button>
        <Button aria-label="Lock card" shape="pill" size="icon-xl" variant="soft">
          <LockIcon aria-hidden="true" />
        </Button>
        <Button aria-label="More" shape="pill" size="icon-xl" variant="soft">
          <MoreHorizIcon aria-hidden="true" />
        </Button>
      </div>

      <div className="px-[var(--bh-space-xl-12)] pb-[var(--bh-space-xl-12)] pt-[var(--bh-space-3xl-16)]">
        <section
          aria-label="Virtual card status"
          className="flex flex-col gap-[var(--bh-space-3xl-16)] rounded-[var(--bh-radius-3xl-16)] bg-[var(--bh-bg-muted)] p-[var(--bh-space-4xl-20)]"
        >
          <div className="flex flex-col">
            <p className="m-0 bh-text-body-lg-medium text-[var(--bh-content-subtle)]">Virtual card</p>
            <p className="m-0 bh-text-body-lg-semibold text-[var(--bh-content-default)]">Ready to use</p>
          </div>
          <div className="flex flex-col gap-[var(--bh-space-xl-12)]">
            <div className="flex items-center justify-between">
              <span className="bh-text-body-md-regular text-[var(--bh-content-default)]">Linked to</span>
              <span className="bh-text-body-md-regular text-[var(--bh-content-subtle)]">Team travel budget</span>
            </div>
            <div
              aria-label="Issued, waiting for first use"
              className="relative flex h-[18px] items-center justify-end rounded-[var(--bh-radius-full)] border border-[var(--bh-border-default)] bg-[var(--bh-bg-default)] pe-[var(--bh-space-xs-4)]"
              role="img"
            >
              <div className="absolute inset-y-[-1px] left-[-1px] flex w-2/3 items-center justify-between rounded-[var(--bh-radius-full)] bg-[var(--bh-bg-inverse)] px-[var(--bh-space-xs-4)]">
                <TrackerDot done />
                <TrackerDot done />
                <TrackerDot done />
              </div>
              <TrackerDot done={false} />
            </div>
            <ol className="m-0 flex list-none gap-[var(--bh-space-4xl-20)] p-0">
              {steps.map((step, index) => (
                <li
                  key={step.label}
                  className={`flex flex-1 flex-col ${index === steps.length - 1 ? "items-end text-end" : ""}`}
                >
                  <span className="bh-text-body-xs-regular text-[var(--bh-content-subtle)]">{step.label}</span>
                  <span
                    className={
                      step.done
                        ? "bh-text-body-xs-medium text-[var(--bh-content-default)]"
                        : "bh-text-body-xs-regular text-[var(--bh-content-subtle)]"
                    }
                  >
                    {step.when}
                  </span>
                </li>
              ))}
            </ol>
          </div>
          <Button className="w-full" size="xl" variant="secondary">
            Add to wallet
          </Button>
        </section>
      </div>

      <section
        aria-label="Transactions"
        className="flex flex-col gap-[var(--bh-space-3xl-16)] px-[var(--bh-space-xl-12)] pb-[var(--bh-space-3xl-16)] pt-[var(--bh-space-xl-12)]"
      >
        <h2 className="m-0 bh-text-body-lg-semibold text-[var(--bh-content-default)]">Transactions</h2>
        <div className="flex flex-col gap-[var(--bh-space-md-8)]">
          <Item size="md" variant="muted">
            <ItemMedia variant="default">
              <Avatar size="xl">
                <AvatarImage alt="" src={castPortrait("Menna Hassan")} />
              </Avatar>
            </ItemMedia>
            <ItemContent>
              <ItemTitle>Menna Hassan</ItemTitle>
              <ItemDescription>8 min ago</ItemDescription>
            </ItemContent>
            <ItemActions>
              <span className="bh-text-body-md-medium text-[var(--bh-content-success-default)]">+EGP 1,200</span>
            </ItemActions>
          </Item>
          <Item size="md" variant="muted">
            <ItemMedia variant="default">
              <Avatar size="xl">
                <AvatarFallback>FM</AvatarFallback>
              </Avatar>
            </ItemMedia>
            <ItemContent>
              <ItemTitle>Fresh Market</ItemTitle>
              <ItemDescription>Today, 9:10 AM</ItemDescription>
            </ItemContent>
            <ItemActions>
              <span className="bh-text-body-md-medium text-[var(--bh-content-default)]">-EGP 340</span>
            </ItemActions>
          </Item>
        </div>
      </section>
    </div>
  )
}
