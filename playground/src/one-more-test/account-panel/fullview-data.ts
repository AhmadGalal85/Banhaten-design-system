/**
 * Numbers behind the expanded (full) account view. The reference generates
 * them from a seeded random sequence per account, so this is a faithful port:
 * the same seed and the same order of draws give the same charts, dates,
 * tasks and tech stack as the reference.
 */

import { type Account, type Stage, accounts, owners, stages, stageWeight } from "../data"
import { type AccountDetails, details } from "./details"

export function seeded(seed: number) {
  let s = seed % 233280
  return () => {
    s = (s * 9301 + 49297) % 233280
    return s / 233280
  }
}

export const MONTHS = ["Dec", "Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov"]
const TECH = ["Snowflake", "Segment", "HubSpot", "Salesforce", "Slack", "Stripe", "dbt", "Looker", "Zendesk", "Notion", "Linear", "Datadog", "AWS", "GCP", "Okta", "Gong"]
const COMPETITORS = ["HubSpot", "Salesforce", "Attio", "Pipedrive", "Close"]

export type RoleKind = "ch" | "pr" | "dm" | "in"
export function roleOf(role: string): [string, RoleKind] {
  if (/champion/i.test(role)) return ["Champion", "ch"]
  if (/procure|legal|finance|cfo/i.test(role)) return ["Procurement", "pr"]
  if (/vp|head|chief|cto|ceo|director|founder/i.test(role)) return ["Decision maker", "dm"]
  return ["Influencer", "in"]
}

export type Hist = { stage: Stage; days: number; current: boolean; date: string }
export type Thread = { subject: string; from: string; snippet: string; when: string; opens: number; unread: boolean }
export type FileItem = { name: string; size: string; by: string; when: string }
export type Deal = { name: string; stage: Stage | "Closed won"; amount: string; close: string; prob: number; primary: boolean }
export type Task = { text: string; due: string; done: boolean }
export type Meeting = { title: string; when: string; attendees: number }

export type FullData = {
  arrK: number
  si: number
  health: number
  ok: number
  warn: number
  arr: number[]
  seats: number[]
  heat: number[][]
  touches: number
  meets: number
  active: number
  feats: [string, number][]
  wau: number[]
  hist: Hist[]
  threads: Thread[]
  files: FileItem[]
  deals: Deal[]
  tasks: Task[]
  meetings: Meeting[]
  techs: string[]
  comp: string[]
  funding: string
  raised: string
  founded: number
  look: number[]
  strength: number[]
  lastContact: string[]
  reply: number
  resp: string
  renew: string
  people: { name: string; role: string }[]
}

export function peopleOf(info: AccountDetails) {
  return info.people.length ? info.people : [{ name: "Alex Morgan", role: "Operations lead" }]
}

export function fullData(i: number): FullData {
  const d = accounts[i]
  const x = details[d.slug]
  const R = seeded(i * 131 + d.name.length * 17 + 7)
  const arrK = d.arr
  const si = stages.indexOf(d.stage)
  const ok = x.signals.filter((s) => s.tone === "ok").length
  const warn = x.signals.length - ok
  const health = Math.max(32, Math.min(97, Math.round(d.score * 0.62 + ok * 7 - warn * 11 + 18)))

  // ARR and seats over 12 months
  const arr: number[] = []
  const seats: number[] = []
  const st = arrK * (si === 4 ? 0.35 : 0.5 + R() * 0.2)
  const s0 = Math.max(4, Math.round(x.seats * (0.3 + R() * 0.2)))
  for (let k = 0; k < 12; k++) {
    const t = k / 11
    const e = t * t * (3 - 2 * t)
    arr.push(Math.round((st + (arrK - st) * e + (R() - 0.5) * arrK * 0.05 * (1 - t)) * 10) / 10)
    seats.push(Math.round(s0 + (x.seats - s0) * e + (R() - 0.5) * 4 * (1 - t)))
  }
  arr[11] = arrK
  seats[11] = x.seats

  // Engagement heatmap: 12 weeks × 5 weekdays
  const heat: number[][] = []
  let touches = 0
  let meets = 0
  for (let w = 0; w < 12; w++) {
    const col: number[] = []
    for (let day = 0; day < 5; day++) {
      const v = R() * (0.4 + d.score / 100) * (0.5 + w / 16)
      const level = v > 0.95 ? 4 : v > 0.72 ? 3 : v > 0.48 ? 2 : v > 0.28 ? 1 : 0
      col.push(level)
      touches += level
      if (level >= 3) meets++
    }
    heat.push(col)
  }

  const active = Math.round(x.seats * (0.58 + R() * 0.34))
  const feats = (
    [
      ["Pipelines", 0.7 + R() * 0.28],
      ["Sequences", 0.45 + R() * 0.45],
      ["Forecast", 0.3 + R() * 0.5],
      ["Copilot", 0.25 + R() * 0.6],
      ["API & webhooks", 0.1 + R() * 0.45],
    ] as [string, number][]
  )
    .map(([name, v]) => [name, Math.round(v * 100)] as [string, number])
    .sort((a, b) => b[1] - a[1])
  const wau: number[] = []
  for (let q = 0; q < 12; q++) wau.push(Math.round(active * (0.55 + q / 30 + (R() - 0.5) * 0.12)))

  // Stage history, going back from today (Nov 19, 2026)
  const hist: Hist[] = []
  let back = 0
  for (let h = si; h >= 0; h--) {
    const days = h === si ? Math.round(3 + R() * 18) : Math.round(6 + R() * 24)
    back += days
    hist.unshift({ stage: stages[h], days, current: h === si, date: "" })
  }
  let cur = new Date(2026, 10, 19 - back)
  for (const entry of hist) {
    entry.date = cur.toLocaleDateString("en-US", { month: "short", day: "numeric" })
    cur = new Date(cur.getTime() + entry.days * 864e5)
  }

  const people = peopleOf(x)
  const p0 = people[0].name.split(" ")[0]
  const ownerName = owners[d.owner].name
  const owner = ownerName.split(" ")[0]
  const second = (people[1] ?? people[0]).name
  const threads: Thread[] = [
    {
      subject: si >= 3 ? "Re: Order form v3 — redlines" : "Re: Follow-up from our call",
      from: people[0].name,
      snippet: `Thanks ${owner}, looping in our team. We reviewed the terms and have two small asks before signing…`,
      when: "2 h ago",
      opens: 3 + Math.round(R() * 6),
      unread: true,
    },
    {
      subject: `Pricing for ${x.seats} seats`,
      from: `${owner} → ${p0}`,
      snippet: `As discussed, here is the annual option with the volume discount applied for ${x.seats} seats…`,
      when: "Yesterday",
      opens: 2 + Math.round(R() * 4),
      unread: false,
    },
    {
      subject: "Security questionnaire",
      from: second,
      snippet: "Attached our vendor review form. Could your team fill in sections 3 and 5 (SSO, data residency)?",
      when: "3 days ago",
      opens: 1,
      unread: true,
    },
    {
      subject: `Intro: Fieldnote × ${d.name}`,
      from: `${owner} → ${p0}`,
      snippet: "Great meeting you at the event. Sharing a short deck on how teams like yours run pipeline reviews…",
      when: "3 weeks ago",
      opens: 7,
      unread: false,
    },
  ]
  const files: FileItem[] = [
    { name: "Order form v3.pdf", size: "184 KB", by: owner, when: "2 days ago" },
    { name: "Security questionnaire.xlsx", size: "96 KB", by: second.split(" ")[0], when: "3 days ago" },
    { name: `${d.name} — Mutual action plan.pdf`, size: "1.2 MB", by: owner, when: "Last week" },
    { name: "Discovery call notes.md", size: "8 KB", by: owner, when: "3 weeks ago" },
  ]
  const deals: Deal[] = [
    { name: `${d.name} — Platform 2027`, stage: d.stage, amount: `$${arrK}k`, close: x.close, prob: stageWeight[d.stage], primary: true },
    {
      name: `Seat expansion +${Math.round(x.seats * 0.3)}`,
      stage: si >= 3 ? "Discovery" : "Qualified",
      amount: `$${Math.round(arrK * 0.28)}k`,
      close: "Q2 2027",
      prob: si >= 3 ? 25 : 10,
      primary: false,
    },
    { name: "Pilot 2026", stage: "Closed won", amount: `$${Math.max(4, Math.round(arrK * 0.12))}k`, close: "Mar 4", prob: 100, primary: false },
  ]
  const tasks: Task[] = [
    { text: x.next, due: "Thu", done: false },
    { text: `Send recap + mutual action plan to ${p0}`, due: "Fri", done: false },
    { text: "Update close date & next step in CRM", due: "Today", done: R() > 0.5 },
  ]
  const meetings: Meeting[] = [
    { title: si >= 3 ? "Contract review" : "Discovery deep-dive", when: "Thu, 10:00", attendees: 3 + Math.round(R() * 3) },
    { title: `Weekly sync with ${p0}`, when: "Mon, 15:30", attendees: 2 },
  ]
  const techs: string[] = []
  while (techs.length < 6) {
    const tech = TECH[Math.floor(R() * TECH.length)]
    if (!techs.includes(tech)) techs.push(tech)
  }
  const comp = [COMPETITORS[Math.floor(R() * COMPETITORS.length)]]
  const c2 = COMPETITORS[Math.floor(R() * COMPETITORS.length)]
  if (c2 !== comp[0]) comp.push(c2)
  const funding = ["Seed", "Series A", "Series B", "Series C", "Series D"][Math.min(4, Math.floor(d.score / 22))]
  const raised = `$${Math.round((arrK * (3 + R() * 8)) / 10) * 10}M`
  const look = accounts
    .map((other, j) => [j, Math.abs(other.score - d.score) + (other.stage === d.stage ? 0 : 6)] as const)
    .filter(([j]) => j !== i && details[accounts[j].slug])
    .sort((a, b) => a[1] - b[1])
    .slice(0, 3)
    .map(([j]) => j)
  const strength = people.map((_, k) => Math.max(1, Math.min(5, Math.round(5 - k * 1.2 + (R() - 0.5)))))
  const founded = 2012 + Math.floor(R() * 10)
  const reply = Math.round(48 + R() * 40)
  const resp = ["1h 40m", "3h 10m", "5h", "45m"][Math.floor(R() * 4)]

  return {
    arrK, si, health, ok, warn, arr, seats, heat, touches, meets, active, feats, wau, hist,
    threads, files, deals, tasks, meetings, techs, comp, funding, raised, founded, look, strength,
    lastContact: ["2 h ago", "Yesterday", "4 days ago", "2 weeks ago"],
    reply, resp,
    renew: x.close.startsWith("Closed") ? "Oct 28, 2027" : "—",
    people,
  }
}

/* ---------- Deal score tab ---------- */

export type Tier = { min: number; label: string; tone: "g" | "b" | "a" | "r" }
export const TIERS: Tier[] = [
  { min: 90, label: "Likely to close", tone: "g" },
  { min: 75, label: "On track", tone: "b" },
  { min: 55, label: "Needs work", tone: "a" },
  { min: 0, label: "At risk", tone: "r" },
]
export const SCORE_MIN = 30

export const CRITERIA = [
  { name: "ICP match", why: ["Size, industry and stack match your best customers", "Right industry, but smaller than your typical customer", "Few traits in common with deals you have won"] },
  { name: "Buying intent", why: ["Pricing page visits and an active evaluation", "Some research activity, no active evaluation yet", "No buying signals in the last 30 days"] },
  { name: "Engagement", why: ["Replies within hours, meetings every week", "Replies, but meetings are infrequent", "Engagement dropped this month"] },
  { name: "Budget & timing", why: ["Budget approved and close date confirmed", "Budget discussed, timeline not confirmed", "No budget or timeline yet"] },
] as const

export const tierOf = (score: number) => TIERS.find((tier) => score >= tier.min) ?? TIERS[TIERS.length - 1]
export const trackX = (score: number) => Math.max(1, Math.min(99, ((score - SCORE_MIN) / (100 - SCORE_MIN)) * 100))
export const bandOf = (v: number) => (v >= 85 ? 0 : v >= 65 ? 1 : 2)
const lower = (text: string) => text.charAt(0).toLowerCase() + text.slice(1)

export type Marker = { index: number; x: number; lane: number; me: boolean }

export function dealScore(i: number, E: FullData) {
  const d: Account = accounts[i]
  const x = details[d.slug]
  const s = d.score
  const tier = tierOf(s)
  const R = seeded(i * 71 + 13)
  const delta = E.warn > E.ok ? -(6 + Math.floor(R() * 8)) : 2 + Math.floor(R() * 7)
  const fit = x.fit
  const lo = fit.indexOf(Math.min(...fit))
  const hi = fit.indexOf(Math.max(...fit))

  /** The description, as runs of plain and bold text. */
  let desc: { b?: boolean; t: string }[]
  if (tier.tone === "g") {
    desc = [{ b: true, t: d.name }, { t: ` is strong on all four criteria. Keep the momentum: ${lower(x.next)}.` }]
  } else if (fit[hi] < 65) {
    desc = [
      { b: true, t: d.name },
      { t: " is below target on all four criteria, and " },
      { b: true, t: lower(CRITERIA[lo].name) },
      { t: ` is the weakest. ${CRITERIA[lo].why[bandOf(fit[lo])]}.` },
    ]
  } else {
    desc = [
      { b: true, t: d.name },
      { t: ` scores well on ${lower(CRITERIA[hi].name)}, but ` },
      { b: true, t: lower(CRITERIA[lo].name) },
      { t: ` is pulling the score down. ${CRITERIA[lo].why[bandOf(fit[lo])]}.` },
    ]
  }

  const others = accounts.map((_, j) => j).filter((j) => j !== i && details[accounts[j].slug])
  const peers = others
    .slice()
    .sort((a, b) => Math.abs(accounts[a].score - s) - Math.abs(accounts[b].score - s) || a - b)
    .slice(0, 5)
  const sc = others.map((j) => accounts[j].score).sort((a, b) => a - b)
  const median = sc.length % 2 ? sc[(sc.length - 1) / 2] : Math.round((sc[sc.length / 2 - 1] + sc[sc.length / 2]) / 2)
  const ahead = sc.filter((v) => v < s).length
  const lanes: number[][] = [[], [], []]
  const placed: Marker[] = []
  for (const j of [i, ...peers]) {
    const px = trackX(accounts[j].score)
    const gap = j === i ? 7 : 5.5
    for (let lane = 0; lane < lanes.length; lane++) {
      if (lanes[lane].every((q) => Math.abs(q - px) >= gap)) {
        lanes[lane].push(px)
        placed.push({ index: j, x: px, lane, me: j === i })
        break
      }
    }
  }
  const top = Math.max(...placed.map((p) => p.lane))
  placed.sort((a, b) => a.lane - b.lane || a.x - b.x)

  const segments = TIERS.slice()
    .reverse()
    .map((t, k, list) => ({ tier: t, width: (k < list.length - 1 ? list[k + 1].min : 100) - Math.max(SCORE_MIN, t.min) }))

  const summary =
    ahead === 0
      ? `Lowest of ${sc.length + 1} deals`
      : ahead === sc.length
        ? `Highest of ${sc.length + 1} deals`
        : `Ahead of ${ahead} of ${sc.length} other deals`

  const rows = fit.map((v, k) => ({
    ...CRITERIA[k],
    value: v,
    lift: Math.max(0, Math.round((95 - v) / 4)),
    strong: v >= 85,
    lowest: k === lo,
    why: CRITERIA[k].why[bandOf(v)],
  }))

  return { tier, delta, desc, median, summary, markers: placed, top, segments, rows }
}
