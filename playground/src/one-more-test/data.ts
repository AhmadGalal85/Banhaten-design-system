/** Sample data for the One more test CRM. Shared by every view. */

export type Stage = "Qualified" | "Discovery" | "Proposal" | "Negotiation" | "Closed won"
export type OwnerId = "tb" | "mo" | "on" | "kl"

export const stages: Stage[] = ["Qualified", "Discovery", "Proposal", "Negotiation", "Closed won"]

/** CSS hook for each stage's dot colour (see `.omt-stage`). */
export const stageTone: Record<Stage, string> = {
  "Closed won": "won",
  Negotiation: "negotiation",
  Proposal: "proposal",
  Discovery: "discovery",
  Qualified: "qualified",
}

/** Win probability the forecast applies to each open stage. */
export const stageWeight: Record<Stage, number> = {
  Qualified: 10,
  Discovery: 25,
  Proposal: 50,
  Negotiation: 75,
  "Closed won": 100,
}

export const owners: Record<OwnerId, { short: string; name: string; first: string }> = {
  tb: { short: "Tom B.", name: "Tom Becker", first: "Tom" },
  mo: { short: "Maja O.", name: "Maja Ostrowska", first: "Maja" },
  on: { short: "Ola N.", name: "Ola Nowak", first: "Ola" },
  kl: { short: "Kuba L.", name: "Kuba Lis", first: "Kuba" },
}

/** Logo tile tone (see `.omt-logo[data-tone]`). */
export type LogoTone =
  | "teal" | "ink" | "indigo" | "green" | "blue" | "purple" | "graphite" | "violet" | "red" | "rose"

export type Account = {
  slug: string
  name: string
  domain: string
  tone: LogoTone
  score: number
  stage: Stage
  owner: OwnerId
  touched: string
  /** Days since the last touch, for the Last touch filter. */
  touchedDays: number
  arr: number
  unread?: boolean
}

export const accounts: Account[] = [
  { slug: "perplexity", name: "Perplexity", domain: "perplexity.ai", tone: "teal", score: 99, stage: "Closed won", owner: "tb", touched: "12 min ago", touchedDays: 0, arr: 120, unread: true },
  { slug: "cursor", name: "Cursor", domain: "cursor.com", tone: "ink", score: 99, stage: "Negotiation", owner: "mo", touched: "1 h ago", touchedDays: 0, arr: 96, unread: true },
  { slug: "linear", name: "Linear", domain: "linear.app", tone: "indigo", score: 96, stage: "Negotiation", owner: "on", touched: "2 h ago", touchedDays: 0, arr: 84, unread: true },
  { slug: "supabase", name: "Supabase", domain: "supabase.com", tone: "green", score: 92, stage: "Proposal", owner: "kl", touched: "5 h ago", touchedDays: 0, arr: 72, unread: true },
  { slug: "resend", name: "Resend", domain: "resend.com", tone: "ink", score: 88, stage: "Proposal", owner: "tb", touched: "Yesterday", touchedDays: 1, arr: 41 },
  { slug: "framer", name: "Framer", domain: "framer.com", tone: "blue", score: 86, stage: "Discovery", owner: "mo", touched: "Yesterday", touchedDays: 1, arr: 58, unread: true },
  { slug: "figma", name: "Figma", domain: "figma.com", tone: "purple", score: 81, stage: "Discovery", owner: "on", touched: "2 days ago", touchedDays: 2, arr: 110 },
  { slug: "vercel", name: "Vercel", domain: "vercel.com", tone: "ink", score: 78, stage: "Proposal", owner: "kl", touched: "3 days ago", touchedDays: 3, arr: 46 },
  { slug: "notion", name: "Notion", domain: "notion.so", tone: "graphite", score: 72, stage: "Discovery", owner: "tb", touched: "4 days ago", touchedDays: 4, arr: 64 },
  { slug: "clerk", name: "Clerk", domain: "clerk.com", tone: "violet", score: 59, stage: "Qualified", owner: "on", touched: "1 week ago", touchedDays: 7, arr: 22 },
  { slug: "raycast", name: "Raycast", domain: "raycast.com", tone: "red", score: 54, stage: "Qualified", owner: "mo", touched: "1 week ago", touchedDays: 7, arr: 18 },
  { slug: "arc", name: "Arc", domain: "arc.net", tone: "rose", score: 47, stage: "Qualified", owner: "kl", touched: "2 weeks ago", touchedDays: 14, arr: 12 },
]

export const formatArr = (thousands: number) => `$${thousands}k`

export function findAccount(slug: string | null | undefined) {
  return accounts.find((account) => account.slug === slug) ?? null
}

export const FIT_BARS = 11

/** Filled segments out of `bars`, and the band the score falls in. */
export function fitMeter(score: number, bars = FIT_BARS) {
  const filled = Math.round((score * bars) / 100)
  const band = score >= 90 ? "high" : score >= 70 ? "mid" : "low"
  return { filled, band } as const
}

export const threads = [
  { slug: "draft-outbound", title: "Draft outbound for top-fit…", tone: "strong", unread: true },
  { slug: "summarize-calls", title: "Summarize last week’s calls…", tone: "muted", unread: false },
  { slug: "arc-score", title: "Why did Arc’s score drop?", tone: "faint", unread: false },
] as const

export type ThreadSlug = (typeof threads)[number]["slug"]
