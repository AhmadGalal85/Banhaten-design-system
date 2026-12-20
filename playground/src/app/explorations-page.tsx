import { Badge } from "@/components/ui/badge"

import { ComponentPageHeader } from "../pages/shared/inspector"
import { DocsAnchorNav, DocsSection } from "../pages/shared/docs"
import { exampleSeeds } from "./examples/categories"
import { getNavItem, type PlaygroundPage } from "./navigation"

/**
 * One place to review everything we are trying out. Full-screen pages are
 * routed in main.tsx and live outside the docs shell, so they are linked
 * here by hash; docs pages are linked through their nav items.
 */

type Tone = "pending" | "accepted" | "live"

export type Exploration = {
  /** What it is and what to look at, one or two sentences. */
  summary: string
  title: string
  href: string
  /** When it was built or last changed. */
  date?: string
  /** Opens on its own page, outside the docs shell. */
  fullScreen?: boolean
  status?: { label: string; tone: Tone }
}

export type ExplorationSection = {
  id: string
  title: string
  intro: string
  items: Exploration[]
}

const awaitingVerdict = { label: "Awaiting your verdict", tone: "pending" } as const


function docsLink(page: PlaygroundPage, summary: string, extra: Partial<Exploration> = {}): Exploration {
  const item = getNavItem(page)
  return { href: item.href, summary, title: item.label, ...extra }
}

export const explorationSections: ExplorationSection[] = [
  {
    id: "explorations-showing",
    title: "Ways to show the system",
    intro:
      "Full-screen experiments in presenting Banhaten with live components and tokens. Each opens on its own page; use Back to return here.",
    items: [
      {
        date: "20 Dec 2026",
        fullScreen: true,
        href: "#store-film",
        status: awaitingVerdict,
        summary:
          "A 20-second tour of the Online store dashboard. The camera moves in on weekly orders as the view switches from light to dark.",
        title: "Store in motion",
      },
      {
        date: "28 Nov 2026",
        fullScreen: true,
        href: "#craft",
        status: awaitingVerdict,
        summary:
          "Proof chapters: elevation on any surface, a spacing X-ray, control sizes, ten brands, LTR and RTL side by side, zoomed details, a part inspector and components built step by step.",
        title: "Craft",
      },
      {
        date: "2 Dec 2026",
        fullScreen: true,
        href: "#reveal",
        status: { label: "Second version accepted", tone: "accepted" },
        summary:
          "A blueprint film that draws cards, menus and payments and turns each one real in place, plus generation effects on the Elements cards and whole screens.",
        title: "Reveal",
      },
      {
        date: "2 Dec 2026",
        fullScreen: true,
        href: "#wall",
        status: awaitingVerdict,
        summary:
          "The Twitter version: one screen of small tiles telling one story, each component playing itself after a skeleton start.",
        title: "Live wall",
      },
      {
        date: "2 Dec 2026",
        fullScreen: true,
        href: "#cole",
        status: awaitingVerdict,
        summary:
          "Cards traced from a blueprint into a live wall, then one card taken apart into its slots and refilled as five other kinds of card.",
        title: "Cole version",
      },
      {
        date: "4 Dec 2026",
        fullScreen: true,
        href: "#wireframe",
        status: awaitingVerdict,
        summary:
          "One assistant panel drawn as a glowing wireframe on a dark floor, with measurements, then turned into the real components and lifted as a slab.",
        title: "Wireframe reveal",
      },
      {
        date: "7 Dec 2026",
        fullScreen: true,
        href: "#one-more-test",
        status: awaitingVerdict,
        summary:
          "A token test: a whole CRM (Accounts with filters, board and forecast, Insights, Apps, Settings, Copilot, the account panel and a command palette) rebuilt from a reference with Banhaten tokens only and no library components, in light and dark.",
        title: "One more test",
      },
      {
        date: "7 Dec 2026",
        fullScreen: true,
        href: "#morph",
        status: awaitingVerdict,
        summary:
          "Eight controls shown as one thing changing shape: checkbox, toggle, stepper, segmented control, three sliders and a radio morph into each other, with an X-ray of sizes and tokens read from the live parts.",
        title: "Shape shift",
      },
      {
        date: "7 Dec 2026",
        fullScreen: true,
        href: "#film",
        status: awaitingVerdict,
        summary:
          "A 28-second film after Plane’s Propel launch: type weights and scale, single components shown large, surfaces, icon sizes, the ten brand themes, then whole screens and an end card. One clock, so it can be scrubbed and recorded.",
        title: "Showcase film",
      },
      {
        date: "7 Dec 2026",
        fullScreen: true,
        href: "#dimensional-drawing",
        status: awaitingVerdict,
        summary:
          "A component drawn like hardware, after Enes Ozturk’s dimensional-drawing skill: a plan with every distance named, exploded layers, detail views and tables that tie each code to its token. Modal, Card and Button, all measured from the live component.",
        title: "Dimensional drawing",
      },
    ],
  },
  {
    id: "explorations-covers",
    title: "Covers and landing pages",
    intro: "Ways to introduce Banhaten to people who have not seen it yet.",
    items: [
      {
        date: "15 Dec 2026",
        fullScreen: true,
        href: "#bento",
        status: awaitingVerdict,
        summary:
          "Explore Banhaten’s features tile by tile in Highlights, then customize a live example in Studio.",
        title: "Bento",
      },
      {
        date: "14 Dec 2026",
        fullScreen: true,
        href: "#inspect",
        status: { label: "In the top bar", tone: "live" },
        summary:
          "Cycle through the color themes and hover over “Design System” to see its outline.",
        title: "Inspect Banhaten",
      },
      {
        date: "1 Dec 2026",
        fullScreen: true,
        href: "#covers",
        status: { label: "Pick one of D1–D6", tone: "pending" },
        summary:
          "Product covers D1–D6 made from real Examples screens. The first round, A–F, is under Earlier options at the bottom.",
        title: "Covers",
      },
      {
        date: "27 Nov 2026",
        fullScreen: true,
        href: "#welcome",
        summary:
          "The landing page: a profile card with big and small showcase cards, and a Cards / Components switch. The look changes every 2 seconds.",
        title: "Card landing page",
      },
      {
        date: "12 Oct 2026",
        fullScreen: true,
        href: "#landing",
        status: { label: "In the top bar", tone: "live" },
        summary: "The October component gallery: widgets for money, people, work and settings.",
        title: "Component gallery",
      },
    ],
  },
  {
    id: "explorations-screens",
    title: "Screens and templates",
    intro: "Whole screens built only from library components. These open inside the docs.",
    items: [
      docsLink(
        "examples",
        `All ${exampleSeeds.length} screens from the Figma Examples page, rebuilt in code and filterable by category.`,
        { date: "1 Dec 2026" }
      ),
    ],
  },
  {
    id: "explorations-changes",
    title: "Component pages changed since 0.14.0",
    intro: "Work that is not released yet, from the Unreleased part of the changelog.",
    items: [
      docsLink("featured-icon", "New (beta): an icon on a tinted tile."),
      docsLink("status-dot", "New (beta): a status dot centred in an icon-sized slot."),
      docsLink("company-logo", "New (beta): fictional company marks and a placeholder."),
      docsLink("payment-icon", "New (beta): card and wallet marks on a card-shaped tile."),
      docsLink("attribute", "Labels can take a leading icon."),
      docsLink("tooltip", "An icon on the large size; small text wraps at 240px; the pointer is redrawn."),
      docsLink("popover", "PopoverIcon and PopoverHeading, a new arrow, and richer body examples."),
      docsLink("hover-card", "The new arrow joins the surface cleanly."),
      docsLink("table", "framed and minWidth, so a table can sit flush inside a card."),
      docsLink("input", "Form fields fill their container instead of a fixed 320px."),
      docsLink("page-header", "No padding above or below; the layout sets the space."),
      docsLink("sidebar", "Level 2 rows show the guide line by default."),
      docsLink("tabs", "A tab's icon sits on the label line."),
      docsLink("accordion", "Row dividers are drawn again."),
      docsLink("progress", "No dot at 0%."),
      // The chart page's sidebar label is "Overview" (first in the Charts group).
      docsLink("chart", "A height class on a chart is honoured.", { title: "Charts" }),
      docsLink("icons", "Material Symbols Rounded at weight 500."),
      docsLink("themes", "The Blue theme uses the slate neutrals, as in Figma."),
    ],
  },
]

const toneBadge = {
  accepted: { badgeStyle: "light", color: "green" },
  live: { badgeStyle: "light", color: "neutral" },
  pending: { badgeStyle: "light", color: "amber" },
} as const

function ExplorationCard({ item }: { item: Exploration }) {
  const meta = [item.date, item.fullScreen ? "Opens full screen" : undefined].filter(Boolean)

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
      {meta.length > 0 ? (
        <span className="mt-auto text-xs text-muted-foreground">{meta.join(" · ")}</span>
      ) : null}
    </a>
  )
}

export function ExplorationsPage() {
  return (
    <section id="explorations" className="pb-8">
      <ComponentPageHeader
        title="Explorations"
        description="Everything we are trying out, in one place to review: ways to show the system, covers, rebuilt screens and the component pages changed since the last release."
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
