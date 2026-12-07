/**
 * Copilot's scripted answers, worked out from the live CRM data the same way
 * the reference does: a question is routed by keywords and mentioned account
 * names to one of a few answer builders (churn risk, why a score changed,
 * outbound drafts, call summaries, one account, a pipeline snapshot).
 */
import { type Stage, accounts, owners, stages } from "../data"
import { details } from "./details"

/** A run of rich text: plain words, an account chip, bold, dimmed, a stage label or the skill chip. */
export type Seg =
  | string
  | { acc: number }
  | { b: string }
  | { dim: string }
  | { stage: Stage }
  | { skill: true }

export type Draft = { to: string; subject: string; body: string }

export type Block =
  | { p: Seg[] }
  | { ul: Seg[][] }
  | { h: string }
  | { table: number[] }
  | { file: string }
  | { draft: Draft }

export type Spec = {
  title: string
  /** Accounts the answer is about. */
  flags: number[]
  steps: string[]
  blocks: Block[]
  follow: string[]
}

/** Saved threads in the sidebar replay these questions. */
export const savedThreads: Record<string, string> = {
  "draft-outbound": "Draft outbound for top-fit accounts",
  "summarize-calls": "Summarize last week’s calls",
  "arc-score": "Why did Arc’s score drop?",
}

export const suggestions = [
  "Show churn risk across all accounts",
  "Why did Arc’s score drop?",
  "Draft outbound for top-fit accounts",
  "Summarize last week’s calls",
] as const

const all = () => accounts.map((_, index) => index)
const info = (index: number) => details[accounts[index].slug]
const escapeRegExp = (text: string) => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
const lc = (text: string) => text.charAt(0).toLowerCase() + text.slice(1)
const firstName = (name: string) => name.split(" ")[0]
const words = (n: number) => ["No", "One", "Two", "Three", "Four", "Five", "Six"][n] ?? String(n)
const money = (thousands: number) => `$${thousands}k`

function warnings(index: number) {
  return info(index).signals.filter(([kind]) => kind === "warn").map(([, text]) => text)
}

function activityCount() {
  return accounts.reduce((sum, account) => sum + details[account.slug].activity.length, 0)
}

/** Indices of the accounts named in `text`, in table order. */
export function mentions(text: string) {
  const padded = ` ${text.toLowerCase()} `
  return all().filter((index) =>
    new RegExp(`[^a-z0-9]${escapeRegExp(accounts[index].name.toLowerCase())}[^a-z0-9]`).test(padded),
  )
}

/** The question as the user bubble shows it: the first mention of each account becomes a chip. */
export function questionSegs(text: string): Seg[] {
  let segs: Seg[] = [text]
  for (const index of mentions(text)) {
    const pattern = new RegExp(`(^|[^\\w])(${escapeRegExp(accounts[index].name)})(?!\\w)`, "i")
    const at = segs.findIndex((seg) => typeof seg === "string" && pattern.test(seg))
    if (at < 0) continue
    const source = segs[at] as string
    const match = pattern.exec(source)!
    const start = match.index + match[1].length
    const end = start + match[2].length
    segs = [...segs.slice(0, at), source.slice(0, start), { acc: index }, source.slice(end), ...segs.slice(at + 1)]
  }
  return segs.filter((seg) => seg !== "")
}

function churn(): Spec {
  const risky = all()
    .filter((i) => accounts[i].stage !== "Closed won" && (accounts[i].score < 60 || warnings(i).length > 1))
    .sort((a, b) => accounts[a].score - accounts[b].score)
    .slice(0, 3)
  const calm = accounts.length - risky.length
  const month = new Date().toLocaleString("en", { month: "short" }).toLowerCase()
  return {
    title: "Churn risk",
    flags: risky,
    steps: [`Read ${accounts.length} accounts`, `Checked ${activityCount()} activities and signals`, "Ran Churn risk skill"],
    blocks: [
      { p: [`${words(risky.length)} accounts flagged this month:`] },
      { table: risky },
      { file: `churn-risk-${month}.md` },
      { h: "Highlights" },
      {
        ul: [
          ...risky.map((i): Seg[] => [{ acc: i }, ` ${lc(warnings(i)[0] ?? "went quiet in the last two weeks")}`]),
          [`${calm} other accounts show no risk signals`],
        ],
      },
    ],
    follow: risky.length
      ? [`Draft a save-plan email to ${accounts[risky[0]].name}`, `Why did ${accounts[risky[0]].name}’s score drop?`]
      : [],
  }
}

function why(index: number): Spec {
  const account = accounts[index]
  const x = info(index)
  const warn = warnings(index)
  const person = x.people[0]?.[0]
  return {
    title: `Why ${account.name}’s score changed`,
    flags: [index],
    steps: [`Opened ${account.name}`, "Compared last 30 days of activity", "Recomputed fit score"],
    blocks: [
      {
        p: [
          { acc: index },
          "’s fit score is ",
          { b: String(account.score) },
          `. ${warn.length ? "Two things drove most of the change:" : "Nothing alarming: the score is driven by:"}`,
        ],
      },
      { ul: (warn.length ? warn : x.signals.map(([, text]) => text)).slice(0, 3).map((text) => [text]) },
      { table: [index] },
      { h: "What I’d do next" },
      {
        ul: [
          [x.next],
          [person ? `Re-engage ${person} with a short check-in` : "Find a new champion: no active contact left"],
        ],
      },
    ],
    follow: [person ? `Draft a check-in email to ${person}` : `Find contacts at ${account.name}`, "Show churn risk across all accounts"],
  }
}

function draftOutbound(): Spec {
  const top = all()
    .filter((i) => accounts[i].stage !== "Closed won")
    .sort((a, b) => accounts[b].score - accounts[a].score)
    .slice(0, 3)
  const lead = accounts[top[0]]
  const x = details[lead.slug]
  const person = x.people[0]?.[0] ?? "there"
  const good = x.signals.find(([kind]) => kind === "ok")?.[1] ?? "your team is growing"
  return {
    title: "Outbound for top-fit accounts",
    flags: top,
    steps: ["Ranked open accounts by fit", "Pulled recent signals", "Wrote a first-touch draft"],
    blocks: [
      { p: ["The three best-fit accounts without a signed deal:"] },
      { table: top },
      { p: ["Draft for ", { acc: top[0] }, ", based on their latest signal:"] },
      {
        draft: {
          to: `${person} · ${x.domain}`,
          subject: `Quick idea for ${lead.name}’s next quarter`,
          body: `Hi ${firstName(person)}, saw that ${lc(good)}. Teams at that stage usually lose deals between handoffs, and that’s exactly where Fieldnote helps. Worth 15 minutes this week?`,
        },
      },
    ],
    follow: ["Draft the other two", "Make it shorter and more casual"],
  }
}

function draftFor(index: number): Spec {
  const account = accounts[index]
  const x = info(index)
  const person = x.people[0]?.[0] ?? "there"
  return {
    title: `Draft for ${account.name}`,
    flags: [index],
    steps: [`Opened ${account.name}`, "Read latest signals", "Wrote a draft"],
    blocks: [
      { p: ["Here’s a short note for ", { acc: index }, ":"] },
      {
        draft: {
          to: `${person} · ${x.domain}`,
          subject: `Following up on ${account.name}`,
          body: `Hi ${firstName(person)}, picking up from our last conversation. ${x.next} still makes sense on our side. Does early next week work?`,
        },
      },
    ],
    follow: ["Make it shorter and more casual", `Why did ${account.name}’s score change?`],
  }
}

function calls(): Spec {
  const items = all()
    .flatMap((i) => info(i).activity.filter(([kind]) => kind === "call" || kind === "meeting").map((activity) => ({ i, activity })))
    .slice(0, 5)
  return {
    title: "Last week’s calls",
    flags: [...new Set(items.map((item) => item.i))],
    steps: [`Collected ${items.length} calls and meetings`, "Read transcripts and notes", "Summarized outcomes"],
    blocks: [
      { p: [`${words(items.length)} conversations worth knowing about:`] },
      {
        ul: items.map(({ i, activity }): Seg[] => [
          { acc: i },
          ` ${lc(activity[1])} `,
          { dim: `· ${activity[2].toLowerCase()}` },
        ]),
      },
      { file: "call-notes-week.md" },
      { h: "Pattern" },
      {
        p: [
          "Pricing and security come up in most late-stage calls. Getting the security pack out earlier would likely shorten two of these deals.",
        ],
      },
    ],
    follow: ["Which deals are blocked on security?", "Show churn risk across all accounts"],
  }
}

function accountSummary(index: number): Spec {
  const account = accounts[index]
  const x = info(index)
  return {
    title: account.name,
    flags: [index],
    steps: [`Opened ${account.name}`, `Read ${x.activity.length} activities`, "Summarized"],
    blocks: [
      {
        p: [
          { acc: index },
          " is in ",
          { b: account.stage },
          ` with ${owners[account.owner].name}: ${money(account.arr)} ARR, fit ${account.score}, last touch ${account.touched.toLowerCase()}.`,
        ],
      },
      { table: [index] },
      { h: "Signals" },
      { ul: x.signals.map(([kind, text]): Seg[] => (kind === "ok" ? [text] : [{ b: "Risk:" }, ` ${text}`])) },
      { h: "Next step" },
      { p: [x.next] },
    ],
    follow: [`Draft a follow-up to ${x.people[0]?.[0] ?? account.name}`, `Why did ${account.name}’s score change?`],
  }
}

function snapshot(): Spec {
  return {
    title: "Pipeline snapshot",
    flags: [],
    steps: [`Read ${accounts.length} accounts`, "Grouped by stage"],
    blocks: [
      { p: ["I didn’t find a specific account in that, so here’s where the pipeline stands:"] },
      {
        ul: stages
          .map((stage) => {
            const inStage = accounts.filter((account) => account.stage === stage)
            return { stage, count: inStage.length, arr: inStage.reduce((sum, account) => sum + account.arr, 0) }
          })
          .filter(({ count }) => count > 0)
          .map(({ stage, count, arr }): Seg[] => [
            { stage },
            ` · ${count}${count === 1 ? " account" : " accounts"} · ${money(arr)}`,
          ]),
      },
    ],
    follow: ["Show churn risk across all accounts", "Draft outbound for top-fit accounts"],
  }
}

/** Picks the answer for a question (the skill forces the churn-risk answer). */
export function answerFor(text: string, skill: boolean): Spec {
  const t = text.toLowerCase()
  const named = mentions(text)
  if (skill || /churn|risk|at.risk|flag/.test(t)) return churn()
  if (/why|drop|score/.test(t)) return why(named[0] ?? accounts.findIndex((account) => account.name === "Arc"))
  if (/draft|outbound|email|sequence/.test(t)) return named.length ? draftFor(named[0]) : draftOutbound()
  if (named.length && !/call|meeting|last week/.test(t)) return accountSummary(named[0])
  if (/call|meeting|summar|last week/.test(t)) return calls()
  return snapshot()
}

/** Streaming pieces of a text run: words one by one, chips and labels whole. */
export type Chunk =
  | { kind: "text" | "b" | "dim"; text: string }
  | { kind: "acc"; index: number }
  | { kind: "stage"; stage: Stage }
  | { kind: "skill" }

const wordPattern = /[^\s]+\s*|\s+/g

export function chunksOf(segs: Seg[]): Chunk[] {
  const out: Chunk[] = []
  for (const seg of segs) {
    if (typeof seg === "string") for (const word of seg.match(wordPattern) ?? []) out.push({ kind: "text", text: word })
    else if ("acc" in seg) out.push({ kind: "acc", index: seg.acc })
    else if ("b" in seg) for (const word of seg.b.match(wordPattern) ?? []) out.push({ kind: "b", text: word })
    else if ("dim" in seg) for (const word of seg.dim.match(wordPattern) ?? []) out.push({ kind: "dim", text: word })
    else if ("stage" in seg) out.push({ kind: "stage", stage: seg.stage })
    else out.push({ kind: "skill" })
  }
  return out
}
