/**
 * Accounts data beyond data.ts: the four optional table columns and what the
 * row hover card shows. Copied from the reference, in fit order.
 */

export type Person = { initials: string; name: string; role: string; tone: "blue" | "amber" | "green" | "purple" }

export type AccountExtra = {
  industry: string
  size: string
  close: string
  next: string
  city: string
  seats: number
  growth: number
  champion: Person
  others: string[]
  signals: [string, boolean][]
  latest: [string, string]
  /** Twelve weekly ARR points, oldest first, 0..1 of the chart height. */
  trend: number[]
}

const rise = [0.18, 0.2, 0.17, 0.26, 0.3, 0.3, 0.42, 0.46, 0.5, 0.58, 0.6, 0.62]

export const extras: Record<string, AccountExtra> = {
  perplexity: {
    industry: "AI search", size: "201–500", close: "Closed Oct 28", next: "Kickoff with data team on Nov 19",
    city: "San Francisco", seats: 180, growth: 12,
    champion: { initials: "HP", name: "Hannah Price", role: "VP Sales · Champion", tone: "blue" }, others: ["OH", "LF"],
    signals: [["Headcount grew 34% in the last 6 months", true], ["Hiring 3 RevOps roles", true]],
    latest: ["Contract countersigned", "12 min ago"], trend: [0.12, 0.16, 0.2, 0.24, 0.3, 0.36, 0.4, 0.46, 0.52, 0.58, 0.62, 0.7],
  },
  cursor: {
    industry: "Developer tools", size: "201–500", close: "Nov 29", next: "Redline review with legal on Thursday",
    city: "San Francisco", seats: 140, growth: 6,
    champion: { initials: "DO", name: "Daniel Okafor", role: "Head of Sales · Champion", tone: "blue" }, others: ["PR", "MK"],
    signals: [["Opened the proposal 9 times this week", true], ["Budget approved for Q4", true]],
    latest: ["Priya sent DPA redlines", "1 h ago"], trend: rise,
  },
  linear: {
    industry: "Productivity", size: "51–200", close: "Dec 6", next: "Send final quote with multi-year option",
    city: "San Francisco", seats: 90, growth: 6,
    champion: { initials: "SM", name: "Sofia Marin", role: "Revenue lead · Champion", tone: "green" }, others: ["JB"],
    signals: [["Champion added 2 teammates to the trial", true], ["Trial usage up 3× week over week", true]],
    latest: ["Sofia wants SSO before signing", "2 h ago"], trend: rise,
  },
  supabase: {
    industry: "Infrastructure", size: "201–500", close: "Dec 12", next: "Proposal review with Eli on Monday",
    city: "Singapore", seats: 120, growth: 7,
    champion: { initials: "EC", name: "Eli Cohen", role: "Director of Sales", tone: "purple" }, others: ["MP", "RC"],
    signals: [["Raised Series D last month", true], ["Expanding sales team in EMEA", true]],
    latest: ["Proposal sent", "5 h ago"], trend: rise,
  },
  resend: {
    industry: "Developer tools", size: "11–50", close: "Dec 15", next: "Follow up on proposal questions",
    city: "San Francisco", seats: 40, growth: 8,
    champion: { initials: "NL", name: "Nora Lind", role: "Founding AE", tone: "blue" }, others: ["TG"],
    signals: [["Founder-led sales moving to a team", true], ["Small team, longer payback period", false]],
    latest: ["Nora asked about seat minimums", "Yesterday"], trend: rise,
  },
  framer: {
    industry: "Design", size: "201–500", close: "Jan 10", next: "Map buying committee with Iris",
    city: "Amsterdam", seats: 75, growth: 6,
    champion: { initials: "Id", name: "Iris de Vries", role: "CRO", tone: "amber" }, others: ["BV"],
    signals: [["New CRO joined in September", true], ["Replacing a legacy CRM", true]],
    latest: ["Discovery call with Iris", "Yesterday"], trend: rise,
  },
  figma: {
    industry: "Design", size: "1000+", close: "Feb 14", next: "Security questionnaire due Friday",
    city: "San Francisco", seats: 400, growth: 7,
    champion: { initials: "GL", name: "Grace Liu", role: "Sales Systems lead", tone: "green" }, others: ["MH"],
    signals: [["Large expansion potential (400+ reps)", true], ["Long security review cycle", false]],
    latest: ["Received security questionnaire", "2 days ago"], trend: rise,
  },
  vercel: {
    industry: "Infrastructure", size: "501–1000", close: "Jan 24", next: "Align on pilot scope with Ana",
    city: "San Francisco", seats: 160, growth: 4,
    champion: { initials: "AT", name: "Ana Torres", role: "Enterprise Sales Ops", tone: "purple" }, others: ["KI"],
    signals: [["Enterprise sales team doubled this year", true], ["Pilot owner changed roles", false]],
    latest: ["Sent pilot proposal", "3 days ago"], trend: rise,
  },
  notion: {
    industry: "Productivity", size: "501–1000", close: "Mar 3", next: "Book a discovery call with the SMB team",
    city: "San Francisco", seats: 220, growth: 5,
    champion: { initials: "CW", name: "Clara Weiss", role: "SMB Sales manager", tone: "amber" }, others: [],
    signals: [["Opened 4 of the last 5 emails", true], ["No champion identified yet", false]],
    latest: ["Clara replied: “interested, early Q1”", "4 days ago"], trend: rise,
  },
  clerk: {
    industry: "Developer tools", size: "51–200", close: "Mar 20", next: "Qualify budget and timeline",
    city: "San Francisco", seats: 30, growth: 5,
    champion: { initials: "LM", name: "Leo Martins", role: "Head of Growth", tone: "green" }, others: [],
    signals: [["Hiring first sales leader", true], ["Budget not confirmed", false]],
    latest: ["Intro call with Leo", "1 week ago"], trend: rise,
  },
  raycast: {
    industry: "Productivity", size: "51–200", close: "Apr 2", next: "Share case study from a similar team",
    city: "London", seats: 25, growth: 6,
    champion: { initials: "EB", name: "Ella Brooks", role: "Partnerships", tone: "blue" }, others: [],
    signals: [["Launching a Teams plan", true], ["Sales motion still mostly self-serve", false]],
    latest: ["Inbound demo request", "1 week ago"], trend: rise,
  },
  arc: {
    industry: "Consumer software", size: "51–200", close: "TBD", next: "Find out why the score dropped",
    city: "New York", seats: 20, growth: 7,
    champion: { initials: "SR", name: "Sam Reyes", role: "Operations", tone: "amber" }, others: [],
    signals: [["Engagement dropped 60% this month", false], ["Main contact left the company", false]],
    latest: ["Champion left the company", "2 weeks ago"], trend: [0.62, 0.6, 0.58, 0.5, 0.46, 0.42, 0.36, 0.3, 0.26, 0.2, 0.18, 0.16],
  },
}

/** The row added from the New account row (the reference always adds Stripe). */
export const stripeExtra: AccountExtra = {
  industry: "Fintech", size: "1000+", close: "TBD", next: "Book a discovery call",
  city: "San Francisco", seats: 300, growth: 0,
  champion: { initials: "—", name: "No contacts yet", role: "Enriching…", tone: "blue" }, others: [],
  signals: [], latest: ["Added to Accounts", "Just now"], trend: rise,
}

export function extraFor(slug: string): AccountExtra {
  return extras[slug] ?? stripeExtra
}
