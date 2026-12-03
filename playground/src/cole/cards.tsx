import * as React from "react"
import { ChevronRight as ChevronRightIcon } from "@nine-thirty-five/material-symbols-react/rounded/500"
import { Bar, BarChart, Cell, XAxis } from "recharts"

import { Avatar, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { CardSurface } from "@/components/ui/card"
import { ChartContainer } from "@/components/ui/chart"
import { Timeline } from "@/components/ui/expanded/Timeline"
import { Progress } from "@/components/ui/progress"
import { SegmentedControl, SegmentedControlItem } from "@/components/ui/segmented-control"
import {
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRoot,
  TableRowElement,
} from "@/components/ui/table-elements"
import { cn } from "@/lib/utils"

/** One story for every card: a week at a flower shop in Banha. */
const photos = import.meta.glob<string>("../assets/images/nature-*.jpg", { eager: true, import: "default", query: "?url" })
const photo = (index: number) => photos[`../assets/images/nature-${String(index).padStart(2, "0")}.jpg`]
const noop = () => {}

export type ColeSlot = "Header" | "Body" | "Blurb" | "Facts" | "Footer"

/** True inside the card that is taken apart, so its slots carry their names. */
export const ColeLabels = React.createContext(false)

type BoneProps = {
  /** A full-width block instead of hugging its content. */
  block?: boolean
  children: React.ReactNode
  className?: string
  /** Order from the top of the card; later bones turn real later. */
  i?: number
  tone?: "amber" | "blue" | "green"
}

/** A piece of content that can show as a skeleton block: tinted while it loads, then the real thing. */
export function Bone({ block = false, children, className, i = 0, tone = "blue" }: BoneProps) {
  const Element = block ? "div" : "span"
  return (
    <Element className={cn("bh-cole__bone", block && "bh-cole__bone--block", className)} data-tone={tone} style={{ "--i": i } as React.CSSProperties}>
      <Element className="bh-cole__ink">{children}</Element>
    </Element>
  )
}

function Slot({ children, name }: { children: React.ReactNode; name: ColeSlot }) {
  const labelled = React.useContext(ColeLabels)
  return (
    <div className="bh-cole__slot" data-cole-slot={name}>
      {children}
      {labelled ? (
        <Badge aria-hidden="true" badgeStyle="solid" className="bh-cole__label" color="blue" size="xs">{name}</Badge>
      ) : null}
    </div>
  )
}

function Shell({ children, label }: { children: React.ReactNode; label: string }) {
  return <CardSurface aria-label={label} className="bh-cole__card">{children}</CardSurface>
}

function Header({ end, sub, title }: { end?: React.ReactNode; sub: string; title: string }) {
  return (
    <Slot name="Header">
      <div className="flex items-start justify-between gap-[var(--bh-space-xl-12)]">
        <div className="flex min-w-0 flex-col items-start gap-[var(--bh-space-xxs-2)]">
          <Bone tone="amber"><h3 className="m-0 bh-text-body-md-semibold text-[var(--bh-content-default)]">{title}</h3></Bone>
          <Bone i={1} tone="green"><span className="bh-text-body-xs-regular text-[var(--bh-content-subtle)]">{sub}</span></Bone>
        </div>
        {end ? <Bone className="shrink-0" i={1} tone="green">{end}</Bone> : null}
      </div>
    </Slot>
  )
}

function Facts({ i, rows }: { i: number; rows: readonly (readonly [string, string])[] }) {
  return (
    <Slot name="Facts">
      <dl className="m-0 flex flex-col gap-[var(--bh-space-xs-4)]">
        {rows.map(([label, value], index) => (
          <Bone key={label} block i={i + index} tone="green">
            <div className="flex items-baseline gap-[var(--bh-space-xl-12)] bh-text-body-xs-regular">
              <dt className="w-[76px] shrink-0 text-[var(--bh-content-subtle)]">{label}</dt>
              <dd className="m-0 min-w-0 bh-text-body-xs-medium text-[var(--bh-content-default)]">{value}</dd>
            </div>
          </Bone>
        ))}
      </dl>
    </Slot>
  )
}

function Footer({ children, i }: { children: string; i: number }) {
  return (
    <Slot name="Footer">
      <Bone i={i}>
        <Button inline size="sm" tabIndex={-1} variant="link">
          {children}
          <ChevronRightIcon aria-hidden="true" data-icon="inline-end" data-rtl-flip="true" />
        </Button>
      </Bone>
    </Slot>
  )
}

const tableClass = "min-w-0 table-fixed [--bh-table-comfortable-cell-padding-x:var(--bh-space-xs-4)] [--bh-table-comfortable-header-bg:transparent] [--bh-table-comfortable-header-height:var(--bh-space-6xl-32)] [--bh-table-comfortable-min-width:0px] [--bh-table-comfortable-row-height:var(--bh-space-8xl-40)]"
const headClass = "bh-text-body-xs-regular text-[var(--bh-content-subtle)]"
const numberClass = "text-end tabular-nums"

/* Revenue ------------------------------------------------------------ */

type Revenue = { best: string; change: string; days: readonly number[]; peak: number; sub: string; title: string; up: boolean }
const weekdays = ["Mon", "Tue", "Wed", "Thu", "Fri"] as const
const revenues: Revenue[] = [
  { title: "EGP 9,480 weekend sales", sub: "Nov 27–29 · 64 orders", change: "+9%", up: true, days: [52, 38, 61, 70, 86], peak: 1, best: "Friday, EGP 3,120" },
  { title: "EGP 6,900 weekday sales", sub: "Nov 23–26 · 41 orders", change: "−4%", up: false, days: [58, 62, 34, 60, 78], peak: 2, best: "Thursday, EGP 2,040" },
  { title: "EGP 11,350 wedding orders", sub: "November · 9 weddings", change: "+14%", up: true, days: [36, 74, 52, 58, 80], peak: 0, best: "Nov 20, EGP 2,900" },
  { title: "EGP 5,760 subscriptions", sub: "Weekly bunch · 48 homes", change: "+6%", up: true, days: [44, 40, 66, 72, 68], peak: 1, best: "Wednesday, 14 drops" },
]

function RevenueCard({ data }: { data: Revenue }) {
  const points = weekdays.map((day, index) => ({ day, value: data.days[index] }))
  return (
    <Shell label={data.title}>
      <Header
        end={<Badge badgeStyle="light" color={data.up ? "green" : "neutral"} size="xs">{data.change}</Badge>}
        sub={data.sub}
        title={data.title}
      />
      <Slot name="Body">
        <Bone block i={2}>
          <ChartContainer aria-hidden="true" className="h-[104px]">
            <BarChart barCategoryGap={6} data={points} margin={{ bottom: 0, left: 0, right: 0, top: 4 }}>
              <XAxis axisLine={false} dataKey="day" fontSize="var(--bh-text-body-3xs-regular-font-size)" height={18} tickLine={false} tickMargin={4} />
              <Bar dataKey="value" isAnimationActive={false} radius={3}>
                {points.map((point, index) => (
                  <Cell
                    key={point.day}
                    fill={index === data.peak ? "var(--bh-interactive-brand-default)" : "var(--bh-content-subtle)"}
                    fillOpacity={index === data.peak ? 1 : 0.42}
                  />
                ))}
              </Bar>
            </BarChart>
          </ChartContainer>
        </Bone>
      </Slot>
      <Facts i={5} rows={[["Best day", data.best]]} />
    </Shell>
  )
}

/* Delivery slots ------------------------------------------------------ */

type Slots = { branch: 0 | 1; days: readonly (readonly [string, number, number])[]; sub: string }
const branches = ["Corniche", "Souq"] as const
const slotsWeeks: Slots[] = [
  { branch: 0, sub: "Nov 30 – Dec 6", days: [["Mon 30", 18, 24], ["Tue 1", 16, 24], ["Wed 2", 21, 24], ["Thu 3", 24, 24], ["Fri 4", 9, 12], ["Sat 5", 20, 24]] },
  { branch: 1, sub: "Nov 30 – Dec 6", days: [["Mon 30", 12, 18], ["Tue 1", 14, 18], ["Wed 2", 10, 18], ["Thu 3", 18, 18], ["Fri 4", 6, 9], ["Sat 5", 15, 18]] },
  { branch: 0, sub: "Dec 7–13", days: [["Mon 7", 8, 24], ["Tue 8", 11, 24], ["Wed 9", 15, 24], ["Thu 10", 22, 24], ["Fri 11", 12, 12], ["Sat 12", 13, 24]] },
  { branch: 1, sub: "Dec 7–13", days: [["Mon 7", 5, 18], ["Tue 8", 9, 18], ["Wed 9", 7, 18], ["Thu 10", 16, 18], ["Fri 11", 9, 9], ["Sat 12", 11, 18]] },
]

function SlotsCard({ data }: { data: Slots }) {
  return (
    <Shell label="Delivery slots">
      <Header
        end={
          <SegmentedControl aria-label="Branch" density="compact" onValueChange={noop} value={branches[data.branch]}>
            {branches.map((branch) => <SegmentedControlItem key={branch} tabIndex={-1} value={branch}>{branch}</SegmentedControlItem>)}
          </SegmentedControl>
        }
        sub={data.sub}
        title="Delivery slots"
      />
      <Slot name="Body">
        <div className="flex flex-col gap-[var(--bh-space-md-8)]">
          {data.days.map(([day, taken, total], index) => (
            <Bone key={day} block i={2 + index}>
              <div className="flex items-center gap-[var(--bh-space-xl-12)]">
                <span className="w-[48px] shrink-0 bh-text-body-xs-medium text-[var(--bh-content-default)]">{day}</span>
                <Progress
                  aria-label={`${day}: ${taken} of ${total} slots taken`}
                  className="min-w-0 flex-1"
                  labelPosition="none"
                  size="sm"
                  tone={taken === total ? "golden" : "neutral"}
                  value={(taken / total) * 100}
                />
                <span className={cn("w-[62px] shrink-0 text-end tabular-nums bh-text-body-xs-medium", taken === total ? "text-[var(--bh-content-subtle)]" : "text-[var(--bh-content-default)]")}>
                  {taken === total ? "Full" : `${taken} of ${total}`}
                </span>
              </div>
            </Bone>
          ))}
        </div>
      </Slot>
    </Shell>
  )
}

/* Best sellers ------------------------------------------------------- */

type Sellers = { rows: readonly (readonly [string, number, string, string])[]; share: string; sub: string }
const sellerWeeks: Sellers[] = [
  { sub: "Nov 23–29 · 38 bouquets", share: "61% of sales, up from 57%", rows: [["Blue hour", 3, "5,562", "+12%"], ["Friday roses", 7, "4,732", "+4%"], ["Nile garden", 11, "3,765", "−9%"], ["Sunrise bunch", 14, "2,244", "+21%"]] },
  { sub: "Nov 16–22 · 35 bouquets", share: "58% of sales, up from 54%", rows: [["Friday roses", 7, "5,120", "+7%"], ["Corniche mix", 5, "4,060", "+15%"], ["Blue hour", 3, "3,840", "+2%"], ["Mint & white", 9, "1,980", "−3%"]] },
  { sub: "Wedding range · 12 sets", share: "72% of sales, up from 66%", rows: [["Table garland", 16, "6,300", "+18%"], ["Bridal bunch", 2, "5,450", "+9%"], ["Arch flowers", 12, "4,900", "+5%"], ["Buttonholes", 18, "1,260", "−6%"]] },
  { sub: "Plants · 21 kinds", share: "49% of sales, up from 47%", rows: [["Desk fern", 8, "2,880", "+11%"], ["Olive tree", 13, "2,640", "+3%"], ["Jasmine pot", 6, "2,150", "+8%"], ["Basil trio", 19, "940", "−2%"]] },
]

function SellersCard({ data }: { data: Sellers }) {
  return (
    <Shell label="Best sellers">
      <Header sub={data.sub} title="Best sellers" />
      <Slot name="Body">
        <TableRoot className={tableClass} size="comfortable">
          <TableHeader>
            <TableRowElement className="border-b border-[var(--bh-border-subtle)]">
              <TableHead className={headClass}><Bone i={2}><span>Bouquet</span></Bone></TableHead>
              <TableHead className={cn(headClass, numberClass, "w-[72px]")}><Bone i={2}><span>Sales</span></Bone></TableHead>
              <TableHead className={cn(headClass, numberClass, "w-[56px]")}><Bone i={2}><span>WoW</span></Bone></TableHead>
            </TableRowElement>
          </TableHeader>
          <TableBody>
            {data.rows.map(([name, image, sales, change], index) => (
              <TableRowElement key={name}>
                <TableCell>
                  <Bone i={3 + index}>
                    <span className="flex min-w-0 items-center gap-[var(--bh-space-md-8)] bh-text-body-sm-medium text-[var(--bh-content-default)]">
                      <Avatar size="xs"><AvatarImage alt="" src={photo(image)} /></Avatar>
                      <span className="truncate">{name}</span>
                    </span>
                  </Bone>
                </TableCell>
                <TableCell className={numberClass}><Bone i={3 + index}><span className="bh-text-body-sm-medium text-[var(--bh-content-default)]">{sales}</span></Bone></TableCell>
                <TableCell className={numberClass}>
                  <Bone i={3 + index} tone="green">
                    <span className={cn("bh-text-body-xs-medium", change.startsWith("+") ? "text-[var(--bh-content-success-default)]" : "text-[var(--bh-content-subtle)]")}>{change}</span>
                  </Bone>
                </TableCell>
              </TableRowElement>
            ))}
          </TableBody>
        </TableRoot>
      </Slot>
      <Facts i={7} rows={[["Top 4 share", data.share]]} />
      <Footer i={8}>Bouquet report</Footer>
    </Shell>
  )
}

/* Order tracking ------------------------------------------------------ */

type Order = { courier: string; done: number; id: string; status: string; sub: string; times: readonly string[] }
const orderSteps = ["Order placed", "Bouquet tied", "Picked up", "On the way", "Delivered"] as const
const orders: Order[] = [
  { id: "4821", sub: "Delivery · 2 bouquets", status: "On the way", done: 3, times: ["12:02 PM", "12:20 PM", "12:31 PM", "Arriving ~12:50 PM"], courier: "Malek Adel · 1.4 km" },
  { id: "7702", sub: "Delivery · 3 bouquets", status: "On the way", done: 3, times: ["7:05 PM", "7:19 PM", "7:26 PM", "Arriving ~7:48 PM"], courier: "Seif Mahmoud · 2.1 km" },
  { id: "5136", sub: "Delivery · 1 plant", status: "Picked up", done: 2, times: ["8:12 PM", "8:27 PM", "8:33 PM"], courier: "Wesam Tarek · 3.0 km" },
  { id: "9318", sub: "Pick-up · 2 bouquets", status: "Ready", done: 1, times: ["9:42 AM", "9:58 AM"], courier: "Counter · Corniche branch" },
  { id: "6240", sub: "Delivery · wedding set", status: "Delivered", done: 4, times: ["2:10 PM", "3:05 PM", "3:20 PM", "3:41 PM", "4:02 PM"], courier: "Naguib Fawzy · 6.2 km" },
]

function OrderCard({ data }: { data: Order }) {
  return (
    <Shell label={`Order ${data.id}`}>
      <Header
        end={<Badge badgeStyle="light" color={data.status === "Delivered" ? "green" : "blue"} size="xs">{data.status}</Badge>}
        sub={data.sub}
        title={`Order #${data.id}`}
      />
      <Slot name="Body">
        <Timeline
          ariaLabel={`Order ${data.id} progress`}
          className="bh-cole__timeline"
          steps={orderSteps.map((step, index) => ({
            id: step,
            label: (
              <Bone block i={2 + index}>
                <span className="flex w-full items-baseline justify-between gap-[var(--bh-space-md-8)] bh-text-body-xs-medium">
                  <span>{step}</span>
                  <span className="bh-text-body-xs-regular text-[var(--bh-content-subtle)]">{data.times[index] ?? ""}</span>
                </span>
              </Bone>
            ),
            showLine: index < orderSteps.length - 1,
            showPaddingBottom: index < orderSteps.length - 1,
            state: index < data.done ? "finished" : index === data.done ? "active" : "inactive",
          }))}
        />
      </Slot>
      <Facts i={7} rows={[["Courier", data.courier]]} />
      <Footer i={8}>Copy tracking link</Footer>
    </Shell>
  )
}

/* Payouts ------------------------------------------------------------ */

type Payout = { rows: readonly (readonly [string, "Paid" | "In transit" | "Pending", string])[]; sub: string; title: string }
const payoutColor = { "In transit": "blue", Paid: "green", Pending: "neutral" } as const
const payouts: Payout[] = [
  { title: "EGP 2,184 next payout", sub: "Thu, Dec 3 · CIB ··4410", rows: [["Mon, Nov 30", "Paid", "2,418.32"], ["Tue, Dec 1", "Paid", "1,906.04"], ["Thu, Dec 3", "In transit", "2,184.20"], ["Fri, Dec 4", "Pending", "3,050.00"]] },
  { title: "EGP 2,640 next payout", sub: "Wed, Dec 2 · CIB ··0418", rows: [["Fri, Nov 27", "Paid", "1,864.75"], ["Mon, Nov 30", "Paid", "2,022.90"], ["Wed, Dec 2", "In transit", "2,640.25"], ["Thu, Dec 3", "Pending", "2,120.00"]] },
  { title: "EGP 1,720 next payout", sub: "Fri, Dec 4 · Wallet ··9002", rows: [["Sat, Nov 28", "Paid", "1,315.10"], ["Tue, Dec 1", "Paid", "980.00"], ["Fri, Dec 4", "In transit", "1,720.60"], ["Sat, Dec 5", "Pending", "1,400.00"]] },
  { title: "EGP 3,905 next payout", sub: "Sat, Dec 5 · CIB ··4410", rows: [["Sun, Nov 29", "Paid", "3,112.45"], ["Wed, Dec 2", "Paid", "2,760.00"], ["Sat, Dec 5", "In transit", "3,905.80"], ["Sun, Dec 6", "Pending", "2,300.00"]] },
]

function PayoutCard({ data }: { data: Payout }) {
  return (
    <Shell label={data.title}>
      <Header sub={data.sub} title={data.title} />
      <Slot name="Body">
        <TableRoot className={tableClass} size="comfortable">
          <TableHeader>
            <TableRowElement className="border-b border-[var(--bh-border-subtle)]">
              <TableHead className={headClass}><Bone i={2}><span>Arrives</span></Bone></TableHead>
              <TableHead className={cn(headClass, "w-[86px]")}><Bone i={2}><span>Status</span></Bone></TableHead>
              <TableHead className={cn(headClass, numberClass, "w-[76px]")}><Bone i={2}><span>Amount</span></Bone></TableHead>
            </TableRowElement>
          </TableHeader>
          <TableBody>
            {data.rows.map(([day, status, amount], index) => (
              <TableRowElement key={day}>
                <TableCell><Bone i={3 + index}><span className="bh-text-body-sm-medium text-[var(--bh-content-default)]">{day}</span></Bone></TableCell>
                <TableCell><Bone i={3 + index} tone="green"><Badge badgeStyle="light" color={payoutColor[status]} size="xs">{status}</Badge></Bone></TableCell>
                <TableCell className={numberClass}><Bone i={3 + index}><span className="bh-text-body-sm-medium text-[var(--bh-content-default)]">{amount}</span></Bone></TableCell>
              </TableRowElement>
            ))}
          </TableBody>
        </TableRoot>
      </Slot>
      <Footer i={7}>All payouts</Footer>
    </Shell>
  )
}

/* Scheduled posts ----------------------------------------------------- */

type Post = { blurb: string; image: number; rows: readonly (readonly [string, string])[]; sub: string; title: string }
const posts: Post[] = [
  { title: "Fri, Dec 4 · 11:00 AM", sub: "Instagram · Bouquet of the week", image: 3, blurb: "Blue hour is back: morning glories picked at dawn, tied by noon. Order before 3 for same-day delivery in Banha.", rows: [["Tue, Dec 8", "Plant care tips"], ["Fri, Dec 11", "Wedding season"]] },
  { title: "Sat, Dec 5 · 4:30 PM", sub: "Instagram · Weekend special", image: 7, blurb: "Friday roses, still open on Saturday. Two bunches for EGP 320 at the Corniche branch until we run out.", rows: [["Mon, Dec 7", "Behind the counter"], ["Wed, Dec 9", "New arrivals"]] },
  { title: "Tue, Dec 8 · 12:00 PM", sub: "TikTok · Plant care", image: 12, blurb: "Three things your desk fern wants this winter: less water, more light and a turn every Sunday.", rows: [["Thu, Dec 10", "Jasmine pots"], ["Sat, Dec 12", "Gift wrapping"]] },
  { title: "Thu, Dec 10 · 6:00 PM", sub: "Instagram · From the field", image: 16, blurb: "Cut this morning outside Banha and on the shelf by lunch. This week’s field bunch is all whites and greens.", rows: [["Sun, Dec 13", "Holiday orders"], ["Tue, Dec 15", "Meet the growers"]] },
]

function PostCard({ data }: { data: Post }) {
  return (
    <Shell label={`Post scheduled for ${data.title}`}>
      <Header end={<Badge badgeStyle="light" color="neutral" size="xs">Scheduled</Badge>} sub={data.sub} title={data.title} />
      <Slot name="Body">
        <Bone block i={2}>
          <img alt="" className="block aspect-[16/9] w-full rounded-[var(--bh-radius-lg-8)] object-cover" decoding="async" src={photo(data.image)} />
        </Bone>
      </Slot>
      <Slot name="Blurb">
        <Bone block i={4}><p className="m-0 bh-text-body-xs-regular text-pretty text-[var(--bh-content-default)]">{data.blurb}</p></Bone>
      </Slot>
      <Facts i={5} rows={data.rows} />
      <Footer i={7}>All posts</Footer>
    </Shell>
  )
}

/* The catalogue ------------------------------------------------------- */

export const coleKinds = [
  { id: "sellers", name: "Best sellers", parts: "Table, Avatar, Link Button", slots: ["Header", "Body", "Facts", "Footer"], count: sellerWeeks.length, render: (variant: number) => <SellersCard data={sellerWeeks[variant % sellerWeeks.length]} /> },
  { id: "revenue", name: "Revenue", parts: "Chart, Badge", slots: ["Header", "Body", "Facts"], count: revenues.length, render: (variant: number) => <RevenueCard data={revenues[variant % revenues.length]} /> },
  { id: "order", name: "Order tracking", parts: "Timeline, Badge, Link Button", slots: ["Header", "Body", "Facts", "Footer"], count: orders.length, render: (variant: number) => <OrderCard data={orders[variant % orders.length]} /> },
  { id: "payout", name: "Payouts", parts: "Table, Badge, Link Button", slots: ["Header", "Body", "Footer"], count: payouts.length, render: (variant: number) => <PayoutCard data={payouts[variant % payouts.length]} /> },
  { id: "slots", name: "Delivery slots", parts: "Segmented Control, Progress", slots: ["Header", "Body"], count: slotsWeeks.length, render: (variant: number) => <SlotsCard data={slotsWeeks[variant % slotsWeeks.length]} /> },
  { id: "post", name: "Scheduled post", parts: "Badge, Link Button", slots: ["Header", "Body", "Blurb", "Facts", "Footer"], count: posts.length, render: (variant: number) => <PostCard data={posts[variant % posts.length]} /> },
] as const satisfies readonly { count: number; id: string; name: string; parts: string; render: (variant: number) => React.ReactNode; slots: readonly ColeSlot[] }[]

export type ColeKind = (typeof coleKinds)[number]["id"]
const kind = (id: ColeKind) => coleKinds.findIndex((item) => item.id === id)

/** Five columns of [kind, variant]. The third card of the middle column is the one the film takes apart. */
export const coleHero = { column: 2, row: 2 } as const
export const coleColumns: readonly (readonly (readonly [number, number])[])[] = [
  [[kind("revenue"), 0], [kind("slots"), 0], [kind("payout"), 1], [kind("post"), 3], [kind("order"), 4], [kind("sellers"), 3]],
  [[kind("sellers"), 1], [kind("post"), 1], [kind("order"), 1], [kind("revenue"), 2], [kind("slots"), 3], [kind("payout"), 2]],
  [[kind("payout"), 3], [kind("slots"), 1], [kind("sellers"), 0], [kind("order"), 3], [kind("payout"), 0], [kind("post"), 0]],
  [[kind("slots"), 2], [kind("revenue"), 1], [kind("order"), 2], [kind("sellers"), 2], [kind("post"), 0], [kind("revenue"), 3]],
  [[kind("order"), 0], [kind("sellers"), 3], [kind("post"), 2], [kind("slots"), 0], [kind("order"), 3], [kind("payout"), 1]],
]
export const coleCardCount = coleColumns.reduce((total, column) => total + column.length, 0)
