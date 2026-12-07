/**
 * What the Account panel shows for each account, copied from the reference's
 * panel (opened row by row). Keyed by account slug (see ../data.ts).
 */

export type SignalTone = "ok" | "warn"
export type ActivityKind = "email" | "call" | "meeting" | "note" | "signal"

export type Person = { name: string; role: string }
export type Signal = { tone: SignalTone; text: string }
export type ActivityItem = { kind: ActivityKind; text: string; when: string }

export type AccountDetails = {
  domain: string
  hq: string
  size: string
  industry: string
  seats: number
  /** "Closed Oct 28" once won, else the expected close date. */
  close: string
  next: string
  /** ICP match, Buying intent, Engagement, Budget & timing. */
  fit: [number, number, number, number]
  signals: Signal[]
  people: Person[]
  activity: ActivityItem[]
}

export const fitLabels = ["ICP match", "Buying intent", "Engagement", "Budget & timing"] as const

export const details: Record<string, AccountDetails> = {
  perplexity: {
    domain: "perplexity.ai", hq: "San Francisco, CA", size: "201–500", industry: "AI search",
    seats: 180, close: "Closed Oct 28", next: "Kickoff with data team on Nov 19",
    fit: [98, 100, 97, 99],
    signals: [
      { tone: "ok", text: "Headcount grew 34% in the last 6 months" },
      { tone: "ok", text: "Hiring 3 RevOps roles" },
      { tone: "ok", text: "Champion moved to VP Sales" },
    ],
    people: [
      { name: "Hannah Price", role: "VP Sales · Champion" },
      { name: "Omar Haddad", role: "Head of RevOps" },
      { name: "Lena Fischer", role: "Procurement" },
    ],
    activity: [
      { kind: "signal", text: "Contract countersigned", when: "12 min ago" },
      { kind: "meeting", text: "Security review wrap-up with Omar", when: "Yesterday" },
      { kind: "email", text: "Sent order form v3", when: "3 days ago" },
      { kind: "call", text: "Pricing call with Hannah", when: "Last week" },
    ],
  },
  cursor: {
    domain: "cursor.com", hq: "San Francisco, CA", size: "201–500", industry: "Developer tools",
    seats: 140, close: "Nov 29", next: "Redline review with legal on Thursday",
    fit: [99, 97, 100, 96],
    signals: [
      { tone: "ok", text: "Opened the proposal 9 times this week" },
      { tone: "ok", text: "Budget approved for Q4" },
      { tone: "warn", text: "Legal asked for a custom DPA" },
    ],
    people: [
      { name: "Daniel Okafor", role: "Head of Sales · Champion" },
      { name: "Priya Raman", role: "General Counsel" },
      { name: "Max Keller", role: "Finance lead" },
    ],
    activity: [
      { kind: "email", text: "Priya sent DPA redlines", when: "1 h ago" },
      { kind: "call", text: "Negotiation call: annual vs. monthly", when: "2 days ago" },
      { kind: "meeting", text: "Exec sponsor intro", when: "Last week" },
    ],
  },
  linear: {
    domain: "linear.app", hq: "San Francisco, CA", size: "51–200", industry: "Productivity",
    seats: 90, close: "Dec 6", next: "Send final quote with multi-year option",
    fit: [96, 94, 98, 95],
    signals: [
      { tone: "ok", text: "Champion added 2 teammates to the trial" },
      { tone: "ok", text: "Trial usage up 3× week over week" },
      { tone: "warn", text: "Comparing against an in-house tool" },
    ],
    people: [
      { name: "Sofia Marin", role: "Revenue lead · Champion" },
      { name: "Jonas Berg", role: "Ops engineer" },
    ],
    activity: [
      { kind: "note", text: "Sofia wants SSO before signing", when: "2 h ago" },
      { kind: "meeting", text: "Pricing walkthrough", when: "3 days ago" },
      { kind: "email", text: "Shared ROI calculator", when: "Last week" },
    ],
  },
  supabase: {
    domain: "supabase.com", hq: "Singapore", size: "201–500", industry: "Infrastructure",
    seats: 120, close: "Dec 12", next: "Proposal review with Eli on Monday",
    fit: [93, 90, 95, 91],
    signals: [
      { tone: "ok", text: "Raised Series D last month" },
      { tone: "ok", text: "Expanding sales team in EMEA" },
      { tone: "warn", text: "Two stakeholders not engaged yet" },
    ],
    people: [
      { name: "Eli Cohen", role: "Director of Sales" },
      { name: "Mina Park", role: "Sales Ops" },
      { name: "Rafael Costa", role: "CFO" },
    ],
    activity: [
      { kind: "email", text: "Proposal sent", when: "5 h ago" },
      { kind: "call", text: "Discovery recap with Mina", when: "4 days ago" },
      { kind: "signal", text: "Visited pricing page 6×", when: "Last week" },
    ],
  },
  resend: {
    domain: "resend.com", hq: "San Francisco, CA", size: "11–50", industry: "Developer tools",
    seats: 40, close: "Dec 15", next: "Follow up on proposal questions",
    fit: [90, 84, 92, 86],
    signals: [
      { tone: "ok", text: "Founder-led sales moving to a team" },
      { tone: "warn", text: "Small team, longer payback period" },
    ],
    people: [
      { name: "Nora Lind", role: "Founding AE" },
      { name: "Theo Grant", role: "COO" },
    ],
    activity: [
      { kind: "email", text: "Nora asked about seat minimums", when: "Yesterday" },
      { kind: "meeting", text: "Demo for the GTM team", when: "Last week" },
    ],
  },
  framer: {
    domain: "framer.com", hq: "Amsterdam, NL", size: "201–500", industry: "Design",
    seats: 75, close: "Jan 10", next: "Map buying committee with Iris",
    fit: [88, 85, 87, 84],
    signals: [
      { tone: "ok", text: "New CRO joined in September" },
      { tone: "ok", text: "Replacing a legacy CRM" },
      { tone: "warn", text: "Procurement freeze until January" },
    ],
    people: [
      { name: "Iris de Vries", role: "CRO" },
      { name: "Bram Visser", role: "RevOps manager" },
    ],
    activity: [
      { kind: "meeting", text: "Discovery call with Iris", when: "Yesterday" },
      { kind: "email", text: "Intro via mutual investor", when: "Last week" },
    ],
  },
  figma: {
    domain: "figma.com", hq: "San Francisco, CA", size: "1000+", industry: "Design",
    seats: 400, close: "Feb 14", next: "Security questionnaire due Friday",
    fit: [82, 78, 85, 79],
    signals: [
      { tone: "ok", text: "Large expansion potential (400+ reps)" },
      { tone: "warn", text: "Long security review cycle" },
      { tone: "warn", text: "Incumbent vendor contract until March" },
    ],
    people: [
      { name: "Grace Liu", role: "Sales Systems lead" },
      { name: "Marcus Hall", role: "IT Security" },
    ],
    activity: [
      { kind: "email", text: "Received security questionnaire", when: "2 days ago" },
      { kind: "meeting", text: "Discovery with Sales Systems", when: "Last week" },
    ],
  },
  vercel: {
    domain: "vercel.com", hq: "San Francisco, CA", size: "501–1000", industry: "Infrastructure",
    seats: 160, close: "Jan 24", next: "Align on pilot scope with Ana",
    fit: [80, 76, 79, 77],
    signals: [
      { tone: "ok", text: "Enterprise sales team doubled this year" },
      { tone: "warn", text: "Pilot owner changed roles" },
    ],
    people: [
      { name: "Ana Torres", role: "Enterprise Sales Ops" },
      { name: "Ken Ito", role: "Data engineer" },
    ],
    activity: [
      { kind: "email", text: "Sent pilot proposal", when: "3 days ago" },
      { kind: "call", text: "Scoping call", when: "Last week" },
    ],
  },
  notion: {
    domain: "notion.so", hq: "San Francisco, CA", size: "501–1000", industry: "Productivity",
    seats: 220, close: "Mar 3", next: "Book a discovery call with the SMB team",
    fit: [74, 70, 75, 69],
    signals: [
      { tone: "ok", text: "Opened 4 of the last 5 emails" },
      { tone: "warn", text: "No champion identified yet" },
    ],
    people: [{ name: "Clara Weiss", role: "SMB Sales manager" }],
    activity: [
      { kind: "email", text: "Clara replied: “interested, early Q1”", when: "4 days ago" },
      { kind: "signal", text: "Downloaded RevOps guide", when: "Last week" },
    ],
  },
  clerk: {
    domain: "clerk.com", hq: "San Francisco, CA", size: "51–200", industry: "Developer tools",
    seats: 30, close: "Mar 20", next: "Qualify budget and timeline",
    fit: [62, 55, 60, 58],
    signals: [
      { tone: "ok", text: "Hiring first sales leader" },
      { tone: "warn", text: "Budget not confirmed" },
    ],
    people: [{ name: "Leo Martins", role: "Head of Growth" }],
    activity: [{ kind: "call", text: "Intro call with Leo", when: "1 week ago" }],
  },
  raycast: {
    domain: "raycast.com", hq: "London, UK", size: "51–200", industry: "Productivity",
    seats: 25, close: "Apr 2", next: "Share case study from a similar team",
    fit: [58, 50, 56, 52],
    signals: [
      { tone: "ok", text: "Launching a Teams plan" },
      { tone: "warn", text: "Sales motion still mostly self-serve" },
    ],
    people: [{ name: "Ella Brooks", role: "Partnerships" }],
    activity: [{ kind: "email", text: "Inbound demo request", when: "1 week ago" }],
  },
  arc: {
    domain: "arc.net", hq: "New York, NY", size: "51–200", industry: "Consumer software",
    seats: 20, close: "TBD", next: "Find out why the score dropped",
    fit: [50, 44, 49, 45],
    signals: [
      { tone: "warn", text: "Engagement dropped 60% this month" },
      { tone: "warn", text: "Main contact left the company" },
    ],
    people: [{ name: "Sam Reyes", role: "Operations" }],
    activity: [
      { kind: "signal", text: "Champion left the company", when: "2 weeks ago" },
      { kind: "email", text: "No reply to follow-up", when: "3 weeks ago" },
    ],
  },
}

/** Avatar tints, cycled per person (account index + position), like the reference. */
export const AVATAR_TONES = 5

export function initialsOf(name: string) {
  return name
    .split(" ")
    .map((part) => part.charAt(0))
    .join("")
    .slice(0, 2)
}

/** Segments filled out of 11 and the band colour the panel uses (≥90 green, ≥60 blue, else amber). */
export function ticks(score: number, bars = 11) {
  const filled = Math.round((score / 100) * bars)
  const band = score >= 90 ? "high" : score >= 60 ? "mid" : "low"
  return { filled, band, bars } as const
}
