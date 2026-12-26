import { Badge } from "@/components/ui/badge"

import { ComponentPageHeader } from "@/pages/shared/inspector"
import { DocsAnchorNav, DocsSection } from "@/pages/shared/docs"

import { showcaseDay, showcaseItems } from "./showcase-page"

type Tone = "pending" | "accepted" | "live"

export type Exploration = {
  /** What it is and what to look at, one or two sentences. */
  summary: string
  title: string
  href: string
  status?: { label: string; tone: Tone }
}

export type ExplorationSection = {
  id: string
  title: string
  intro: string
  items: Exploration[]
}

const awaitingVerdict = { label: "Awaiting your verdict", tone: "pending" } as const

// Dates and order come from the Showcase list, so the two pages always agree.
const added = new Map(showcaseItems.map((item, index) => [item.href, { date: item.date, index }]))
const newestFirst = (items: Exploration[]) =>
  [...items].sort((a, b) => (added.get(a.href)?.index ?? 0) - (added.get(b.href)?.index ?? 0))

export const explorationSections: ExplorationSection[] = [
  {
    id: "explorations-showing",
    title: "Ways to show the system",
    intro:
      "Full-screen experiments in presenting Banhaten with live components and tokens. Each opens on its own page; use Back to return here.",
    items: newestFirst([
      {
        href: "#breakpoint-ruler",
        status: awaitingVerdict,
        title: "Breakpoint ruler",
        summary:
          "Ten of our examples under a pixel ruler. Drag the edge, or press Play, and every wrap, cut, overflow and layout change drops a mark where it happens. Turn the breakpoints off, or switch to long text or Arabic, to see what they save.",
      },
      {
        href: "#brand",
        status: awaitingVerdict,
        title: "Brand directions",
        summary:
          "Three complete directions for a Banhaten brand, after Gusto’s rebrand: Skyline from the name, Honey from the city and Dot from the mark. Each has a living surface, a line in both languages, lettering, colors, a voice and pieces in use.",
      },
      {
        href: "#ground-up",
        status: awaitingVerdict,
        title: "From the ground up",
        summary:
          "The whole system built in 15 steps from the word on one button, after Michael Nowak’s drafting animation. Every number is measured from the live components, and changing the typeface, height, corner or color measures them again.",
      },
      {
        href: "#anatomy",
        status: awaitingVerdict,
        title: "Anatomy of a card",
        summary:
          "The Upcoming call card rebuilt from its first corner, after Michael Nowak’s and Sarkhan Meshadiev’s drafting animations. Every number is read from the live component and named by its token.",
      },
      {
        href: "#inspect-spacing",
        status: awaitingVerdict,
        title: "Spacing studio",
        summary: "Switch between a search bar, a wireframe and a full gallery. Pick a group to measure its padding and change the gaps between its children.",
      },
      {
        href: "#pulse",
        status: awaitingVerdict,
        title: "Banhaten Pulse",
        summary: "Watch English and Arabic type give way to buttons, a calendar and a guest list for design night in Banha. Each cut follows the music.",
      },
      {
        href: "#morph",
        status: awaitingVerdict,
        title: "Shape shift",
        summary: "One control moves through eight shapes. Pick any two to try the transition, or turn on guides to see how the parts fit.",
      },
      {
        href: "#illustrations/files",
        status: awaitingVerdict,
        title: "File states",
        summary: "Try six illustrated states for files, from an empty folder through upload, recovery and completion.",
      },
      {
        href: "#style-board",
        status: awaitingVerdict,
        title: "Style board",
        summary:
          "Tune the brand color, neutrals, fonts, corners, spacing and shadows, and watch the tokens, components, patterns and 18 cards follow.",
      },
      {
        href: "#focus",
        status: awaitingVerdict,
        title: "In focus",
        summary: "Scroll to bring the basic components into focus, or jump to one by name.",
      },
      {
        href: "#illustrations/diagrams",
        status: awaitingVerdict,
        summary: "Compare twelve animated diagrams in monochrome and green, from file scans to sorting and sync.",
        title: "Line diagrams",
      },
      {
        href: "#illustrations",
        status: awaitingVerdict,
        summary:
          "See how eightfold patterns in fine green lines work for an empty folder, a loading error and a file upload. Compare sizes or save an SVG.",
        title: "State illustrations",
      },
      {
        href: "#popovers",
        status: awaitingVerdict,
        summary:
          "Compare two silent loops built around one Popover. A clock expands into a calendar and a recipient list. A storage meter bends into a dial and then a history chart.",
        title: "Popover in motion",
      },
      {
        href: "#dinner-club",
        status: awaitingVerdict,
        summary:
          "Split a dinner bill: change the guest list, adjust the tip and watch the payments settle one at a time.",
        title: "Dinner club",
      },
      {
        href: "#ping",
        status: awaitingVerdict,
        summary:
          "A 40-second promo. A bell opens an invitation, then a concert ticket and a music player, and the last eight windows form the Banhaten mark.",
        title: "Banhaten Ping",
      },
      {
        href: "#signal",
        status: awaitingVerdict,
        summary:
          "The mark stays in place as a street sign, a woven patch and a dashboard flash past. Listen for the cuts slowing down with the percussion in this 20-second film.",
        title: "Banhaten Signal",
      },
      {
        href: "#orbit",
        status: awaitingVerdict,
        summary:
          "Follow the logo through English and Arabic controls, an orbit of icons and a Nile sunset that shrinks into a phone screen. The Confetti component fires on the final beat.",
        title: "Banhaten Orbit",
      },
      {
        href: "#mark-reel",
        status: awaitingVerdict,
        summary:
          "Watch how the logo fits into avatars, tabs and an Arabic button as the seven-second reel cuts between 22 designs.",
        title: "Banhaten Mark",
      },
      {
        href: "#store-film",
        status: awaitingVerdict,
        summary:
          "A 20-second tour of the Online store dashboard. The camera moves in on weekly orders as the view switches from light to dark.",
        title: "Store in motion",
      },
      {
        href: "#craft",
        status: awaitingVerdict,
        summary:
          "Proof chapters: elevation on any surface, a spacing X-ray, control sizes, ten brands, LTR and RTL side by side, zoomed details, a part inspector and components built step by step.",
        title: "Craft",
      },
      {
        href: "#reveal",
        status: { label: "Second version accepted", tone: "accepted" },
        summary:
          "A blueprint film that draws cards, menus and payments and turns each one real in place, plus generation effects on the Elements cards and whole screens.",
        title: "Reveal",
      },
      {
        href: "#wall",
        status: awaitingVerdict,
        summary:
          "The Twitter version: one screen of small tiles telling one story, each component playing itself after a skeleton start.",
        title: "Live wall",
      },
      {
        href: "#cole",
        status: awaitingVerdict,
        summary:
          "Cards traced from a blueprint into a live wall, then one card taken apart into its slots and refilled as five other kinds of card.",
        title: "Cole version",
      },
      {
        href: "#wireframe",
        status: awaitingVerdict,
        summary:
          "One assistant panel drawn as a glowing wireframe on a dark floor, with measurements, then turned into the real components and lifted as a slab.",
        title: "Wireframe reveal",
      },
      {
        href: "#one-more-test",
        status: awaitingVerdict,
        summary:
          "A token test: a whole CRM (Accounts with filters, board and forecast, Insights, Apps, Settings, Copilot, the account panel and a command palette) rebuilt from a reference with Banhaten tokens only and no library components, in light and dark.",
        title: "One more test",
      },
      {
        href: "#morph/library",
        status: awaitingVerdict,
        summary:
          "Eight controls shown as one thing changing shape: checkbox, toggle, stepper, segmented control, three sliders and a radio morph into each other, with an X-ray of sizes and tokens read from the live parts.",
        title: "Shape shift · Library",
      },
      {
        href: "#film",
        status: awaitingVerdict,
        summary:
          "A 28-second film after Plane’s Propel launch: type weights and scale, single components shown large, surfaces, icon sizes, the ten brand themes, then whole screens and an end card. One clock, so it can be scrubbed and recorded.",
        title: "Showcase film",
      },
      {
        href: "#dimensional-drawing",
        status: awaitingVerdict,
        summary:
          "A component drawn like hardware, after Enes Ozturk’s dimensional-drawing skill: a plan with every distance named, exploded layers, detail views and tables that tie each code to its token. Modal, Card and Button, all measured from the live component.",
        title: "Dimensional drawing",
      },
    ]),
  },
  {
    id: "explorations-covers",
    title: "Covers and landing pages",
    intro: "Ways to introduce Banhaten to people who have not seen it yet.",
    items: newestFirst([
      {
        href: "#bento",
        status: awaitingVerdict,
        summary:
          "Explore Banhaten’s features tile by tile in Highlights, then customize a live example in Studio.",
        title: "Bento",
      },
      {
        href: "#inspect",
        status: { label: "Live", tone: "live" },
        summary:
          "Cycle through the color themes and hover over “Design System” to see its outline.",
        title: "Inspect Banhaten",
      },
      {
        href: "#covers",
        status: { label: "Pick one of D1–D6", tone: "pending" },
        summary:
          "Product covers D1–D6 made from live product screens. The first round, A–F, is under Earlier options at the bottom.",
        title: "Covers",
      },
      {
        href: "#welcome",
        summary:
          "The landing page: a profile card with big and small showcase cards, and a Cards / Components switch. The look changes every 2 seconds.",
        title: "Card landing page",
      },
      {
        href: "#landing",
        status: { label: "Live", tone: "live" },
        summary: "The October component gallery: widgets for money, people, work and settings.",
        title: "Component gallery",
      },
    ]),
  },
]

const toneBadge = {
  accepted: { badgeStyle: "light", color: "green" },
  live: { badgeStyle: "light", color: "neutral" },
  pending: { badgeStyle: "light", color: "amber" },
} as const

function ExplorationCard({ item }: { item: Exploration }) {
  const date = added.get(item.href)?.date
  return (
    <a
      className="flex min-w-0 flex-col gap-2 rounded-lg border border-border bg-card p-4 transition-colors hover:bg-accent"
      data-exploration={item.href.slice(1)}
      href={item.href}
    >
      <span className="flex min-w-0 flex-wrap items-center justify-between gap-2">
        <span className="text-sm font-semibold">{item.title}</span>
        {item.status ? (
          <Badge size="sm" {...toneBadge[item.status.tone]}>
            {item.status.label}
          </Badge>
        ) : null}
      </span>
      <span className="text-sm leading-6 text-muted-foreground">{item.summary}</span>
      {date ? (
        <time className="mt-auto text-xs text-muted-foreground" dateTime={date}>{showcaseDay(date)}</time>
      ) : null}
    </a>
  )
}

export function ExplorationsPage() {
  return (
    <section id="explorations" className="pb-8">
      <ComponentPageHeader
        title="Explorations"
        description="Review the latest films, interactive experiments, covers and landing pages."
      />

      <DocsAnchorNav
        items={explorationSections.map((section) => ({
          href: `#${section.id}`,
          label: section.title,
        }))}
      />

      {explorationSections.map((section) => (
        <DocsSection key={section.id} id={section.id} title={section.title}>
          <p className="-mt-2 mb-4 max-w-3xl text-sm leading-6 text-muted-foreground">{section.intro}</p>
          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
            {section.items.map((item) => (
              <ExplorationCard item={item} key={item.href} />
            ))}
          </div>
        </DocsSection>
      ))}
    </section>
  )
}
