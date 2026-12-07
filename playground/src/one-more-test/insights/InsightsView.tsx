import * as React from "react"
import {
  ArrowDownward as ArrowDownwardIcon,
  ArrowUpward as ArrowUpwardIcon,
  BarChart as BarChartIcon,
  Bolt as BoltIcon,
  ChatBubble as ChatBubbleIcon,
  Download as DownloadIcon,
  Error as ErrorIcon,
  Flag as FlagIcon,
  Sync as SyncIcon,
  TrendingUp as TrendingUpIcon,
  VitalSigns as VitalSignsIcon,
} from "@nine-thirty-five/material-symbols-react/rounded/500"

import { type OwnerId, findAccount, owners } from "../data"
import { Initials, Logo } from "../parts"
import { useRoute } from "../route"
import {
  type Kpi,
  type Period,
  type PeriodData,
  type Rep,
  type Severity,
  activity,
  lossFacts,
  lossReasons,
  periods,
  risks,
  severities,
  teamStats,
} from "./insights-data"
import "./insights.css"

/**
 * Insights · Pipeline report: AI overview, key metrics, the closed won chart,
 * loss reasons, deals at risk and team activity. The period switch drives the
 * first three cards; the other cards keep their own state like the reference.
 */

type Vars = React.CSSProperties & Record<`--${string}`, string | number>

const periodOptions: { key: Period; label: string }[] = [
  { key: "30d", label: "30D" },
  { key: "90d", label: "90D" },
  { key: "12m", label: "12M" },
]

const reduceMotion = () =>
  typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches

/** $412k under a million, $1.19M / $1.5M above (thousands in). */
export function money(thousands: number) {
  if (thousands >= 1000) return `$${(thousands / 1000).toFixed(2).replace(/\.?0+$/, "")}M`
  return `$${Math.round(thousands)}k`
}

function formatKpi(kpi: Pick<Kpi, "format">, value: number) {
  if (kpi.format === "money") return money(value)
  if (kpi.format === "percent") return `${Math.round(value)}%`
  return `${Math.round(value)} days`
}

/** Counts from the last value to `target` (the reference's number roll). */
function useCountUp(target: number) {
  const [value, setValue] = React.useState(target)
  const from = React.useRef(target)
  React.useEffect(() => {
    const start = from.current
    from.current = target
    if (start === target || reduceMotion()) {
      setValue(target)
      return
    }
    let frame = 0
    const began = performance.now()
    const tick = (now: number) => {
      const t = Math.min(1, (now - began) / 600)
      const eased = 1 - (1 - t) ** 3
      setValue(start + (target - start) * eased)
      if (t < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [target])
  return value
}

/**
 * Segmented switch with a sliding white pill, like the reference's. The pill
 * is measured from the pressed button and moved with unitless custom
 * properties that the stylesheet multiplies by the 1px token.
 */
function Segmented<T extends string>({
  label,
  options,
  value,
  onChange,
  className,
}: {
  label: string
  options: { key: T; label: React.ReactNode; aria?: string }[]
  value: T
  onChange: (next: T) => void
  className?: string
}) {
  const ref = React.useRef<HTMLDivElement>(null)
  const [pill, setPill] = React.useState<{ x: number; w: number } | null>(null)
  React.useLayoutEffect(() => {
    const measure = () => {
      const button = ref.current?.querySelector<HTMLElement>('[aria-pressed="true"]')
      if (button) setPill({ x: button.offsetLeft, w: button.offsetWidth })
    }
    measure()
    const observer = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(measure)
    if (ref.current) observer?.observe(ref.current)
    return () => observer?.disconnect()
  }, [value])
  return (
    <div ref={ref} className={`omt-in-seg${className ? ` ${className}` : ""}`} role="group" aria-label={label}>
      {pill ? (
        <i
          className="omt-in-seg-pill"
          aria-hidden="true"
          style={{ "--omt-in-pill-x": pill.x, "--omt-in-pill-w": pill.w } as Vars}
        />
      ) : null}
      {options.map((option) => (
        <button
          key={option.key}
          type="button"
          className="omt-in-seg-option"
          aria-pressed={option.key === value}
          aria-label={option.aria}
          onClick={() => onChange(option.key)}
        >
          {option.label}
        </button>
      ))}
    </div>
  )
}

function Card({
  title,
  icon: Icon,
  meta,
  wide = false,
  flush = false,
  children,
}: {
  title: string
  icon?: React.ComponentType<React.SVGProps<SVGSVGElement>>
  meta?: React.ReactNode
  wide?: boolean
  flush?: boolean
  children: React.ReactNode
}) {
  const id = `omt-in-${title.toLowerCase().replace(/\W+/g, "-")}`
  return (
    <section className="omt-in-card" data-wide={wide ? "" : undefined} aria-labelledby={id}>
      <div className="omt-in-head">
        <h2 className="omt-in-title" id={id}>
          {Icon ? <Icon className="omt-icon" aria-hidden="true" /> : null}
          {title}
        </h2>
        {meta ? <div className="omt-in-meta">{meta}</div> : null}
      </div>
      <div className="omt-in-body" data-flush={flush ? "" : undefined}>
        {children}
      </div>
    </section>
  )
}

function Change({ up, children }: { up: boolean; children: React.ReactNode }) {
  const Arrow = up ? ArrowUpwardIcon : ArrowDownwardIcon
  return (
    <span className="omt-in-change">
      <Arrow className="omt-icon" aria-hidden="true" />
      {children}
    </span>
  )
}

/* ---------- AI Overview ---------- */

function AccountChip({ slug, onOpen }: { slug: string; onOpen: (slug: string) => void }) {
  const account = findAccount(slug)
  if (!account) return null
  return (
    <button type="button" className="omt-in-chip" aria-label={`Open ${account.name}`} onClick={() => onOpen(slug)}>
      <Logo account={account} size="sm" />
      <span>{account.name}</span>
    </button>
  )
}

function AiOverview({
  data,
  onOpenAccount,
  onAsk,
}: {
  data: PeriodData
  onOpenAccount: (slug: string) => void
  onAsk: (question: string) => void
}) {
  const [run, setRun] = React.useState(0)
  const [spinning, setSpinning] = React.useState(false)

  React.useEffect(() => {
    if (!spinning) return
    const timer = window.setTimeout(() => setSpinning(false), 1400)
    return () => window.clearTimeout(timer)
  }, [spinning, run])

  const chip = (slug: string) => <AccountChip key={slug} slug={slug} onOpen={onOpenAccount} />
  const parts: React.ReactNode[] = [
    `Over the last ${data.label} the team closed `,
    <b key="won">{money(data.won)}</b>,
    " in new ARR, ",
    <span key="up" className="omt-in-up">
      up {data.wonChange}
    </span>,
    " on the previous period. ",
    chip("perplexity"),
    " and ",
    chip("cursor"),
    " drove most of the growth, while win rate climbed to ",
    <b key="rate">{data.winRate}</b>,
    ". The main risk is concentration: three Critical deals worth ",
    <b key="risk">$206k</b>,
    " — led by ",
    chip("linear"),
    " — have gone quiet, and ",
    <span key="down" className="omt-in-down">
      price
    </span>,
    " is still the top reason deals are lost.",
  ]

  // Regenerate types the paragraph back in word by word.
  let word = 0
  const typed =
    run === 0
      ? parts
      : parts.flatMap((part, index) => {
          if (typeof part !== "string") {
            return [
              <span key={`p${index}`} className="omt-in-word" style={{ "--omt-in-i": word++ } as Vars}>
                {part}
              </span>,
            ]
          }
          return part
            .split(/(?<=\s)/)
            .filter(Boolean)
            .map((piece, at) => (
              <span key={`p${index}-${at}`} className="omt-in-word" style={{ "--omt-in-i": word++ } as Vars}>
                {piece}
              </span>
            ))
        })

  return (
    <Card
      title="AI Overview"
      icon={BoltIcon}
      wide
      meta={
        <>
          <span className="omt-in-dim">Generated 2 min ago</span>
          <button
            type="button"
            className="omt-in-regen"
            data-spin={spinning ? "" : undefined}
            onClick={() => {
              setRun((count) => count + 1)
              setSpinning(true)
            }}
          >
            <SyncIcon className="omt-icon" aria-hidden="true" />
            Regenerate
          </button>
        </>
      }
    >
      <p key={run} className="omt-in-ai" aria-live="polite">
        {typed}
      </p>
      <div className="omt-in-asks">
        {["Why is win rate up?", "Which deals could slip this month?", "Draft a weekly update for the team"].map(
          (question) => (
            <button key={question} type="button" className="omt-in-ask" onClick={() => onAsk(question)}>
              <ChatBubbleIcon className="omt-icon" aria-hidden="true" />
              {question}
            </button>
          ),
        )}
      </div>
    </Card>
  )
}

/* ---------- Key metrics ---------- */

function sparkPath(ys: number[]) {
  const step = 100 / (ys.length - 1)
  return ys.map((y, index) => `${index ? "L" : "M"}${(index * step).toFixed(1)} ${y}`).join("")
}

function KpiTile({ kpi, index, period }: { kpi: Kpi; index: number; period: string }) {
  const value = useCountUp(kpi.value)
  const tipId = `omt-in-tip-${index}`
  return (
    <div className="omt-in-kpi">
      <div>
        <button type="button" className="omt-in-kpi-label" aria-describedby={tipId}>
          {kpi.label}
          <span className="omt-in-tip" role="tooltip" id={tipId}>
            {kpi.tip}
          </span>
        </button>
      </div>
      <div className="omt-in-kpi-value">
        <b>{formatKpi(kpi, value)}</b>
        <Change up={kpi.up}>{kpi.change}</Change>
      </div>
      <svg className="omt-in-spark" viewBox="0 0 100 28" preserveAspectRatio="none" aria-hidden="true">
        <path d={sparkPath(kpi.spark)} vectorEffect="non-scaling-stroke" />
      </svg>
      <div className="omt-in-kpi-compare">vs previous {period}</div>
    </div>
  )
}

function KeyMetrics({ data }: { data: PeriodData }) {
  return (
    <Card title="Key metrics" wide flush meta={<span className="omt-in-dim">Last {data.label}</span>}>
      <div className="omt-in-kpis">
        {data.kpis.map((kpi, index) => (
          <KpiTile key={kpi.label} kpi={kpi} index={index} period={data.label} />
        ))}
      </div>
    </Card>
  )
}

/* ---------- Closed won ARR ---------- */

const CHART_W = 1000
const CHART_H = 220

function linePath(ys: number[]) {
  const step = CHART_W / (ys.length - 1)
  return ys.map((y, index) => `${index ? "L" : "M"}${(index * step).toFixed(1)} ${y}`).join("")
}

function ArrChart({ data, period }: { data: PeriodData; period: Period }) {
  const [active, setActive] = React.useState<number | null>(null)
  const plotRef = React.useRef<HTMLDivElement>(null)
  const last = data.current.length - 1
  const valueAt = (y: number) => ((CHART_H - y) / CHART_H) * data.max
  const previousTotal = valueAt(data.previous[last])
  const pct = (index: number) => (index / last) * 100

  React.useEffect(() => setActive(null), [period])

  const onMove = (event: React.PointerEvent) => {
    const rect = plotRef.current?.getBoundingClientRect()
    if (!rect || rect.width === 0) return
    const ratio = Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width))
    setActive(Math.round(ratio * last))
  }

  const onKey = (event: React.KeyboardEvent) => {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return
    event.preventDefault()
    const delta = event.key === "ArrowLeft" ? -1 : 1
    setActive((index) => Math.min(last, Math.max(0, (index ?? last) + delta)))
  }

  const at = active ?? last
  const x = pct(at)
  return (
    <Card
      title="Closed won ARR"
      icon={TrendingUpIcon}
      wide
      meta={
        <span className="omt-in-legend">
          <span>
            <i aria-hidden="true" />
            This period
          </span>
          <span>
            <i aria-hidden="true" data-previous="" />
            Previous
          </span>
        </span>
      }
    >
      <div className="omt-in-total">
        <b>{money(data.won)}</b>
        <Change up>{data.wonChange}</Change>
        <span className="omt-in-dim">
          vs {money(previousTotal)} previous {data.label}
        </span>
      </div>
      <div
        className="omt-in-chart"
        tabIndex={0}
        role="img"
        aria-label="Closed won ARR, cumulative. Use left and right arrow keys to read values."
        onKeyDown={onKey}
        onBlur={() => setActive(null)}
      >
        <div className="omt-in-yaxis" aria-hidden="true">
          <span>{money(data.max)}</span>
          <span>{money(data.max / 2)}</span>
          <span>$0</span>
        </div>
        <div
          ref={plotRef}
          key={period}
          className="omt-in-plot"
          data-active={active === null ? undefined : ""}
          onPointerMove={onMove}
          onPointerLeave={() => setActive(null)}
        >
          <svg viewBox={`0 0 ${CHART_W} ${CHART_H}`} preserveAspectRatio="none" aria-hidden="true">
            <defs>
              <linearGradient id="omt-in-area" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" className="omt-in-stop" />
                <stop offset="1" className="omt-in-stop" data-end="" />
              </linearGradient>
            </defs>
            <g className="omt-in-grid">
              <line x1="0" x2={CHART_W} y1="0.5" y2="0.5" vectorEffect="non-scaling-stroke" />
              <line x1="0" x2={CHART_W} y1={CHART_H / 2} y2={CHART_H / 2} vectorEffect="non-scaling-stroke" />
            </g>
            <line
              className="omt-in-base"
              x1="0"
              x2={CHART_W}
              y1={CHART_H - 0.5}
              y2={CHART_H - 0.5}
              vectorEffect="non-scaling-stroke"
            />
            <path
              className="omt-in-area"
              d={`${linePath(data.current)}L${CHART_W} ${CHART_H}L0 ${CHART_H}Z`}
              fill="url(#omt-in-area)"
            />
            <path className="omt-in-previous" d={linePath(data.previous)} vectorEffect="non-scaling-stroke" />
            <path className="omt-in-line" d={linePath(data.current)} pathLength={1} vectorEffect="non-scaling-stroke" />
          </svg>
          <i
            className="omt-in-end"
            aria-hidden="true"
            style={{ "--omt-in-y": `${(data.current[last] / CHART_H) * 100}%` } as Vars}
          />
          <i className="omt-in-hairline" aria-hidden="true" style={{ "--omt-in-x": `${x}%` } as Vars} />
          <i
            className="omt-in-dot"
            data-previous=""
            aria-hidden="true"
            style={{ "--omt-in-x": `${x}%`, "--omt-in-y": `${(data.previous[at] / CHART_H) * 100}%` } as Vars}
          />
          <i
            className="omt-in-dot"
            aria-hidden="true"
            style={{ "--omt-in-x": `${x}%`, "--omt-in-y": `${(data.current[at] / CHART_H) * 100}%` } as Vars}
          />
          <div
            className="omt-in-tooltip"
            role="status"
            data-flip={x > 70 ? "" : undefined}
            style={{ "--omt-in-x": `${x}%` } as Vars}
          >
            {active === null ? null : (
              <>
                <b>{data.dates[at]}</b>
                <span>
                  <i aria-hidden="true" />
                  This period<em>{money(valueAt(data.current[at]))}</em>
                </span>
                <span>
                  <i aria-hidden="true" data-previous="" />
                  Previous<em>{money(valueAt(data.previous[at]))}</em>
                </span>
              </>
            )}
          </div>
        </div>
        <div className="omt-in-xaxis" aria-hidden="true">
          {data.axis.map((label) => (
            <span key={label}>{label}</span>
          ))}
        </div>
      </div>
    </Card>
  )
}

/* ---------- Why deals are lost ---------- */

function LossCard() {
  const [selected, setSelected] = React.useState<number | null>(null)
  // The finding stays in place while its panel folds shut.
  const [shown, setShown] = React.useState<number | null>(null)
  const toggle = (index: number) => {
    setSelected((current) => (current === index ? null : index))
    setShown(index)
  }
  const total = lossReasons.reduce((sum, reason) => sum + reason.count, 0)
  return (
    <Card title="Why deals are lost" icon={ErrorIcon} meta={<span className="omt-in-dim">100 lost · last 12 months</span>}>
      <div className="omt-in-loss" data-selected={selected === null ? undefined : ""}>
        <div className="omt-in-stack" role="group" aria-label="Loss reasons">
          {lossReasons.map((reason, index) => (
            <button
              key={reason.label}
              type="button"
              className="omt-in-stack-part"
              data-tone={reason.tone}
              data-on={selected === index ? "" : undefined}
              aria-label={`${reason.label}, ${reason.count} deals`}
              style={{ "--omt-in-grow": reason.count } as Vars}
              onClick={() => toggle(index)}
            />
          ))}
        </div>
        <div className="omt-in-reasons">
          {lossReasons.map((reason, index) => (
            <button
              key={reason.label}
              type="button"
              className="omt-in-reason"
              aria-pressed={selected === index}
              onClick={() => toggle(index)}
            >
              <i data-tone={reason.tone} aria-hidden="true" />
              <span>{reason.label}</span>
              <span className="omt-in-reason-pct">{`${Math.round((reason.count / total) * 100)}%`}</span>
              <b>{reason.count}</b>
            </button>
          ))}
        </div>
        <div className="omt-in-why" aria-live="polite">
          <div>
            <p>
              {shown === null ? null : (
                <>
                  <BoltIcon className="omt-icon omt-icon--sm" aria-hidden="true" />
                  <span>{lossReasons[shown].finding}</span>
                </>
              )}
            </p>
          </div>
        </div>
        <div className="omt-in-facts">
          {lossFacts.map((fact) => (
            <div key={fact.label} className="omt-in-fact">
              <span>{fact.label}</span>
              <b>{fact.value}</b>
            </div>
          ))}
        </div>
        <p className="omt-in-hint">
          <BoltIcon className="omt-icon omt-icon--sm" aria-hidden="true" />
          Pick a reason to see what Copilot found behind it.
        </p>
      </div>
    </Card>
  )
}

/* ---------- Deals at risk ---------- */

function RiskCard({ onOpenAccount }: { onOpenAccount: (slug: string) => void }) {
  const [severity, setSeverity] = React.useState<Severity>("critical")
  return (
    <Card title="Deals at risk" icon={FlagIcon} meta={<span className="omt-in-dim">$248k at stake</span>}>
      <Segmented
        label="Severity"
        className="omt-in-seg--fill"
        value={severity}
        onChange={setSeverity}
        options={severities.map(({ key, label }) => ({
          key,
          label: (
            <>
              {label}
              <em>{risks[key].length}</em>
            </>
          ),
        }))}
      />
      <div key={severity} className="omt-in-deals">
        {risks[severity].map((deal) => {
          const account = findAccount(deal.account)
          return (
            <button key={deal.id} type="button" className="omt-in-deal" onClick={() => onOpenAccount(deal.account)}>
              <div className="omt-in-deal-id">{deal.id}</div>
              <div className="omt-in-deal-title">
                {account ? <Logo account={account} size="sm" /> : null}
                {deal.title}
                <em>{deal.arr}</em>
              </div>
              <p className="omt-in-deal-note">{deal.note}</p>
              <div className="omt-in-deal-foot">
                <span className="omt-in-tag" data-severity={severity}>
                  <i aria-hidden="true" />
                  {deal.tag}
                </span>
                <span className="omt-in-deal-when">{deal.when}</span>
              </div>
            </button>
          )
        })}
      </div>
    </Card>
  )
}

/* ---------- Team activity ---------- */

const repIds: OwnerId[] = ["tb", "mo", "on", "kl"]

function TeamCard() {
  const [rep, setRep] = React.useState<Rep>("all")
  const days = activity[rep]
  const weeks = Array.from({ length: 52 }, (_, week) => days.slice(week * 7, week * 7 + 7))
  return (
    <Card
      title="Team activity"
      icon={VitalSignsIcon}
      wide
      meta={
        <Segmented
          label="Rep"
          className="omt-in-seg--reps"
          value={rep}
          onChange={setRep}
          options={[
            { key: "all" as Rep, label: "All" },
            ...repIds.map((id) => ({
              key: id as Rep,
              aria: owners[id].name,
              label: (
                <>
                  <Initials owner={id} size="sm" />
                  {owners[id].first}
                </>
              ),
            })),
          ]}
        />
      }
    >
      <div className="omt-in-stats">
        {teamStats[rep].map((stat) => (
          <div key={stat.label} className="omt-in-fact">
            <span>{stat.label}</span>
            <b>{stat.value}</b>
          </div>
        ))}
      </div>
      <div key={rep} className="omt-in-heat" role="img" aria-label="Daily activity over the last 12 months">
        {weeks.map((week, column) => (
          <div key={column}>
            {[...week].map((level, row) => (
              <i key={row} data-level={level} style={{ "--omt-in-c": column, "--omt-in-r": row } as Vars} />
            ))}
          </div>
        ))}
      </div>
      <div className="omt-in-heat-legend">
        <span>Dec 2025</span>
        <span className="omt-in-scale">
          Less
          {["0", "1", "2", "3", "4"].map((level) => (
            <i key={level} data-level={level} aria-hidden="true" />
          ))}
          More
        </span>
        <span>Today</span>
      </div>
    </Card>
  )
}

/* ---------- Page ---------- */

function exportCsv(period: Period, data: PeriodData) {
  const rows = [
    ["Metric", `Last ${data.label}`, "Change"],
    ...data.kpis.map((kpi) => [kpi.label, formatKpi(kpi, kpi.value), `${kpi.up ? "+" : "-"}${kpi.change}`]),
    ["Closed won ARR", money(data.won), `+${data.wonChange}`],
  ]
  const csv = rows.map((row) => row.map((cell) => `"${cell}"`).join(",")).join("\n")
  const link = document.createElement("a")
  link.href = URL.createObjectURL(new Blob([csv], { type: "text/csv" }))
  link.download = `pipeline-report-${period}.csv`
  link.click()
  URL.revokeObjectURL(link.href)
}

export function InsightsView({ onOpenAccount }: { onOpenAccount: (slug: string) => void }) {
  const [period, setPeriod] = React.useState<Period>("90d")
  const { navigate } = useRoute()
  const data = periods[period]
  return (
    <div className="omt-in" data-slot="insights">
      <header className="omt-in-bar">
        <span className="omt-in-crumb">
          <BarChartIcon className="omt-icon" aria-hidden="true" />
          <span>Insights</span>
          <span className="omt-in-crumb-sep" aria-hidden="true">
            /
          </span>
          <h1>Pipeline report</h1>
        </span>
        <Segmented label="Period" value={period} onChange={setPeriod} options={periodOptions} />
        <span className="omt-in-divider" aria-hidden="true" />
        <button type="button" className="omt-in-export" onClick={() => exportCsv(period, data)}>
          <DownloadIcon className="omt-icon omt-icon--sm" aria-hidden="true" />
          Export CSV
        </button>
      </header>
      <div className="omt-in-wrap">
        <AiOverview data={data} onOpenAccount={onOpenAccount} onAsk={(question) => navigate({ copilot: "new", ask: question })} />
        <KeyMetrics data={data} />
        <ArrChart data={data} period={period} />
        <LossCard />
        <RiskCard onOpenAccount={onOpenAccount} />
        <TeamCard />
      </div>
    </div>
  )
}
