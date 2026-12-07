import {
  AcUnit as AcUnitIcon,
  Add as AddIcon,
  MoreHoriz as MoreHorizIcon,
} from "@nine-thirty-five/material-symbols-react/rounded/500"
import { Star as StarFilledIcon } from "@nine-thirty-five/material-symbols-react/rounded/500/filled"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Item, ItemActions, ItemContent, ItemDescription, ItemMedia, ItemTitle } from "@/components/ui/item"
import { castPortrait } from "@/lib/portraits"

export const meta = {
  summary:
    "The older card wallet: a physical card arriving today, quick actions, its shipping steps and the latest transactions.",
  components: ["Icon button", "Button", "Item", "Avatar"],
}

// The card faces are decorative: Figma draws three blurred raw-hex blobs on an accent fill.
const blobSets = {
  physical: ["#52cbff", "#fff4b0", "#65ffa8"],
  second: ["#ffba52", "#ffeab0", "#ff65af"],
}

function CardFace({ blobs, className }: { blobs: string[]; className: string }) {
  return (
    <div
      className={`relative h-[203px] w-[356px] shrink-0 overflow-hidden rounded-[var(--bh-radius-3xl-16)] shadow-[var(--elevation-02)] ${className}`}
    >
      <span
        aria-hidden="true"
        className="absolute left-[141px] top-[52px] size-[251px] rounded-[var(--bh-radius-full)] mix-blend-hard-light blur-[50px]"
        style={{ background: blobs[0] }}
      />
      <span
        aria-hidden="true"
        className="absolute left-[171px] top-[-127px] size-[255px] rounded-[var(--bh-radius-full)] mix-blend-overlay blur-[50px]"
        style={{ background: blobs[1] }}
      />
      <span
        aria-hidden="true"
        className="absolute left-[-16px] top-[-26px] size-[255px] rounded-[var(--bh-radius-full)] mix-blend-overlay blur-[50px]"
        style={{ background: blobs[2] }}
      />
      <StarFilledIcon aria-hidden="true" className="absolute left-[16px] top-[14px] size-[41px] text-[var(--bh-bg-always-white)]" />
      <p className="absolute left-[21px] top-[157px] m-0 bh-text-heading-md-medium text-[var(--bh-bg-always-white)]">**** 4912</p>
    </div>
  )
}

const steps = [
  { label: "Ordered", when: "4d ago", done: true },
  { label: "Shipped", when: "3d ago", done: true },
  { label: "Expected", when: "Today", done: true },
  { label: "Deliverted", when: "---", done: false },
]

function TrackerDot({ done }: { done: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={`size-[var(--bh-space-md-8)] shrink-0 rounded-[var(--bh-radius-full)] ${done ? "bg-[var(--bh-content-inverse)]" : "bg-[var(--bh-content-disabled)]"}`}
    />
  )
}

const transactions = [
  { name: "Daniel Craig", when: "10 min ago", amount: "-$150", portrait: castPortrait("Seif Mahmoud") },
  { name: "Richard Thomson", when: "Yesterday 5:20 pm", amount: "+$430", initials: "AG" },
]

export function Screen() {
  return (
    <div className="flex min-h-full flex-1 flex-col overflow-hidden rounded-[40px] border border-[var(--bh-border-default)] bg-[var(--bh-bg-default)] py-[var(--bh-space-3xl-16)]">
      <div className="flex gap-[var(--bh-space-lg-10)] px-[var(--bh-space-xl-12)] pb-[var(--bh-space-3xl-16)]">
        <div className="flex flex-col items-center gap-[var(--bh-space-xl-12)]">
          <CardFace blobs={blobSets.physical} className="bg-[var(--bh-bg-accent-purple-default)]" />
          <p className="m-0 w-full text-center bh-text-body-lg-medium text-[var(--bh-content-subtle)]">Physical</p>
        </div>
        <CardFace blobs={blobSets.second} className="bg-[var(--bh-bg-accent-sky-default)]" />
      </div>

      <div className="flex items-center justify-center gap-[var(--bh-space-5xl-24)] px-[var(--bh-space-xl-12)] py-[var(--bh-space-3xl-16)]">
        <Button aria-label="Add money" shape="pill" size="icon-2xl" variant="soft">
          <AddIcon aria-hidden="true" className="size-[28px]" />
        </Button>
        <Button aria-label="Freeze card" shape="pill" size="icon-2xl" variant="soft">
          <AcUnitIcon aria-hidden="true" className="size-[28px]" />
        </Button>
        <Button aria-label="More" shape="pill" size="icon-2xl" variant="soft">
          <MoreHorizIcon aria-hidden="true" className="size-[28px]" />
        </Button>
      </div>

      <div className="px-[var(--bh-space-xl-12)] pb-[var(--bh-space-xl-12)] pt-[var(--bh-space-3xl-16)]">
        <section
          aria-label="Physical card status"
          className="flex flex-col gap-[var(--bh-space-3xl-16)] rounded-[var(--bh-radius-3xl-16)] bg-[var(--bh-bg-muted)] p-[var(--bh-space-4xl-20)]"
        >
          <div className="flex flex-col">
            <p className="m-0 bh-text-body-lg-medium text-[var(--bh-content-subtle)]">Physical card</p>
            <p className="m-0 bh-text-body-lg-semibold text-[var(--bh-content-default)]">Arriving today</p>
          </div>
          <div className="flex flex-col gap-[var(--bh-space-xl-12)]">
            <div className="flex items-center justify-between gap-[var(--bh-space-3xl-16)]">
              <span className="shrink-0 bh-text-body-md-regular text-[var(--bh-content-default)]">Shipped to</span>
              <span className="whitespace-nowrap bh-text-body-md-regular text-[var(--bh-content-subtle)]">
                1701 S 1st St Campbell CA 95008
              </span>
            </div>
            <div
              aria-label="Expected today, not delivered yet"
              className="relative flex h-[18px] items-center justify-end overflow-hidden rounded-[var(--bh-radius-full)] border border-[var(--bh-border-subtle)] bg-[var(--bh-bg-default)] pe-[6px]"
              role="img"
            >
              <div className="absolute inset-y-0 left-0 flex w-[223px] items-center justify-between rounded-[var(--bh-radius-full)] bg-[var(--bh-bg-inverse)] px-[5px]">
                <TrackerDot done />
                <TrackerDot done />
                <TrackerDot done />
              </div>
              <TrackerDot done={false} />
            </div>
            <ol className="m-0 flex list-none items-center gap-[var(--bh-space-4xl-20)] p-0">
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
            Track your card
          </Button>
        </section>
      </div>

      <section
        aria-label="Transactions"
        className="flex flex-col gap-[15px] px-[var(--bh-space-xl-12)] pb-[var(--bh-space-3xl-16)] pt-[var(--bh-space-xl-12)]"
      >
        <h2 className="m-0 bh-text-body-lg-semibold text-[var(--bh-content-default)]">Transactions</h2>
        <div className="flex flex-col gap-[var(--bh-space-md-8)]">
          {transactions.map((row) => (
            <Item key={row.name} size="md" variant="muted">
              <ItemMedia variant="default">
                <Avatar size="xl">
                  {row.portrait ? <AvatarImage alt="" src={row.portrait} /> : <AvatarFallback>{row.initials}</AvatarFallback>}
                </Avatar>
              </ItemMedia>
              <ItemContent>
                <ItemTitle>{row.name}</ItemTitle>
                <ItemDescription>{row.when}</ItemDescription>
              </ItemContent>
              <ItemActions>
                <span className="bh-text-body-md-medium text-[var(--bh-content-default)]">{row.amount}</span>
              </ItemActions>
            </Item>
          ))}
        </div>
      </section>
    </div>
  )
}
