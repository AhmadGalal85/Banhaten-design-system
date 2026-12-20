import * as React from "react"

import tokenCatalogJson from "../../../tokens/banhaten.tokens.json"
import {
  SegmentedControl,
  SegmentedControlItem,
} from "@/components/ui/segmented-control"
import {
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableHeader,
  TableRoot,
  TableRowElement,
} from "@/components/ui/table-elements"
import { cn } from "@/lib/utils"
import { ComponentPageHeader } from "../playground/shared"
import { FirstForm } from "./first-form"
import { FoundationCanvas, FoundationSection, TokenPopover } from "./foundation-kit"

type NumberToken = { type: "number"; value: number }
const numbers = (tokenCatalogJson as unknown as { tokens: { numbers: Record<string, NumberToken> } })
  .tokens.numbers

function scaleTokens(prefix: "width/" | "breakpoint/") {
  return Object.entries(numbers)
    .filter(([path]) => path.startsWith(prefix))
    .map(([path, token]) => ({
      path,
      name: path.slice(prefix.length).replace(/-\d+$/, ""),
      value: Number(token.value),
      cssVar: `--bh-${path.replace(/\//g, "-")}`,
    }))
    .sort((a, b) => a.value - b.value)
}

export const widthTokens = scaleTokens("width/")
export const breakpointTokens = scaleTokens("breakpoint/")

/** What each step of the width scale is for. Keep in step with docs/design-system/layout.md. */
export const widthUses: Record<string, string> = {
  "4xs": "Menus, small popovers",
  "3xs": "Date picker, hover card",
  "2xs": "Medium popover, scrubber, sidebar",
  xs: "Inputs, select, textarea, slider, narrow sheet",
  sm: "AI and chat blocks, large popover, side panel",
  md: "Small modal, cards, chat panel",
  lg: "Alerts, file upload, wide side panel",
  xl: "Medium modal, long text",
  "2xl": "Large modal, command menu",
  "3xl": "Chat thread column",
}

type WindowClass = "compact" | "medium" | "expanded"

export const windowClasses: {
  id: WindowClass
  title: string
  range: string
  columns: number
  margin: number
  gutter: number
  frame: number
}[] = [
  { id: "compact", title: "Compact", range: "Below 640", columns: 4, margin: 16, gutter: 16, frame: 360 },
  { id: "medium", title: "Medium", range: "640 to 1023", columns: 8, margin: 24, gutter: 24, frame: 720 },
  { id: "expanded", title: "Expanded", range: "1024 and up", columns: 12, margin: 32, gutter: 24, frame: 1280 },
]

const sampleSpans: Record<WindowClass, number[][]> = {
  compact: [[4], [2, 2], [1, 3]],
  medium: [[8], [4, 4], [3, 5], [2, 2, 2, 2]],
  expanded: [[12], [6, 6], [4, 4, 4], [3, 9], [3, 3, 3, 3]],
}

export const contentWidths = [
  { name: "Long text", token: "--bh-layout-prose-max", value: 576, note: "About 70 characters at 15px." },
  { name: "Chat thread", token: "--bh-layout-thread-max", value: 768, note: "Same column as ChatGPT, Claude and Gemini." },
  { name: "Page", token: "--bh-layout-page-max", value: 1280, note: "Page content stops growing here." },
]

/** Widths that predate the scale and moved onto it on 21 November 2026. */
export const movedToScale: [component: string, before: string, now: string][] = [
  ["Menu","228","4xs 224"],
  ["Menu item (default, multiline)","355, 402","sm 384"],
  ["Date picker trigger","260","3xs 256"],
  ["Stepped slider","248","3xs 256"],
  ["Sidebar","280","2xs 288"],
  ["Sidebar user preview","232","4xs 224"],
  ["Checkbox card, Radio card","338","xs 320"],
  ["File Upload (small)","343","xs 320"],
  ["Thinking Reasoning","360","sm 384"],
  ["Progress slider md","360","sm 384"],
  ["Steps (vertical items)","400","sm 384"],
  ["Steps (vertical)","240","3xs 256"],
  ["Card (vertical)","420","md 448"],
  ["Modal and Alert Dialog sm","440","md 448"],
  ["Alert (compact, expandable)","470, 500","lg 512"],
  ["Progress slider lg","472","lg 512"],
  ["File Upload","500","lg 512"],
  ["Slideout","340, 400, 500","xs 320, sm 384, lg 512"],
  ["Slideout on mobile","375","Fills its screen"],
  ["Modal and Alert Dialog md","560","xl 576"],
  ["Activity Feed, Timeline (narrow)","600","xl 576"],
  ["Command","640","2xl 672"],
  ["Modal and Alert Dialog lg","700","2xl 672"],
  ["Card (horizontal), Steps (horizontal), Timeline (horizontal)","1020, 900, 1000","Fill the container"],
]

export const layoutRules = [
  ["One width scale", "Every fixed width comes from the width scale. Nothing in between, and no widths built by adding spacing steps."],
  ["Fill by default", "Inline components (cards, alerts, inputs, AI blocks) fill their container. Their scale width is a default and the Figma display width."],
  ["Fixed only when floating", "Popovers, menus, tooltips, modals, sheets and toasts take a fixed scale width, capped at the screen width minus 32."],
  ["One width per family", "Components in the same family share a width, so a Tool Call, an Approval card and a Chat Message line up."],
  ["Hug, don't measure", "Things that size to their text, like buttons and chips, hug their content. Never hard-code a measured width."],
  ["Change shape on small screens", "Below 640, modals and side panels become full-width or bottom sheets instead of shrinking."],
] as const

export function LayoutPage() {
  React.useEffect(() => {
    const id = window.location.hash.slice(1)
    if (id.startsWith("layout-")) document.getElementById(id)?.scrollIntoView()
  }, [])

  return (
    <section id="layout" className="@container/page pb-8">
      <ComponentPageHeader
        title="Layout"
        description="Breakpoints, the page grid, app regions and the width scale every page and component uses."
      />
      <BreakpointsSection />
      <GridSection />
      <FormLayoutSection />
      <RegionsSection />
      <ContentWidthsSection />
      <WidthScaleSection />
      <RulesSection />
      <MovedSection />
    </section>
  )
}

function BreakpointsSection() {
  const max = 1792
  const bands = [
    { title: "Compact", from: 0, to: 640, className: "bg-[var(--bh-bg-accent-rose-soft)]" },
    { title: "Medium", from: 640, to: 1024, className: "bg-[var(--bh-bg-accent-purple-soft)]" },
    { title: "Expanded", from: 1024, to: max, className: "bg-[var(--bh-bg-accent-sky-soft)]" },
  ]

  return (
    <FoundationSection
      id="layout-breakpoints"
      title="Breakpoints"
      description="Five breakpoints, the same as Tailwind's defaults, group screens into three window sizes."
    >
      <FoundationCanvas className="grid gap-6">
        <div className="grid gap-2" aria-hidden="true">
          <div className="relative flex h-10 overflow-hidden rounded-md border border-border">
            {bands.map((band) => (
              <div
                key={band.title}
                className={cn("flex items-center justify-center text-xs font-semibold", band.className)}
                style={{ width: `${((band.to - band.from) / max) * 100}%` }}
              >
                {band.title}
              </div>
            ))}
          </div>
          <div className="relative h-8">
            {breakpointTokens.map((token) => (
              <span
                key={token.path}
                className="absolute top-0 flex -translate-x-1/2 flex-col items-center text-[11px] leading-4 tabular-nums text-muted-foreground"
                style={{ left: `${(token.value / max) * 100}%` }}
              >
                <span className="h-2 w-px bg-[var(--bh-border-strong)]" />
                <span className="font-medium text-foreground">{token.name}</span>
                <span className="hidden @md:inline">{token.value}</span>
              </span>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2 @lg:grid-cols-5">
          {breakpointTokens.map((token) => (
            <TokenPopover
              key={token.path}
              label={`${token.path} details`}
              details={{
                title: token.path,
                rows: [
                  ["Min width", `${token.value}px`],
                  ["Tailwind", `${token.name}:`],
                ],
                cssVar: token.cssVar,
                utility: `@media (min-width: ${token.value}px)`,
              }}
            >
              <span className="grid gap-0.5 rounded-lg border border-border px-3 py-2 transition-colors group-hover/token:bg-[var(--bh-bg-subtle-hover)]">
                <span className="text-sm font-semibold">{token.name}</span>
                <span className="text-xs tabular-nums text-muted-foreground">{token.value}px and up</span>
              </span>
            </TokenPopover>
          ))}
        </div>

        <TableContainer>
          <TableRoot className="min-w-[32rem]" size="comfortable">
            <TableHeader>
              <TableRowElement>
                <TableHead>Window</TableHead>
                <TableHead>Width</TableHead>
                <TableHead>Columns</TableHead>
                <TableHead>Margin</TableHead>
                <TableHead>Gutter</TableHead>
              </TableRowElement>
            </TableHeader>
            <TableBody>
              {windowClasses.map((item) => (
                <TableRowElement key={item.id} className="border-t border-border">
                  <TableCell className="font-medium">{item.title}</TableCell>
                  <TableCell className="tabular-nums">{item.range}</TableCell>
                  <TableCell className="tabular-nums">{item.columns}</TableCell>
                  <TableCell className="tabular-nums">{item.margin}</TableCell>
                  <TableCell className="tabular-nums">{item.gutter}</TableCell>
                </TableRowElement>
              ))}
            </TableBody>
          </TableRoot>
        </TableContainer>
      </FoundationCanvas>
    </FoundationSection>
  )
}

function FormLayoutSection() {
  const [phone, setPhone] = React.useState(true)
  return (
    <FoundationSection id="layout-form" title="A standalone form"
      description="At 360 px, leave 16 px on each side for a 328 px form. On wider screens, stop at width/sm-384. Use lg (40 px) for the inputs and the main action.">
      <FoundationCanvas tone="grouped" className="grid min-w-0 gap-4">
        <SegmentedControl aria-label="Form layout" className="justify-self-center" density="compact"
          value={phone ? "phone" : "desktop"} onValueChange={(value) => { if (value) setPhone(value === "phone") }}>
          <SegmentedControlItem value="phone">Phone</SegmentedControlItem>
          <SegmentedControlItem value="desktop">Desktop</SegmentedControlItem>
        </SegmentedControl>
        <div className={cn("mx-auto w-full min-w-0 rounded-xl bg-card py-8 shadow-[var(--elevation-01)]", phone ? "max-w-[360px] px-4" : "px-8")}>
          <FirstForm />
        </div>
        <p className="mx-auto max-w-prose text-sm text-muted-foreground">
          Keep a heading and its explanation close with <code>space/md-8</code>. Use <code>space/3xl-16</code> between controls and <code>space/5xl-24</code> before a new group.
        </p>
      </FoundationCanvas>
    </FoundationSection>
  )
}

function GridSection() {
  const [windowClass, setWindowClass] = React.useState<WindowClass>("expanded")
  const active = windowClasses.find((item) => item.id === windowClass)!

  return (
    <FoundationSection
      id="layout-grid"
      title="Grid"
      description="Use the column grid for dashboards, forms and card grids. App regions sit outside it."
    >
      <FoundationCanvas tone="grouped" className="grid gap-4">
        <SegmentedControl
          aria-label="Window size"
          className="justify-self-start"
          density="compact"
          value={windowClass}
          onValueChange={(value) => value && setWindowClass(value as WindowClass)}
        >
          {windowClasses.map((item) => (
            <SegmentedControlItem key={item.id} value={item.id}>
              {item.title}
            </SegmentedControlItem>
          ))}
        </SegmentedControl>

        <div
          className="relative mx-auto w-full overflow-hidden rounded-lg border border-border bg-card"
          data-window-class={windowClass}
          style={{ maxWidth: active.frame, paddingInline: active.margin, paddingBlock: active.margin }}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 grid"
            style={{
              gridTemplateColumns: `repeat(${active.columns}, minmax(0, 1fr))`,
              columnGap: active.gutter,
              paddingInline: active.margin,
            }}
          >
            {Array.from({ length: active.columns }, (_, index) => (
              <span key={index} className="bg-[var(--bh-bg-accent-rose-soft)]" />
            ))}
          </div>
          <div className="relative grid gap-3">
            {sampleSpans[windowClass].map((row, rowIndex) => (
              <div
                key={rowIndex}
                className="grid"
                style={{ gridTemplateColumns: `repeat(${active.columns}, minmax(0, 1fr))`, columnGap: active.gutter }}
              >
                {row.map((span, index) => (
                  <div
                    key={index}
                    className="flex h-10 items-center justify-center rounded-md border border-[var(--bh-border-accent-rose-strong)] bg-card/80 text-xs font-medium tabular-nums"
                    style={{ gridColumn: `span ${span} / span ${span}` }}
                  >
                    {span}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
        <p className="text-xs text-muted-foreground">
          {active.title}: {active.columns} columns, {active.margin}px margins, {active.gutter}px gutters.
          Tokens: <code>--bh-layout-columns-{active.id}</code>, <code>--bh-layout-margin-{active.id}</code>,{" "}
          <code>--bh-layout-gutter-{active.id}</code>.
        </p>
      </FoundationCanvas>
    </FoundationSection>
  )
}

function RegionsSection() {
  const regions = [
    { name: "Sidebar", width: "288", token: "--bh-layout-sidebar-width", basis: 288, tone: "purple" },
    { name: "Main", width: "Fills the rest, content up to 1280", token: "--bh-layout-page-max", basis: 0, tone: "sky" },
    { name: "Side panel", width: "384, or 512 wide", token: "--bh-layout-panel-width", basis: 384, tone: "rose" },
  ] as const
  const toneClass = {
    purple: "bg-[var(--bh-bg-accent-purple-soft)] border-[var(--bh-border-accent-purple-strong)]",
    sky: "bg-[var(--bh-bg-accent-sky-soft)] border-[var(--bh-border-accent-sky-strong)]",
    rose: "bg-[var(--bh-bg-accent-rose-soft)] border-[var(--bh-border-accent-rose-strong)]",
  }

  return (
    <FoundationSection
      id="layout-regions"
      title="App regions"
      description="The app shell has three regions. The sidebar and side panel keep their width; the main area takes what is left."
    >
      <FoundationCanvas className="grid gap-4">
        <div aria-hidden="true" className="flex h-44 gap-2 rounded-lg border border-border bg-[var(--bh-bg-grouped)] p-2">
          {regions.map((region) => (
            <div
              key={region.name}
              className={cn(
                "flex min-w-0 items-start rounded-md border p-2 text-xs font-semibold",
                toneClass[region.tone]
              )}
              style={region.basis ? { flex: `${region.basis} 0 0` } : { flex: "900 0 0" }}
            >
              {region.name}
            </div>
          ))}
        </div>
        <div className="grid gap-2 @lg:grid-cols-3">
          {regions.map((region) => (
            <div key={region.name} className="grid gap-0.5 rounded-lg border border-border px-3 py-2">
              <span className="text-sm font-semibold">{region.name}</span>
              <span className="text-xs text-muted-foreground">{region.width}</span>
              <code className="truncate text-xs text-muted-foreground">{region.token}</code>
            </div>
          ))}
        </div>
      </FoundationCanvas>
    </FoundationSection>
  )
}

function ContentWidthsSection() {
  return (
    <FoundationSection
      id="layout-content"
      title="Content widths"
      description="Text and threads stop growing at these widths so lines stay easy to read."
    >
      <FoundationCanvas className="grid gap-3">
        {contentWidths.map((item) => (
          <div key={item.token} className="grid gap-1.5">
            <div className="flex flex-wrap items-baseline justify-between gap-x-3">
              <span className="text-sm font-semibold">
                {item.name} <span className="font-normal tabular-nums text-muted-foreground">{item.value}px</span>
              </span>
              <code className="text-xs text-muted-foreground">{item.token}</code>
            </div>
            <div className="h-5 overflow-hidden rounded-[2px] bg-[var(--bh-bg-muted)]" aria-hidden="true">
              <div
                className="h-full rounded-[2px] bg-[var(--bh-bg-accent-sky-soft)] shadow-[inset_0_0_0_1px_var(--bh-border-accent-sky-strong)]"
                style={{ width: `${(item.value / 1280) * 100}%` }}
              />
            </div>
            <p className="text-xs text-muted-foreground">{item.note}</p>
          </div>
        ))}
      </FoundationCanvas>
    </FoundationSection>
  )
}

function WidthScaleSection() {
  return (
    <FoundationSection
      id="layout-widths"
      title="Width scale"
      description="Ten widths on the 8px grid, named like Tailwind's container sizes. Bars are drawn at real size."
    >
      <FoundationCanvas className="grid gap-1 p-2 sm:p-3">
        {widthTokens.map((token) => (
          <TokenPopover
            key={token.path}
            label={`${token.path} details`}
            details={{
              title: token.path,
              rows: [
                ["Value", `${token.value}px`],
                ["Tailwind", `max-w-${token.name === "4xs" ? "56" : token.name}`],
                ["Used for", widthUses[token.name] ?? "—"],
              ],
              cssVar: token.cssVar,
              utility: `w-[var(${token.cssVar})]`,
            }}
          >
            <span className="grid gap-1.5 rounded-md px-2 py-2 transition-colors group-hover/token:bg-[var(--bh-bg-subtle-hover)] @md:grid-cols-[13rem_minmax(0,1fr)] @md:items-center @md:gap-3">
              <span className="grid">
                <span className="flex items-baseline gap-2">
                  <span className="text-sm font-semibold">{token.name}</span>
                  <span className="text-xs tabular-nums text-muted-foreground">{token.value}px</span>
                </span>
                <span className="text-xs text-muted-foreground">{widthUses[token.name]}</span>
              </span>
              <span className="flex min-w-0 items-center overflow-hidden">
                <span
                  aria-hidden="true"
                  className="block h-5 shrink-0 rounded-[2px] bg-[var(--bh-bg-accent-sky-soft)] shadow-[inset_0_0_0_1px_var(--bh-border-accent-sky-strong)]"
                  style={{ width: `var(${token.cssVar})` }}
                />
              </span>
            </span>
          </TokenPopover>
        ))}
      </FoundationCanvas>
    </FoundationSection>
  )
}

function RulesSection() {
  return (
    <FoundationSection id="layout-rules" title="Rules">
      <ol className="grid gap-3 @lg:grid-cols-2">
        {layoutRules.map(([title, body], index) => (
          <li key={title} className="grid gap-1 rounded-xl border border-border bg-card p-4">
            <span className="text-sm font-semibold">
              {index + 1}. {title}
            </span>
            <span className="text-sm text-muted-foreground">{body}</span>
          </li>
        ))}
      </ol>
    </FoundationSection>
  )
}

function MovedSection() {
  return (
    <FoundationSection
      id="layout-moved"
      title="Moved onto the scale"
      description="These widths predate the rules and moved onto the scale in code and in Figma."
    >
      <TableContainer>
        <TableRoot className="min-w-[32rem]" size="comfortable">
          <TableHeader>
            <TableRowElement>
              <TableHead>Component</TableHead>
              <TableHead>Before</TableHead>
              <TableHead>Now</TableHead>
            </TableRowElement>
          </TableHeader>
          <TableBody>
            {movedToScale.map(([component, today, target]) => (
              <TableRowElement key={component} className="border-t border-border">
                <TableCell className="font-medium">{component}</TableCell>
                <TableCell className="tabular-nums">{today}</TableCell>
                <TableCell>{target}</TableCell>
              </TableRowElement>
            ))}
          </TableBody>
        </TableRoot>
      </TableContainer>
    </FoundationSection>
  )
}
