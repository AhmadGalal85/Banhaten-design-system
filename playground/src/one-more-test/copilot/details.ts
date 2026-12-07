/**
 * The CRM facts Copilot reads its scripted answers from, per account slug:
 * signals (ok / warn), people, recent activity and the next step. Copied from
 * the reference so the answers read word for word the same.
 */

export type Signal = readonly ["ok" | "warn", string]
export type ActivityKind = "signal" | "meeting" | "email" | "call" | "note"

export type Details = {
  domain: string
  size: string
  industry: string
  next: string
  signals: readonly Signal[]
  people: readonly (readonly [string, string])[]
  activity: readonly (readonly [ActivityKind, string, string])[]
}

export const details: Record<string, Details> = {
  perplexity: {
    domain: "perplexity.ai", size: "201–500", industry: "AI search", next: "Kickoff with data team on Nov 19",
    signals: [["ok", "Headcount grew 34% in the last 6 months"], ["ok", "Hiring 3 RevOps roles"], ["ok", "Champion moved to VP Sales"]],
    people: [["Hannah Price", "VP Sales · Champion"], ["Omar Haddad", "Head of RevOps"], ["Lena Fischer", "Procurement"]],
    activity: [["signal", "Contract countersigned", "12 min ago"], ["meeting", "Security review wrap-up with Omar", "Yesterday"], ["email", "Sent order form v3", "3 days ago"], ["call", "Pricing call with Hannah", "Last week"]],
  },
  cursor: {
    domain: "cursor.com", size: "201–500", industry: "Developer tools", next: "Redline review with legal on Thursday",
    signals: [["ok", "Opened the proposal 9 times this week"], ["ok", "Budget approved for Q4"], ["warn", "Legal asked for a custom DPA"]],
    people: [["Daniel Okafor", "Head of Sales · Champion"], ["Priya Raman", "General Counsel"], ["Max Keller", "Finance lead"]],
    activity: [["email", "Priya sent DPA redlines", "1 h ago"], ["call", "Negotiation call: annual vs. monthly", "2 days ago"], ["meeting", "Exec sponsor intro", "Last week"]],
  },
  linear: {
    domain: "linear.app", size: "51–200", industry: "Productivity", next: "Send final quote with multi-year option",
    signals: [["ok", "Champion added 2 teammates to the trial"], ["ok", "Trial usage up 3× week over week"], ["warn", "Comparing against an in-house tool"]],
    people: [["Sofia Marin", "Revenue lead · Champion"], ["Jonas Berg", "Ops engineer"]],
    activity: [["note", "Sofia wants SSO before signing", "2 h ago"], ["meeting", "Pricing walkthrough", "3 days ago"], ["email", "Shared ROI calculator", "Last week"]],
  },
  supabase: {
    domain: "supabase.com", size: "201–500", industry: "Infrastructure", next: "Proposal review with Eli on Monday",
    signals: [["ok", "Raised Series D last month"], ["ok", "Expanding sales team in EMEA"], ["warn", "Two stakeholders not engaged yet"]],
    people: [["Eli Cohen", "Director of Sales"], ["Mina Park", "Sales Ops"], ["Rafael Costa", "CFO"]],
    activity: [["email", "Proposal sent", "5 h ago"], ["call", "Discovery recap with Mina", "4 days ago"], ["signal", "Visited pricing page 6×", "Last week"]],
  },
  resend: {
    domain: "resend.com", size: "11–50", industry: "Developer tools", next: "Follow up on proposal questions",
    signals: [["ok", "Founder-led sales moving to a team"], ["warn", "Small team, longer payback period"]],
    people: [["Nora Lind", "Founding AE"], ["Theo Grant", "COO"]],
    activity: [["email", "Nora asked about seat minimums", "Yesterday"], ["meeting", "Demo for the GTM team", "Last week"]],
  },
  framer: {
    domain: "framer.com", size: "201–500", industry: "Design", next: "Map buying committee with Iris",
    signals: [["ok", "New CRO joined in September"], ["ok", "Replacing a legacy CRM"], ["warn", "Procurement freeze until January"]],
    people: [["Iris de Vries", "CRO"], ["Bram Visser", "RevOps manager"]],
    activity: [["meeting", "Discovery call with Iris", "Yesterday"], ["email", "Intro via mutual investor", "Last week"]],
  },
  figma: {
    domain: "figma.com", size: "1000+", industry: "Design", next: "Security questionnaire due Friday",
    signals: [["ok", "Large expansion potential (400+ reps)"], ["warn", "Long security review cycle"], ["warn", "Incumbent vendor contract until March"]],
    people: [["Grace Liu", "Sales Systems lead"], ["Marcus Hall", "IT Security"]],
    activity: [["email", "Received security questionnaire", "2 days ago"], ["meeting", "Discovery with Sales Systems", "Last week"]],
  },
  vercel: {
    domain: "vercel.com", size: "501–1000", industry: "Infrastructure", next: "Align on pilot scope with Ana",
    signals: [["ok", "Enterprise sales team doubled this year"], ["warn", "Pilot owner changed roles"]],
    people: [["Ana Torres", "Enterprise Sales Ops"], ["Ken Ito", "Data engineer"]],
    activity: [["email", "Sent pilot proposal", "3 days ago"], ["call", "Scoping call", "Last week"]],
  },
  notion: {
    domain: "notion.so", size: "501–1000", industry: "Productivity", next: "Book a discovery call with the SMB team",
    signals: [["ok", "Opened 4 of the last 5 emails"], ["warn", "No champion identified yet"]],
    people: [["Clara Weiss", "SMB Sales manager"]],
    activity: [["email", "Clara replied: “interested, early Q1”", "4 days ago"], ["signal", "Downloaded RevOps guide", "Last week"]],
  },
  clerk: {
    domain: "clerk.com", size: "51–200", industry: "Developer tools", next: "Qualify budget and timeline",
    signals: [["ok", "Hiring first sales leader"], ["warn", "Budget not confirmed"]],
    people: [["Leo Martins", "Head of Growth"]],
    activity: [["call", "Intro call with Leo", "1 week ago"]],
  },
  raycast: {
    domain: "raycast.com", size: "51–200", industry: "Productivity", next: "Share case study from a similar team",
    signals: [["ok", "Launching a Teams plan"], ["warn", "Sales motion still mostly self-serve"]],
    people: [["Ella Brooks", "Partnerships"]],
    activity: [["email", "Inbound demo request", "1 week ago"]],
  },
  arc: {
    domain: "arc.net", size: "51–200", industry: "Consumer software", next: "Find out why the score dropped",
    signals: [["warn", "Engagement dropped 60% this month"], ["warn", "Main contact left the company"]],
    people: [["Sam Reyes", "Operations"]],
    activity: [["signal", "Champion left the company", "2 weeks ago"], ["email", "No reply to follow-up", "3 weeks ago"]],
  },
}
