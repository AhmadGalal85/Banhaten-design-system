import { Badge } from "@/components/ui/badge"

import { ComponentPageHeader } from "@/pages/shared/inspector"
import { DocsAnchorNav, DocsSection } from "@/pages/shared/docs"

type Tone = "pending" | "accepted" | "live"

export type Exploration = {
  /** What it is and what to look at, one or two sentences. */
  summary: string
  title: string
  href: string
  /** When it was built or last changed. */
  date?: string
  status?: { label: string; tone: Tone }
}

export type ExplorationSection = {
  id: string
  title: string
  intro: string
  items: Exploration[]
}

const awaitingVerdict = { label: "Awaiting your verdict", tone: "pending" } as const

export const explorationSections: ExplorationSection[] = [
  {
    id: "explorations-showing",
    title: "Ways to show the system",
    intro:
      "Full-screen experiments in presenting Banhaten with live components and tokens. Each opens on its own page; use Back to return here.",
    items: [
      {
        date: "20 Dec 2026",
        href: "#store-film",
        status: awaitingVerdict,
        summary:
          "A 20-second tour of the Online store dashboard. The camera moves in on weekly orders as the view switches from light to dark.",
        title: "Store in motion",
      },
      {
        date: "28 Nov 2026",
        href: "#craft",
        status: awaitingVerdict,
        summary:
          "Proof chapters: elevation on any surface, a spacing X-ray, control sizes, ten brands, LTR and RTL side by side, zoomed details, a part inspector and components built step by step.",
        title: "Craft",
      },
      {
        date: "2 Dec 2026",
        href: "#reveal",
        status: { label: "Second version accepted", tone: "accepted" },
        summary:
          "A blueprint film that draws cards, menus and payments and turns each one real in place, plus generation effects on the Elements cards and whole screens.",
        title: "Reveal",
      },
      {
        date: "2 Dec 2026",
        href: "#wall",
        status: awaitingVerdict,
        summary:
          "The Twitter version: one screen of small tiles telling one story, each component playing itself after a skeleton start.",
        title: "Live wall",
      },
      {
        date: "2 Dec 2026",
        href: "#cole",
        status: awaitingVerdict,
        summary:
          "Cards traced from a blueprint into a live wall, then one card taken apart into its slots and refilled as five other kinds of card.",
        title: "Cole version",
      },
      {
        date: "4 Dec 2026",
        href: "#wireframe",
        status: awaitingVerdict,
        summary:
          "One assistant panel drawn as a glowing wireframe on a dark floor, with measurements, then turned into the real components and lifted as a slab.",
        title: "Wireframe reveal",
      },
      {
        date: "7 Dec 2026",
        href: "#one-more-test",
        status: awaitingVerdict,
        summary:
          "A token test: a whole CRM (Accounts with filters, board and forecast, Insights, Apps, Settings, Copilot, the account panel and a command palette) rebuilt from a reference with Banhaten tokens only and no library components, in light and dark.",
        title: "One more test",
      },
      {
        date: "7 Dec 2026",
        href: "#morph",
        status: awaitingVerdict,
        summary:
          "Eight controls shown as one thing changing shape: checkbox, toggle, stepper, segmented control, three sliders and a radio morph into each other, with an X-ray of sizes and tokens read from the live parts.",
        title: "Shape shift",
      },
      {
        date: "7 Dec 2026",
        href: "#film",
        status: awaitingVerdict,
        summary:
          "A 28-second film after Plane’s Propel launch: type weights and scale, single components shown large, surfaces, icon sizes, the ten brand themes, then whole screens and an end card. One clock, so it can be scrubbed and recorded.",
        title: "Showcase film",
      },
      {
        date: "7 Dec 2026",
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
        href: "#bento",
        status: awaitingVerdict,
        summary:
          "Explore Banhaten’s features tile by tile in Highlights, then customize a live example in Studio.",
        title: "Bento",
      },
      {
        date: "14 Dec 2026",
        href: "#inspect",
        status: { label: "Live", tone: "live" },
        summary:
          "Cycle through the color themes and hover over “Design System” to see its outline.",
        title: "Inspect Banhaten",
      },
      {
        date: "1 Dec 2026",
        href: "#covers",
        status: { label: "Pick one of D1–D6", tone: "pending" },
        summary:
          "Product covers D1–D6 made from live product screens. The first round, A–F, is under Earlier options at the bottom.",
        title: "Covers",
      },
      {
        date: "27 Nov 2026",
        href: "#welcome",
        summary:
          "The landing page: a profile card with big and small showcase cards, and a Cards / Components switch. The look changes every 2 seconds.",
        title: "Card landing page",
      },
      {
        date: "12 Oct 2026",
        href: "#landing",
        status: { label: "Live", tone: "live" },
        summary: "The October component gallery: widgets for money, people, work and settings.",
        title: "Component gallery",
      },
    ],
  },
]

const toneBadge = {
  accepted: { badgeStyle: "light", color: "green" },
  live: { badgeStyle: "light", color: "neutral" },
  pending: { badgeStyle: "light", color: "amber" },
} as const

function ExplorationCard({ item }: { item: Exploration }) {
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
      {item.date ? (
        <span className="mt-auto text-xs text-muted-foreground">{item.date}</span>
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
