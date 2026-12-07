import type { OwnerId, Stage } from "../data"
import type { AccountsState } from "../accounts/store"

/** Everyone the command palette can find, copied from the reference (account slug, role). */
export const people: { initials: string; name: string; role: string; slug: string; company: string }[] = [
  { initials: "HP", name: "Hannah Price", role: "VP Sales", slug: "perplexity", company: "Perplexity" },
  { initials: "OH", name: "Omar Haddad", role: "Head of RevOps", slug: "perplexity", company: "Perplexity" },
  { initials: "LF", name: "Lena Fischer", role: "Procurement", slug: "perplexity", company: "Perplexity" },
  { initials: "DO", name: "Daniel Okafor", role: "Head of Sales", slug: "cursor", company: "Cursor" },
  { initials: "PR", name: "Priya Raman", role: "General Counsel", slug: "cursor", company: "Cursor" },
  { initials: "MK", name: "Max Keller", role: "Finance lead", slug: "cursor", company: "Cursor" },
  { initials: "SM", name: "Sofia Marin", role: "Revenue lead", slug: "linear", company: "Linear" },
  { initials: "JB", name: "Jonas Berg", role: "Ops engineer", slug: "linear", company: "Linear" },
  { initials: "EC", name: "Eli Cohen", role: "Director of Sales", slug: "supabase", company: "Supabase" },
  { initials: "MP", name: "Mina Park", role: "Sales Ops", slug: "supabase", company: "Supabase" },
  { initials: "RC", name: "Rafael Costa", role: "CFO", slug: "supabase", company: "Supabase" },
  { initials: "NL", name: "Nora Lind", role: "Founding AE", slug: "resend", company: "Resend" },
  { initials: "TG", name: "Theo Grant", role: "COO", slug: "resend", company: "Resend" },
  { initials: "Id", name: "Iris de Vries", role: "CRO", slug: "framer", company: "Framer" },
  { initials: "BV", name: "Bram Visser", role: "RevOps manager", slug: "framer", company: "Framer" },
  { initials: "GL", name: "Grace Liu", role: "Sales Systems lead", slug: "figma", company: "Figma" },
  { initials: "MH", name: "Marcus Hall", role: "IT Security", slug: "figma", company: "Figma" },
  { initials: "AT", name: "Ana Torres", role: "Enterprise Sales Ops", slug: "vercel", company: "Vercel" },
  { initials: "KI", name: "Ken Ito", role: "Data engineer", slug: "vercel", company: "Vercel" },
  { initials: "CW", name: "Clara Weiss", role: "SMB Sales manager", slug: "notion", company: "Notion" },
  { initials: "LM", name: "Leo Martins", role: "Head of Growth", slug: "clerk", company: "Clerk" },
  { initials: "EB", name: "Ella Brooks", role: "Partnerships", slug: "raycast", company: "Raycast" },
  { initials: "SR", name: "Sam Reyes", role: "Operations", slug: "arc", company: "Arc" },
]

export type Tint = "stage" | "arr" | "fit" | "owner" | "touch" | "sort"

/** A request the palette turns into filters ("Filter with AI"). */
export type AiFilter = {
  text: string
  /** Phrases of `text` the parser understood, tinted by the filter they set. */
  marks: [string, Tint][]
  chips: { label: string; value: string; tint: Tint }[]
  patch: Partial<AccountsState>
}

const open: Stage[] = ["Qualified", "Discovery", "Proposal", "Negotiation"]
const maja: OwnerId = "mo"

export const describeSuggestions: AiFilter[] = [
  {
    text: "Late-stage deals over $50k",
    marks: [["Late-stage", "stage"], ["over $50k", "arr"]],
    chips: [
      { label: "Stage", value: "Proposal, Negotiation", tint: "stage" },
      { label: "ARR", value: "Over $50k", tint: "arr" },
    ],
    patch: { stages: ["Proposal", "Negotiation"], arr: "over50" },
  },
  {
    text: "Maja’s accounts with fit above 80, sorted by ARR",
    marks: [["Maja’s", "owner"], ["fit above 80", "fit"], ["sorted by ARR", "sort"]],
    chips: [
      { label: "Owner", value: "Maja", tint: "owner" },
      { label: "Fit", value: "Above 80", tint: "fit" },
      { label: "Sort", value: "ARR ↓", tint: "sort" },
    ],
    patch: { owners: [maja], fit: "above80", sort: "arr", dir: "desc" },
  },
  {
    text: "Open deals under $50k nobody touched in a week",
    marks: [["Open deals", "stage"], ["under $50k", "arr"], ["nobody touched in a week", "touch"]],
    chips: [
      { label: "Stage", value: open.join(", "), tint: "stage" },
      { label: "ARR", value: "Under $50k", tint: "arr" },
      { label: "Last touch", value: "Over 1 week ago", tint: "touch" },
    ],
    patch: { stages: open, arr: "under50", touch: "overweek" },
  },
]

/** Free text: understands the same phrases as the suggestions, in any order. */
export function parseRequest(text: string): AiFilter | null {
  const known = describeSuggestions.find((item) => item.text.toLowerCase() === text.trim().toLowerCase())
  if (known) return known
  const lower = text.toLowerCase()
  const marks: AiFilter["marks"] = []
  const chips: AiFilter["chips"] = []
  const patch: Partial<AccountsState> = {}
  const find = (pattern: RegExp, tint: Tint, apply: () => void, chip: AiFilter["chips"][number]) => {
    const match = text.match(pattern)
    if (!match) return
    marks.push([match[0], tint])
    chips.push(chip)
    apply()
  }
  find(/late[- ]stage/i, "stage", () => (patch.stages = ["Proposal", "Negotiation"]), { label: "Stage", value: "Proposal, Negotiation", tint: "stage" })
  find(/over \$?100k/i, "arr", () => (patch.arr = "over100"), { label: "ARR", value: "Over $100k", tint: "arr" })
  if (!patch.arr) find(/over \$?50k/i, "arr", () => (patch.arr = "over50"), { label: "ARR", value: "Over $50k", tint: "arr" })
  find(/under \$?50k/i, "arr", () => (patch.arr = "under50"), { label: "ARR", value: "Under $50k", tint: "arr" })
  find(/fit above 80/i, "fit", () => (patch.fit = "above80"), { label: "Fit", value: "Above 80", tint: "fit" })
  if (lower.includes("maja")) find(/maja’?'?s?/i, "owner", () => (patch.owners = ["mo"]), { label: "Owner", value: "Maja", tint: "owner" })
  return chips.length ? { text, marks, chips, patch } : null
}
