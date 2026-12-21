import * as React from "react"
import {
  Bookmark as BookmarkIcon,
  CalendarMonth as CalendarMonthIcon,
  Event as EventIcon,
  EventAvailable as EventAvailableIcon,
  EventBusy as EventBusyIcon,
  Hotel as HotelIcon,
  Share as ShareIcon,
  Star as StarIcon,
  ThumbDown as ThumbDownIcon,
  ThumbUp as ThumbUpIcon,
} from "@nine-thirty-five/material-symbols-react/sharp/500"

import { Button } from "@/components/ui/button"
import { RangeCalendar } from "@/components/ui/date-picker"
import { Input } from "@/components/ui/input"
import { StatusDot } from "@/components/ui/status-dot"
import { Tag } from "@/components/ui/tag"
import { blockClass } from "../../shared/block"

export const meta = {
  summary:
    "A holiday chalet listing: price, rating and facts, a two-month availability calendar and booking, feedback and save cards.",
  components: ["Button", "Range Calendar", "Dot", "Input", "Tag"],
}

const metrics = [
  { label: "Per night", value: "EGP 2,400" },
  { label: "Rating", value: "4.9 / 5" },
  { label: "Sleeps", value: "5 guests" },
]

const facts = [
  { icon: HotelIcon, text: "2 bedrooms · 1 bathroom" },
  { icon: StarIcon, text: "128 reviews" },
  { icon: EventIcon, text: "Open May to October" },
]

const cardClass =
  "flex flex-col rounded-[var(--bh-radius-3xl-16)] border border-[var(--bh-border-default)] bg-[var(--bh-bg-default)] p-[var(--bh-space-5xl-24)] @max-md/block:p-3"

const stay = { from: new Date(2050, 6, 15), to: new Date(2050, 7, 23) }

export function Screen() {
  const availability = React.useRef<HTMLElement>(null)
  const [singleMonth, setSingleMonth] = React.useState(false)
  React.useLayoutEffect(() => {
    const node = availability.current
    if (!node) return
    const observer = new ResizeObserver(([entry]) => setSingleMonth(entry.contentRect.width < 660))
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  const [listName, setListName] = React.useState("Summer 2027")
  const [lists, setLists] = React.useState(["Beach", "Family", "July"])
  const [vote, setVote] = React.useState<"up" | "down" | null>(null)

  return (
    <div className={`${blockClass} flex flex-wrap min-h-full flex-1 items-start gap-[clamp(10px,2%,20px)] bg-[var(--bh-bg-subtle)] p-[var(--bh-space-4xl-20)]`}>
      <main className={`${cardClass} min-w-0 flex-[2_1_780px] gap-[var(--bh-space-6xl-32)]`}>
        <div className="flex items-center justify-between flex-wrap gap-2">
          <h1 className="m-0 bh-text-heading-md-semibold text-[var(--bh-content-default)]">Sea-view chalet</h1>
          <div className="flex items-center gap-[var(--bh-space-xl-12)]">
            <Button size="md">Superhost</Button>
            <Button size="md" variant="outline">
              For rent
            </Button>
          </div>
        </div>

        <dl className="m-0 flex @max-xl/block:flex-wrap @max-xl/block:gap-y-3">
          {metrics.map((metric) => (
            <div
              key={metric.label}
              className="flex flex-1 flex-col gap-[var(--bh-space-sm-6)] border-s border-[var(--bh-border-default)] px-[var(--bh-space-6xl-32)] py-[var(--bh-space-xl-12)] @max-xl/block:px-3 @max-md/block:min-w-[95px] @max-md/block:px-2"
            >
              <dt className="bh-text-body-xs-medium text-[var(--bh-content-subtle)]">{metric.label}</dt>
              <dd className="m-0 bh-text-heading-md-semibold text-[var(--bh-content-default)]">{metric.value}</dd>
            </div>
          ))}
        </dl>

        <section aria-label="About the place" className="flex flex-col gap-[var(--bh-space-xl-12)]">
          <h2 className="m-0 bh-text-heading-xs-semibold text-[var(--bh-content-default)]">About the place</h2>
          <div className="flex gap-[var(--bh-space-5xl-24)] @max-3xl/block:flex-col">
            <p className="m-0 flex-1 whitespace-pre-line bh-text-body-md-regular text-[var(--bh-content-subtle)]">
              {"• Two bedrooms and a living room with a sea view\n• Three minutes on foot to the beach in Ras El Bar\n• Kitchen, washing machine and fast Wi-Fi"}
            </p>
            <ul className="m-0 flex min-w-0 flex-1 @max-3xl/block:border-s-0 @max-3xl/block:ps-0 list-none flex-col gap-[var(--bh-space-sm-6)] border-s border-[var(--bh-border-default)] p-0 ps-[var(--bh-space-4xl-20)]">
              {facts.map((fact) => (
                <li key={fact.text} className="flex items-center gap-[var(--bh-space-sm-6)]">
                  <fact.icon aria-hidden="true" className="size-[18px] shrink-0 text-[var(--bh-content-subtle)]" />
                  <span className="bh-text-body-md-regular text-[var(--bh-content-subtle)]">{fact.text}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section
          aria-label="Availability"
            ref={availability}
          className="flex items-start gap-[var(--bh-space-6xl-32)] rounded-[var(--bh-radius-2xl-12)] border border-[var(--bh-border-subtle)] bg-[var(--bh-bg-subtle)] p-[var(--bh-space-5xl-24)] flex-wrap @max-md/block:gap-4 @max-md/block:border-0 @max-md/block:p-0"
        >
          <RangeCalendar
            defaultValue={stay}
            className="max-w-full"
            showToday={false}
            type={singleMonth ? "single" : "double"}
          />
          <div className="flex min-w-0 flex-1 flex-col items-start gap-[var(--bh-space-3xl-16)] min-w-[175px]">
            <div className="flex flex-col gap-[var(--bh-space-xxs-2)]">
              <h2 className="m-0 bh-text-heading-xs-semibold text-[var(--bh-content-default)]">Availability</h2>
              <p className="m-0 bh-text-body-md-regular text-[var(--bh-content-subtle)]">
                Your summer stay is highlighted. Check-in and check-out days are marked in blue.
              </p>
            </div>
            <ul className="m-0 flex list-none flex-col gap-[var(--bh-space-md-8)] p-0">
              <li className="flex items-center gap-[var(--bh-space-md-8)]">
                <StatusDot color="blue" size="md" />
                <span className="bh-text-body-md-regular text-[var(--bh-content-subtle)]">Your dates · 15 Jul – 23 Aug</span>
              </li>
              <li className="flex items-center gap-[var(--bh-space-md-8)]">
                <EventAvailableIcon aria-hidden="true" className="size-[var(--bh-space-3xl-16)] text-[var(--bh-content-subtle)]" />
                <span className="bh-text-body-md-regular text-[var(--bh-content-subtle)]">Check-in from 2:00 PM</span>
              </li>
              <li className="flex items-center gap-[var(--bh-space-md-8)]">
                <EventBusyIcon aria-hidden="true" className="size-[var(--bh-space-3xl-16)] text-[var(--bh-content-subtle)]" />
                <span className="bh-text-body-md-regular text-[var(--bh-content-subtle)]">Check-out by 12:00 PM</span>
              </li>
            </ul>
            <Button size="md" variant="secondary">
              <CalendarMonthIcon aria-hidden="true" />
              Check other dates
            </Button>
          </div>
        </section>
      </main>

      <aside aria-label="Booking" className="flex min-w-0 flex-[1_1_350px] @max-6xl/block:grid @max-6xl/block:grid-cols-2 @max-3xl/block:grid-cols-1 flex-col gap-[var(--bh-space-3xl-16)]">
        <section className={`${cardClass} gap-[var(--bh-space-5xl-24)] @min-3xl/block:@max-6xl/block:row-span-2`}>
          <div className="flex flex-col gap-[var(--bh-space-md-8)]">
            <h2 className="m-0 bh-text-heading-sm-semibold text-[var(--bh-content-default)]">Want to book this chalet?</h2>
            <p className="m-0 bh-text-body-md-regular text-[var(--bh-content-subtle)]">
              July is almost full. Send a request and the host replies within an hour.
            </p>
          </div>
          <div className="flex flex-col gap-[var(--bh-space-xl-12)]">
            <Button className="w-full" size="lg">
              Request to book
            </Button>
            <Button className="w-full" size="lg" variant="secondary">
              <ShareIcon aria-hidden="true" />
              Share listing
            </Button>
          </div>
        </section>

        <section className={`${cardClass} gap-[var(--bh-space-lg-10)]`}>
          <h2 className="m-0 bh-text-body-md-semibold text-[var(--bh-content-default)]">Saved to your trips!</h2>
          <div className="flex items-center gap-[var(--bh-space-5xl-24)] flex-wrap @max-md/block:gap-3">
            <p className="m-0 flex-1 bh-text-body-md-regular text-[var(--bh-content-subtle)] min-w-[125px]">
              Was this listing accurate? Your answer helps other travellers.
            </p>
            <div className="flex items-center gap-[var(--bh-space-xl-12)]">
              <Button
                aria-label="Yes, accurate"
                aria-pressed={vote === "up"}
                onClick={() => setVote("up")}
                size="icon-lg"
                variant="soft"
              >
                <ThumbUpIcon />
              </Button>
              <Button
                aria-label="No, not accurate"
                aria-pressed={vote === "down"}
                onClick={() => setVote("down")}
                size="icon-lg"
                variant="soft"
              >
                <ThumbDownIcon />
              </Button>
            </div>
          </div>
        </section>

        <section className={`${cardClass} gap-[var(--bh-space-3xl-16)]`}>
          <Button className="w-full" size="lg" variant="secondary">
            <BookmarkIcon aria-hidden="true" />
            Saved
          </Button>
          <div className="flex flex-col gap-[var(--bh-space-md-8)]">
            <h2 className="m-0 bh-text-body-md-semibold text-[var(--bh-content-default)]">Add it to a list?</h2>
            <p className="m-0 bh-text-body-md-regular text-[var(--bh-content-subtle)]">
              Lists help you compare places before you book.
            </p>
          </div>
          <div className="flex flex-col gap-[var(--bh-space-md-8)]">
            <form
              className="flex gap-[var(--bh-space-md-8)]"
              onSubmit={(event) => {
                event.preventDefault()
                const name = listName.trim()
                if (name && !lists.includes(name)) setLists([...lists, name])
              }}
            >
              <div className="min-w-0 flex-1">
                <Input
                  aria-label="List name"
                  className="w-full"
                  onChange={(event) => setListName(event.target.value)}
                  size="md"
                  value={listName}
                />
              </div>
              <Button size="md" type="submit" variant="secondary">
                Add
              </Button>
            </form>
            <div className="flex flex-wrap items-center gap-[var(--bh-space-sm-6)]">
              {lists.map((list) => (
                <Tag key={list} size="xs">
                  {list}
                </Tag>
              ))}
            </div>
          </div>
        </section>
      </aside>
    </div>
  )
}
