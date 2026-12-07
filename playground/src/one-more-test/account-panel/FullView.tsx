import * as React from "react"
import {
  Add as AddIcon,
  ArrowDownward as ArrowDownwardIcon,
  ArrowUpward as ArrowUpwardIcon,
  AttachFile as AttachFileIcon,
  AttachMoney as AttachMoneyIcon,
  Autorenew as AutorenewIcon,
  Bolt as BoltIcon,
  BusinessCenter as BusinessCenterIcon,
  Call as CallIcon,
  ChatBubble as ChatBubbleIcon,
  Check as CheckIcon,
  CheckCircle as CheckCircleIcon,
  CreditCard as CreditCardIcon,
  Description as DescriptionIcon,
  Download as DownloadIcon,
  Ecg as EcgIcon,
  Edit as EditIcon,
  Error as ErrorIcon,
  Flag as FlagIcon,
  GridView as GridViewIcon,
  Group as GroupIcon,
  Inbox as InboxIcon,
  KeyboardArrowDown as KeyboardArrowDownIcon,
  Language as LanguageIcon,
  LocationOn as LocationOnIcon,
  Mail as MailIcon,
  OpenInNew as OpenInNewIcon,
  Person as PersonIcon,
  Repeat as RepeatIcon,
  Schedule as ScheduleIcon,
  Send as SendIcon,
  TrackChanges as TrackChangesIcon,
  TrendingUp as TrendingUpIcon,
  Videocam as VideocamIcon,
  WorkspacePremium as WorkspacePremiumIcon,
} from "@nine-thirty-five/material-symbols-react/rounded/500"

import { type Account, accounts, formatArr, owners, stageTone, stageWeight } from "../data"
import { type Icon, Logo } from "../parts"
import { activityIcon, Chip, OwnerAvatar, StageChip, Ticks } from "./bits"
import { type AccountDetails, type ActivityItem, fitLabels, initialsOf } from "./details"
import { type FullData, dealScore, fullData, MONTHS, roleOf } from "./fullview-data"
import "./full-view.css"

/**
 * The expanded company view: hero, an "At a glance" card, eight tabs
 * (Overview first) and a details column on the right. The numbers come from
 * the reference's seeded generator (see fullview-data.ts).
 */

type Props = {
  account: Account
  info: AccountDetails
  index: number
  activity: ActivityItem[]
  onAskCopilot: () => void
  onOpenAccount: (slug: string) => void
}

type TabId = "o" | "s" | "a" | "p" | "d" | "e" | "f" | "n"

const pct = (value: number) => `${value}%`
const vars = (entries: Record<string, string | number>) => entries as React.CSSProperties

function Card({ title, right, children, flush, span, className, count }: {
  title: React.ReactNode
  right?: React.ReactNode
  children: React.ReactNode
  flush?: boolean
  span?: boolean
  className?: string
  count?: number
}) {
  return (
    <section className={`omt-pa-fv-card${className ? ` ${className}` : ""}`} data-span={span ? "" : undefined}>
      <div className="omt-pa-fv-ch">
        <span className="omt-pa-fv-tt">
          {title}
          {count !== undefined ? <span className="omt-pa-fv-cnt">{count}</span> : null}
        </span>
        {right}
      </div>
      <div className="omt-pa-fv-in" data-flush={flush ? "" : undefined}>
        {children}
      </div>
    </section>
  )
}

function Dim({ children }: { children: React.ReactNode }) {
  return <span className="omt-pa-fv-dim">{children}</span>
}

function Btn({ icon: Glyph, children, onClick }: { icon?: Icon; children: React.ReactNode; onClick?: () => void }) {
  return (
    <button type="button" className="omt-pa-fv-btn" onClick={onClick}>
      {Glyph ? <Glyph className="omt-icon" aria-hidden="true" /> : null}
      {children}
    </button>
  )
}

function PersonAvatar({ name, tone, size }: { name: string; tone: number; size?: "file" | "note" | "thread" }) {
  return (
    <span className="omt-pa-av omt-pa-fv-av" data-tone={tone % 5} data-fv={size} aria-hidden="true">
      {initialsOf(name)}
    </span>
  )
}

function Strength({ value }: { value: number }) {
  return (
    <span className="omt-pa-fv-str" role="img" aria-label={`Relationship ${value} of 5`}>
      {Array.from({ length: 5 }, (_, k) => (
        <i key={k} data-on={k < value ? "" : undefined} />
      ))}
    </span>
  )
}

/* ---------- Overview pieces ---------- */

function Revenue({ E }: { E: FullData }) {
  const id = React.useId()
  const W = 600
  const H = 160
  const hiA = Math.max(...E.arr) * 1.15
  const hiS = Math.max(...E.seats) * 1.25
  const pts = E.arr.map((v, k) => [((k + 0.5) * W) / 12, H - (v / hiA) * H] as const)
  const line = pts.map(([x, y], k) => `${k ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`).join("")
  const bw = (W / 12) * 0.46
  return (
    <div className="omt-pa-rv">
      <div className="omt-pa-rv-y">
        <span>{`$${Math.round(hiA)}k`}</span>
        <span>{`$${Math.round(hiA / 2)}k`}</span>
        <span>0</span>
      </div>
      <div className="omt-pa-rv-plot">
        <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <linearGradient id={`${id}-g`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" className="omt-pa-rv-stop" stopOpacity="0.22" />
              <stop offset="1" className="omt-pa-rv-stop" stopOpacity="0" />
            </linearGradient>
          </defs>
          <g className="omt-pa-rv-grid" strokeDasharray="3 4" vectorEffect="non-scaling-stroke">
            <line x1="0" x2={W} y1="0.5" y2="0.5" vectorEffect="non-scaling-stroke" />
            <line x1="0" x2={W} y1={H / 2} y2={H / 2} vectorEffect="non-scaling-stroke" />
          </g>
          <line className="omt-pa-rv-base" x1="0" x2={W} y1={H - 0.5} y2={H - 0.5} vectorEffect="non-scaling-stroke" />
          {E.seats.map((v, k) => {
            const h = (v / hiS) * H
            return (
              <rect
                key={k}
                className="omt-pa-rv-bar"
                data-last={k === 11 ? "" : undefined}
                x={((k + 0.5) * W) / 12 - bw / 2}
                y={H - h}
                width={bw}
                height={h}
                rx="3"
              />
            )
          })}
          <path d={`${line}L${W - W / 24} ${H}L${W / 24} ${H}Z`} fill={`url(#${id}-g)`} />
          <path
            className="omt-pa-rv-line"
            d={line}
            fill="none"
            strokeWidth="2.5"
            vectorEffect="non-scaling-stroke"
            strokeLinejoin="round"
            strokeLinecap="round"
          />
        </svg>
        <div className="omt-pa-rv-cols">
          {E.arr.map((v, k) => (
            <div key={k} className="omt-pa-rv-c">
              <i className="omt-pa-rv-dot" style={vars({ "--omt-pa-top": pct((pts[k][1] / H) * 100) })} />
              <div className="omt-pa-rv-tip">
                <b>
                  {MONTHS[k]}
                  {k === 11 ? " (now)" : ""}
                </b>
                <span>
                  <i data-k="arr" />
                  {`ARR $${v}k`}
                </span>
                <span>
                  <i data-k="seats" />
                  {`${E.seats[k]} seats`}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="omt-pa-rv-x">
        {MONTHS.map((month) => (
          <span key={month}>{month}</span>
        ))}
      </div>
    </div>
  )
}

function Overview({ account, info, index, E }: { account: Account; info: AccountDetails; index: number; E: FullData }) {
  const [done, setDone] = React.useState(() => E.tasks.map((task) => task.done))
  const wmax = Math.max(...E.wau)
  const wmin = Math.min(...E.wau)
  const wau = E.wau
    .map((v, k) => `${((k / 11) * 100).toFixed(1)} ${(25 - ((v - wmin) / Math.max(1, wmax - wmin)) * 22).toFixed(1)}`)
    .join("L")
  const days = E.hist.reduce((sum, h) => sum + h.days, 0)
  return (
    <div className="omt-pa-fv-grid">
      <Card title="Deal journey" right={<Dim>{`${days} days since first touch`}</Dim>} span>
        <div className="omt-pa-fv-jr" data-stage={stageTone[account.stage]}>
          {(["Qualified", "Discovery", "Proposal", "Negotiation", "Closed won"] as const).map((stage, k) => {
            const h = E.hist[k]
            return (
              <div key={stage} className="omt-pa-fv-js" data-on={k <= E.si ? "" : undefined} data-cur={k === E.si ? "" : undefined}>
                <i />
                <b>{stage === "Negotiation" ? "Negotiate" : stage}</b>
                <span>{h ? `${h.date} · ${h.days}d` : "Not yet"}</span>
              </div>
            )
          })}
        </div>
      </Card>

      <Card
        title="Revenue & seats"
        right={
          <span className="omt-pa-fv-leg">
            <i data-k="arr" />
            ARR
            <i data-k="seats" />
            Seats
          </span>
        }
        span
      >
        <Revenue E={E} />
      </Card>

      <Card title="Engagement" right={<Dim>Last 12 weeks</Dim>} className="omt-pa-fv-eng">
        <div className="omt-pa-fv-heat" role="img" aria-label="Engagement over the last 12 weeks">
          {E.heat.map((col, w) => (
            <div key={w}>
              {col.map((level, day) => (
                <i key={day} data-l={level} />
              ))}
            </div>
          ))}
        </div>
        <div className="omt-pa-fv-heat-l">
          <span>12 weeks ago</span>
          <span className="omt-pa-fv-lg">
            Less
            {[0, 1, 2, 3, 4].map((level) => (
              <i key={level} data-l={level} />
            ))}
            More
          </span>
          <span>This week</span>
        </div>
        <div className="omt-pa-fv-mini">
          <div>
            <b>{E.touches}</b>
            <span>Touches</span>
          </div>
          <div>
            <b>{E.meets}</b>
            <span>Meetings</span>
          </div>
          <div>
            <b>{`${E.reply}%`}</b>
            <span>Reply rate</span>
          </div>
          <div>
            <b>{E.resp}</b>
            <span>Avg. reply</span>
          </div>
        </div>
      </Card>

      <Card title="Product usage" right={<Dim>{`Workspace · ${info.domain}`}</Dim>} className="omt-pa-fv-usage">
        <div className="omt-pa-fv-use-h">
          <b>{E.active}</b>
          <span>{`of ${info.seats} seats active`}</span>
          <em>{`${Math.round((E.active / info.seats) * 100)}%`}</em>
        </div>
        <div className="omt-pa-fv-meter">
          <i style={vars({ "--omt-pa-pct": pct(Number(((E.active / info.seats) * 100).toFixed(1))) })} />
        </div>
        <div className="omt-pa-fv-wau">
          <span>Weekly active users</span>
          <svg viewBox="0 0 100 28" preserveAspectRatio="none" aria-hidden="true">
            <path d={`M${wau}`} fill="none" strokeWidth="1.75" vectorEffect="non-scaling-stroke" strokeLinejoin="round" />
          </svg>
        </div>
        <div className="omt-pa-fv-feats">
          {E.feats.map(([name, value]) => (
            <div key={name}>
              <span>{name}</span>
              <i>
                <b style={vars({ "--omt-pa-pct": pct(value) })} />
              </i>
              <em>{`${value}%`}</em>
            </div>
          ))}
        </div>
      </Card>

      <Card title="Stakeholders" right={<Dim>{`${E.people.length} people`}</Dim>} span>
        <div className="omt-pa-fv-stk">
          {E.people.map((person, k) => {
            const [label, kind] = roleOf(person.role)
            return (
              <div key={person.name} className="omt-pa-fv-stk-r">
                <PersonAvatar name={person.name} tone={index + k} />
                <div className="omt-pa-fv-nm">
                  <b>{person.name}</b>
                  <span>{person.role.replace(/ · Champion/i, "")}</span>
                </div>
                <span className="omt-pa-fv-role" data-role={kind}>
                  {label}
                </span>
                <Strength value={E.strength[k]} />
                <span className="omt-pa-fv-lc">{E.lastContact[Math.min(k, 3)]}</span>
              </div>
            )
          })}
        </div>
      </Card>

      <Card
        title="Tasks & meetings"
        right={
          <button type="button" className="omt-pa-fv-add" aria-label="Add task">
            <AddIcon className="omt-icon" aria-hidden="true" />
          </button>
        }
      >
        <ul className="omt-pa-fv-tasks">
          {E.tasks.map((task, k) => (
            <li key={task.text}>
              <button
                type="button"
                className="omt-pa-fv-chk"
                role="checkbox"
                aria-checked={done[k]}
                aria-label={task.text}
                onClick={() => setDone((list) => list.map((value, j) => (j === k ? !value : value)))}
              >
                <CheckIcon className="omt-icon omt-icon--sm" aria-hidden="true" />
              </button>
              <span className="omt-pa-fv-tx">{task.text}</span>
              <span className="omt-pa-fv-due" data-today={task.due === "Today" ? "" : undefined}>
                {task.due}
              </span>
              <OwnerAvatar account={account} />
            </li>
          ))}
        </ul>
        <div className="omt-pa-fv-meets">
          {E.meetings.map((meeting) => (
            <div key={meeting.title} className="omt-pa-fv-meet">
              <span className="omt-pa-tl-icon">
                <VideocamIcon className="omt-icon" aria-hidden="true" />
              </span>
              <div>
                <b>{meeting.title}</b>
                <span>
                  {`${meeting.when} · ${meeting.attendees} attendees`}
                </span>
              </div>
              <Btn>Join</Btn>
            </div>
          ))}
        </div>
      </Card>

      <Card title="Opportunities" right={<Dim>{`${E.deals.length} total`}</Dim>}>
        <div className="omt-pa-fv-deals">
          {E.deals.map((deal) => (
            <div key={deal.name} className="omt-pa-fv-deal">
              <div>
                <b>{deal.name}</b>
                <span>
                  <i className="omt-pa-dot" data-stage={stageTone[deal.stage]} />
                  {`${deal.stage} · ${deal.close}`}
                </span>
              </div>
              <div className="omt-pa-fv-am">
                <b>{deal.amount}</b>
                <span>{`${deal.prob}%`}</span>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  )
}

/* ---------- Deal score tab ---------- */

const criterionIcon: Icon[] = [TrackChangesIcon, TrendingUpIcon, EcgIcon, AttachMoneyIcon]

function DealScore({ account, index, E, onAskCopilot, onOpenAccount }: {
  account: Account
  index: number
  E: FullData
  onAskCopilot: () => void
  onOpenAccount: (slug: string) => void
}) {
  const ds = React.useMemo(() => dealScore(index, E), [index, E])
  const [open, setOpen] = React.useState(true)
  const ring = 2 * Math.PI * 48
  const s = account.score
  const panelId = React.useId()
  return (
    <>
      <Card title="Deal score" right={<Dim>Last 30 days · updated 4 min ago</Dim>} flush>
        <div className="omt-pa-ds-hero">
          <div className="omt-pa-ds-ring" data-tone={ds.tier.tone} role="img" aria-label={`Deal score ${s} of 100, ${ds.tier.label}`}>
            <svg viewBox="0 0 120 120" aria-hidden="true">
              <circle className="omt-pa-ds-tr" cx="60" cy="60" r="48" fill="none" strokeWidth="10" />
              <circle
                className="omt-pa-ds-arc"
                cx="60"
                cy="60"
                r="48"
                fill="none"
                strokeWidth="10"
                strokeLinecap="round"
                strokeDasharray={`${((s / 100) * ring).toFixed(1)} ${ring.toFixed(1)}`}
                transform="rotate(-90 60 60)"
              />
            </svg>
            <b>{s}</b>
          </div>
          <div className="omt-pa-ds-txt">
            <div className="omt-pa-ds-tier">
              <h3>{ds.tier.label}</h3>
              <span className="omt-pa-ds-delta" data-down={ds.delta < 0 ? "" : undefined}>
                {ds.delta < 0 ? (
                  <ArrowDownwardIcon className="omt-icon" aria-hidden="true" />
                ) : (
                  <ArrowUpwardIcon className="omt-icon" aria-hidden="true" />
                )}
                {`${Math.abs(ds.delta)} pts in 30 days`}
              </span>
            </div>
            <p>
              {ds.desc.map((run, k) => (run.b ? <b key={k}>{run.t}</b> : <React.Fragment key={k}>{run.t}</React.Fragment>))}
            </p>
            <div className="omt-pa-ds-acts">
              <button type="button" className="omt-pa-primary" onClick={onAskCopilot}>
                <BoltIcon className="omt-icon" aria-hidden="true" />
                {ds.tier.tone === "g" ? "Keep it high" : "Improve score"}
              </button>
              <Btn icon={ChatBubbleIcon} onClick={onAskCopilot}>
                Ask Copilot
              </Btn>
            </div>
          </div>
        </div>

        <div className="omt-pa-ds-cmp">
          <div className="omt-pa-ds-ch">
            <b>Compared to similar deals</b>
            <span>
              {`${ds.summary} · median ${ds.median}`}
            </span>
          </div>
          <div className="omt-pa-ds-plot">
            <div className="omt-pa-ds-mk" style={vars({ "--omt-pa-lanes": ds.top })}>
              {ds.markers.map((marker, k) => {
                const other = accounts[marker.index]
                const style = vars({ "--omt-pa-x": pct(Number(marker.x.toFixed(1))), "--omt-pa-lane": marker.lane, "--omt-pa-k": k })
                return marker.me ? (
                  <span
                    key={other.slug}
                    className="omt-pa-ds-m"
                    data-me=""
                    data-tone={ds.tier.tone}
                    style={style}
                    role="img"
                    aria-label={`This deal: ${other.name}, ${other.score}`}
                  >
                    <Logo account={other} size="lg" />
                    <i />
                  </span>
                ) : (
                  <button
                    key={other.slug}
                    type="button"
                    className="omt-pa-ds-m"
                    style={style}
                    aria-label={`Open ${other.name}, score ${other.score}, ${other.stage}`}
                    onClick={() => onOpenAccount(other.slug)}
                  >
                    <span className="omt-pa-ds-tip">
                      {other.name}
                      <em>
                        {`${other.score} · ${other.stage}`}
                      </em>
                    </span>
                    <Logo account={other} size="lg" />
                    <i />
                  </button>
                )
              })}
            </div>
            <div className="omt-pa-ds-bar" role="img" aria-label={`Score scale from 30 to 100. ${account.name} is in ${ds.tier.label}.`}>
              {ds.segments.map((seg) => (
                <span
                  key={seg.tier.label}
                  data-tone={seg.tier.tone}
                  data-on={seg.tier === ds.tier ? "" : undefined}
                  style={vars({ "--omt-pa-w": seg.width })}
                />
              ))}
              <i
                className="omt-pa-ds-med"
                style={vars({ "--omt-pa-x": pct(Number(((Math.max(1, Math.min(99, ((ds.median - 30) / 70) * 100)))).toFixed(1))) })}
                title={`Median ${ds.median}`}
              />
            </div>
            <div className="omt-pa-ds-lb" aria-hidden="true">
              {ds.segments.map((seg) => (
                <span key={seg.tier.label} data-on={seg.tier === ds.tier ? "" : undefined} style={vars({ "--omt-pa-w": seg.width })}>
                  {seg.tier.label}
                </span>
              ))}
            </div>
          </div>
          <div className="omt-pa-ds-leg">
            <span>
              <i />
              Median of all deals
            </span>
            <span>Hover a logo to compare, click to open it</span>
          </div>
        </div>
      </Card>

      <section className="omt-pa-fv-card omt-pa-ds-crit">
        <div className="omt-pa-fv-ch">
          <button
            type="button"
            className="omt-pa-ds-disc"
            aria-expanded={open}
            aria-controls={panelId}
            onClick={() => setOpen((value) => !value)}
          >
            How the score is calculated
            <KeyboardArrowDownIcon className="omt-icon omt-icon--sm" aria-hidden="true" />
          </button>
          <Dim>4 criteria · equal weight</Dim>
        </div>
        <div className="omt-pa-ds-cw" id={panelId} data-shut={open ? undefined : ""}>
          <div>
            <div className="omt-pa-fv-in" data-flush="">
              <div className="omt-pa-ds-tr" data-th="">
                <span>Criteria</span>
                <span>Score</span>
                <span>What we see</span>
                <span />
              </div>
              {ds.rows.map((row, k) => {
                const Glyph = criterionIcon[k]
                return (
                  <div key={row.name} className="omt-pa-ds-tr" data-low={row.lowest && !row.strong ? "" : undefined}>
                    <span className="omt-pa-ds-nm">
                      <Glyph className="omt-icon" aria-hidden="true" />
                      {row.name}
                      <em>25%</em>
                    </span>
                    <span className="omt-pa-ds-sc">
                      <Ticks score={row.value} />
                      {row.value}
                    </span>
                    <span className="omt-pa-ds-why">{row.why}</span>
                    <span className="omt-pa-ds-imp">
                      {row.strong ? (
                        <span className="omt-pa-ds-pill" data-tone="g">
                          <CheckIcon className="omt-icon" aria-hidden="true" />
                          Strong
                        </span>
                      ) : row.lowest ? (
                        <span className="omt-pa-ds-pill" data-tone="a">
                          <BoltIcon className="omt-icon" aria-hidden="true" />
                          {`Biggest lift · +${row.lift}`}
                        </span>
                      ) : (
                        <span className="omt-pa-ds-pill">{`+${row.lift} pts possible`}</span>
                      )}
                    </span>
                  </div>
                )
              })}
              <div className="omt-pa-ds-ft">
                Deal score is the average of the four criteria. It updates daily from emails, calls, meetings and product usage.
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

/* ---------- Other tabs ---------- */

type Item = { kind: ActivityItem["kind"]; text: string; when: string; by: string; snippet?: string }
const FILTERS: [ActivityItem["kind"] | "all", string][] = [
  ["all", "All"],
  ["email", "Emails"],
  ["call", "Calls"],
  ["meeting", "Meetings"],
  ["signal", "Signals"],
]

function activityItems(account: Account, activity: ActivityItem[], E: FullData): Item[] {
  const first = owners[account.owner].first
  return [
    ...activity.map((a) => ({ kind: a.kind, text: a.text, when: a.when, by: a.kind === "signal" ? "Fieldnote" : first })),
    ...E.threads.slice(0, 3).map((t) => ({ kind: "email" as const, text: t.subject, when: t.when, by: t.from, snippet: t.snippet })),
    ...E.meetings.map((m) => ({
      kind: "meeting" as const,
      text: `${m.title} scheduled`,
      when: m.when,
      by: first,
      snippet: `${m.attendees} attendees · Google Meet`,
    })),
  ]
}

function ActivityTab({ items }: { items: Item[] }) {
  const [filter, setFilter] = React.useState<(typeof FILTERS)[number][0]>("all")
  return (
    <Card title="Activity" count={items.length}>
      <div className="omt-pa-fv-filt" role="group" aria-label="Filter activity">
        {FILTERS.map(([kind, label]) => (
          <button key={kind} type="button" aria-pressed={filter === kind} onClick={() => setFilter(kind)}>
            {label}
            <span>{kind === "all" ? items.length : items.filter((item) => item.kind === kind).length}</span>
          </button>
        ))}
      </div>
      <div className="omt-pa-fv-tl2">
        {items.map((item, k) => {
          const Glyph = activityIcon[item.kind] ?? BoltIcon
          return (
            <div key={`${item.text}-${k}`} className="omt-pa-tl" hidden={filter !== "all" && item.kind !== filter}>
              <span className="omt-pa-tl-icon">
                <Glyph className="omt-icon" aria-hidden="true" />
              </span>
              <div className="omt-pa-fv-tlb">
                <div className="omt-pa-fv-tlt">
                  <b>{item.text}</b>
                  <span>{item.when}</span>
                </div>
                <div className="omt-pa-fv-by">{item.by}</div>
                {item.snippet ? <div className="omt-pa-fv-sn">{item.snippet}</div> : null}
              </div>
            </div>
          )
        })}
      </div>
    </Card>
  )
}

function PeopleTab({ info, index, E }: { info: AccountDetails; index: number; E: FullData }) {
  return (
    <Card title="People" count={E.people.length} right={<Btn icon={AddIcon}>Add person</Btn>} flush className="omt-pa-fv-tw">
      <div className="omt-pa-fv-tbl">
        <div className="omt-pa-fv-tr" data-th="">
          <span>Name</span>
          <span>Role</span>
          <span>Influence</span>
          <span>Relationship</span>
          <span>Last contacted</span>
          <span />
        </div>
        {E.people.map((person, k) => {
          const [label, kind] = roleOf(person.role)
          const mail = `${person.name.toLowerCase().split(" ")[0]}@${info.domain}`
          return (
            <div key={person.name} className="omt-pa-fv-tr">
              <span className="omt-pa-fv-nm2">
                <PersonAvatar name={person.name} tone={index + k} />
                <span className="omt-pa-fv-nm2-t">
                  <b>{person.name}</b>
                  <em>{mail}</em>
                </span>
              </span>
              <span>{person.role.replace(/ · Champion/i, "")}</span>
              <span>
                <span className="omt-pa-fv-role" data-role={kind}>
                  {label}
                </span>
              </span>
              <span>
                <Strength value={E.strength[k]} />
              </span>
              <span>{E.lastContact[Math.min(k, 3)]}</span>
              <span className="omt-pa-fv-acts">
                <button type="button" className="omt-pa-ibtn" aria-label={`Email ${person.name}`}>
                  <MailIcon className="omt-icon" aria-hidden="true" />
                </button>
                <button type="button" className="omt-pa-ibtn" aria-label={`Call ${person.name}`}>
                  <CallIcon className="omt-icon" aria-hidden="true" />
                </button>
              </span>
            </div>
          )
        })}
      </div>
    </Card>
  )
}

function DealsTab({ E }: { E: FullData }) {
  let total = 0
  let weighted = 0
  for (const deal of E.deals) {
    const v = parseFloat(deal.amount.replace(/[^\d.]/g, "")) || 0
    if (deal.stage !== "Closed won") {
      total += v
      weighted += (v * deal.prob) / 100
    }
  }
  return (
    <Card title="Opportunities" count={E.deals.length} right={<Btn icon={AddIcon}>New opportunity</Btn>} flush className="omt-pa-fv-tw">
      <div className="omt-pa-fv-tbl" data-deals="">
        <div className="omt-pa-fv-tr" data-th="">
          <span>Opportunity</span>
          <span>Stage</span>
          <span>Amount</span>
          <span>Close</span>
          <span>Probability</span>
        </div>
        {E.deals.map((deal) => (
          <div key={deal.name} className="omt-pa-fv-tr">
            <span className="omt-pa-fv-nm2">
              <b>{deal.name}</b>
              {deal.primary ? (
                <span className="omt-pa-fv-role" data-role="ch">
                  Primary
                </span>
              ) : null}
            </span>
            <span>
              <StageChip stage={deal.stage} />
            </span>
            <span className="omt-pa-fv-num">{deal.amount}</span>
            <span>{deal.close}</span>
            <span className="omt-pa-fv-pr" data-stage={stageTone[deal.stage]}>
              <i>
                <b style={vars({ "--omt-pa-pct": pct(deal.prob) })} />
              </i>
              {`${deal.prob}%`}
            </span>
          </div>
        ))}
        <div className="omt-pa-fv-tr" data-ft="">
          <span>Open pipeline</span>
          <span />
          <span className="omt-pa-fv-num">{`$${Math.round(total)}k`}</span>
          <span />
          <span>{`$${Math.round(weighted)}k weighted`}</span>
        </div>
      </div>
    </Card>
  )
}

function EmailsTab({ index, E }: { index: number; E: FullData }) {
  return (
    <Card
      title="Emails"
      count={E.threads.length}
      right={
        <span className="omt-pa-fv-rt">
          <Dim>{`${E.threads.filter((t) => t.unread).length} unread`}</Dim>
          <Btn icon={SendIcon}>Compose</Btn>
        </span>
      }
      flush
      className="omt-pa-fv-tw"
    >
      <div className="omt-pa-fv-mail">
        {E.threads.map((thread, k) => (
          <div key={thread.subject} className="omt-pa-fv-th" data-unread={thread.unread ? "" : undefined}>
            <PersonAvatar name={thread.from} tone={index + k} size="thread" />
            <div className="omt-pa-fv-thb">
              <div className="omt-pa-fv-tht">
                <b>{thread.from}</b>
                <span>{thread.when}</span>
              </div>
              <div className="omt-pa-fv-ths">{thread.subject}</div>
              <div className="omt-pa-fv-thn">{thread.snippet}</div>
            </div>
            <span className="omt-pa-fv-op">
              <CheckIcon className="omt-icon" aria-hidden="true" />
              {`Opened ${thread.opens}×`}
            </span>
          </div>
        ))}
      </div>
    </Card>
  )
}

const FILE_META: Record<string, [string, string]> = { pdf: ["PDF", "pages"], xlsx: ["XLSX", "sheets"], md: ["MD", "min read"] }

function Sheet({ ext }: { ext: string }) {
  return (
    <span className="omt-pa-fv-sheet" data-ext={ext}>
      {ext === "xlsx" ? (
        <span className="omt-pa-fv-xg">
          {Array.from({ length: 15 }, (_, k) => (
            <i key={k} />
          ))}
        </span>
      ) : ext === "md" ? (
        <>
          <span className="omt-pa-fv-ln" data-k="h" />
          <span className="omt-pa-fv-ln" />
          <span className="omt-pa-fv-ln" data-k="s" />
          <span className="omt-pa-fv-ln" />
          <span className="omt-pa-fv-ln" data-k="m" />
        </>
      ) : (
        <>
          <span className="omt-pa-fv-ln" data-k="h" />
          <span className="omt-pa-fv-ln" data-k="s" />
          <span className="omt-pa-fv-blk" />
          <span className="omt-pa-fv-ln" />
          <span className="omt-pa-fv-ln" data-k="m" />
        </>
      )}
      <b>{(FILE_META[ext] ?? [ext.toUpperCase()])[0]}</b>
    </span>
  )
}

function FilesTab({ index, E }: { index: number; E: FullData }) {
  return (
    <Card title="Files" count={E.files.length} right={<Btn icon={AttachFileIcon}>Upload</Btn>} className="omt-pa-fv-tw">
      <div className="omt-pa-fv-files">
        {E.files.map((file, k) => {
          const ext = file.name.split(".").pop() ?? ""
          const meta = FILE_META[ext] ?? ["", ""]
          const count = ext === "pdf" ? 3 + k * 2 : ext === "xlsx" ? 3 : 2
          return (
            <div key={file.name} className="omt-pa-fv-file">
              <div className="omt-pa-fv-pv">
                <Sheet ext={ext} />
                <span className="omt-pa-fv-pv-acts">
                  <button type="button" className="omt-pa-fv-pvb" aria-label={`Preview ${file.name}`}>
                    <OpenInNewIcon className="omt-icon omt-icon--sm" aria-hidden="true" />
                    Preview
                  </button>
                </span>
              </div>
              <div className="omt-pa-fv-fb">
                <div className="omt-pa-fv-fnm">
                  <b title={file.name}>{file.name}</b>
                  <button type="button" className="omt-pa-ibtn" aria-label={`Download ${file.name}`}>
                    <DownloadIcon className="omt-icon omt-icon--sm" aria-hidden="true" />
                  </button>
                </div>
                <div className="omt-pa-fv-mt">
                  <PersonAvatar name={file.by} tone={index + k} size="file" />
                  {file.by}
                  <span className="omt-pa-fv-dot2" />
                  {file.size}
                  <span className="omt-pa-fv-dot2" />
                  {`${count} ${meta[1]}`}
                </div>
                <div className="omt-pa-fv-up">{`Uploaded ${file.when.toLowerCase()}`}</div>
              </div>
            </div>
          )
        })}
        <div className="omt-pa-fv-drop">
          <AttachFileIcon className="omt-icon" aria-hidden="true" />
          <b>Drop files here</b>
          <span>or browse · PDF, XLSX, DOCX up to 25 MB</span>
        </div>
      </div>
    </Card>
  )
}

function NotesTab({ account, info, E }: { account: Account; info: AccountDetails; E: FullData }) {
  const owner = owners[account.owner]
  return (
    <Card title="Notes" count={2} className="omt-pa-fv-tw">
      <div className="omt-pa-fv-compose">
        <EditIcon className="omt-icon" aria-hidden="true" />
        {`Write a note about ${account.name}…`}
      </div>
      <div className="omt-pa-fv-note">
        <div className="omt-pa-fv-note-hd">
          <OwnerAvatar account={account} size="sm" />
          {`${owner.name} · ${account.touched}`}
        </div>
        <p>
          {`Next: ${info.next}. ${E.people[0].name} is driving this internally; keep them updated after each step.`}
        </p>
      </div>
      <div className="omt-pa-fv-note">
        <div className="omt-pa-fv-note-hd">
          <span className="omt-pa-fv-ai">AI</span>
          Copilot summary · today
        </div>
        <p>{info.signals.map((signal) => signal.text).join(". ")}.</p>
      </div>
    </Card>
  )
}

/* ---------- The view ---------- */

const TABS: { id: TabId; label: string; icon: Icon }[] = [
  { id: "o", label: "Overview", icon: GridViewIcon },
  { id: "s", label: "Deal score", icon: WorkspacePremiumIcon },
  { id: "a", label: "Activity", icon: RepeatIcon },
  { id: "p", label: "People", icon: GroupIcon },
  { id: "d", label: "Opportunities", icon: TrackChangesIcon },
  { id: "e", label: "Emails", icon: MailIcon },
  { id: "f", label: "Files", icon: AttachFileIcon },
  { id: "n", label: "Notes", icon: DescriptionIcon },
]

function DlRow({ icon: Glyph, label, children }: { icon: Icon; label: string; children: React.ReactNode }) {
  return (
    <>
      <Glyph className="omt-icon" aria-hidden="true" />
      <dt>{label}</dt>
      <dd>{children}</dd>
    </>
  )
}

export function FullView({ account, info, index, activity, onAskCopilot, onOpenAccount }: Props) {
  const E = React.useMemo(() => fullData(index), [index])
  const [tab, setTab] = React.useState<TabId>("o")
  const tabsRef = React.useRef<HTMLDivElement>(null)
  const [bar, setBar] = React.useState({ x: 0, w: 0 })
  const baseId = React.useId()

  const owner = owners[account.owner]
  const prob = stageWeight[account.stage]
  const delta = Math.round(((E.arr[11] - E.arr[8]) / E.arr[8]) * 100)
  const health = E.health >= 75 ? (["Healthy", "g"] as const) : E.health >= 55 ? (["Needs attention", "a"] as const) : (["At risk", "r"] as const)
  const okSignal = info.signals.find((s) => s.tone === "ok")
  const warnSignal = info.signals.find((s) => s.tone !== "ok")
  const brief =
    (okSignal ? `${okSignal.text}. ` : "") +
    (warnSignal ? `Watch: ${warnSignal.text.charAt(0).toLowerCase()}${warnSignal.text.slice(1)}.` : "No open risks.")
  const items = activityItems(account, activity, E)
  const counts: Partial<Record<TabId, number>> = {
    a: items.length,
    p: E.people.length,
    d: E.deals.length,
    e: E.threads.length,
    f: E.files.length,
    n: 2,
  }

  // The underline slides to the selected tab.
  React.useLayoutEffect(() => {
    const list = tabsRef.current
    const selected = list?.querySelector<HTMLElement>("[aria-selected='true']")
    if (list && selected) setBar({ x: selected.offsetLeft, w: selected.offsetWidth })
  }, [tab])

  const select = (id: TabId, focus = false) => {
    setTab(id)
    if (focus) tabsRef.current?.querySelector<HTMLElement>(`[data-tab='${id}']`)?.focus()
  }
  const onTabKey = (event: React.KeyboardEvent) => {
    const at = TABS.findIndex((t) => t.id === tab)
    const to =
      event.key === "ArrowRight" ? (at + 1) % TABS.length
      : event.key === "ArrowLeft" ? (at - 1 + TABS.length) % TABS.length
      : event.key === "Home" ? 0
      : event.key === "End" ? TABS.length - 1
      : -1
    if (to < 0) return
    event.preventDefault()
    select(TABS[to].id, true)
  }

  const closeLabel = E.si === 4 ? "Closed" : "Close date"
  const closeSub = E.si === 4 ? `Renews ${E.renew}` : `${E.hist[E.hist.length - 1].days} days in ${account.stage}`

  return (
    <div className="omt-pa-fv">
      <div className="omt-pa-fv-main">
        <div className="omt-pa-fv-hero">
          <Logo account={account} size="xl" />
          <div className="omt-pa-fv-hero-t">
            <h2 id="omt-pa-name">{account.name}</h2>
            <div className="omt-pa-sub">
              {info.domain}
              <span className="omt-pa-faint">·</span>
              {info.industry}
            </div>
          </div>
          <div className="omt-pa-fv-hero-r">
            <StageChip stage={account.stage} />
            <Chip>
              <OwnerAvatar account={account} />
              {owner.first}
            </Chip>
          </div>
        </div>

        <Card title="At a glance" right={<Dim>Updated 4 min ago</Dim>} flush className="omt-pa-fv-gl">
          <div className="omt-pa-gl-grid">
            <div>
              <div className="omt-pa-gl-l">ARR</div>
              <div className="omt-pa-gl-v">{formatArr(account.arr)}</div>
              <div className="omt-pa-gl-s">
                <span className="omt-pa-gl-p" data-tone={delta >= 0 ? "g" : "r"}>
                  {delta >= 0 ? (
                    <ArrowUpwardIcon className="omt-icon" aria-hidden="true" />
                  ) : (
                    <ArrowDownwardIcon className="omt-icon" aria-hidden="true" />
                  )}
                </span>
                {`${delta >= 0 ? "+" : ""}${delta}% vs last qtr`}
              </div>
            </div>
            <div>
              <div className="omt-pa-gl-l">Weighted</div>
              <div className="omt-pa-gl-v">{`$${Math.round((E.arrK * prob) / 100)}k`}</div>
              <div className="omt-pa-gl-s">{`${prob}% win probability`}</div>
            </div>
            <div>
              <div className="omt-pa-gl-l">Health</div>
              <div className="omt-pa-gl-v">
                {E.health}
                <small>/100</small>
              </div>
              <div className="omt-pa-gl-s">
                <i className="omt-pa-gl-d" data-tone={health[1]} />
                {health[0]}
              </div>
            </div>
            <div>
              <div className="omt-pa-gl-l">{closeLabel}</div>
              <div className="omt-pa-gl-v">{info.close.replace("Closed ", "")}</div>
              <div className="omt-pa-gl-s">{closeSub}</div>
            </div>
          </div>
          <div className="omt-pa-gl-ai">
            <BoltIcon className="omt-icon" aria-hidden="true" />
            <p>{brief}</p>
            <Btn onClick={onAskCopilot}>Ask Copilot</Btn>
          </div>
        </Card>

        <div ref={tabsRef} className="omt-pa-fv-tabs" role="tablist" aria-label="Account sections" onKeyDown={onTabKey}>
          {TABS.map((t) => {
            const Glyph = t.icon
            return (
              <button
                key={t.id}
                type="button"
                className="omt-pa-fv-tab"
                role="tab"
                id={`${baseId}-t${t.id}`}
                data-tab={t.id}
                aria-controls={`${baseId}-p${t.id}`}
                aria-selected={tab === t.id}
                tabIndex={tab === t.id ? 0 : -1}
                onClick={() => select(t.id)}
              >
                <Glyph className="omt-icon" aria-hidden="true" />
                {t.label}
                {counts[t.id] !== undefined ? <span className="omt-pa-fv-n">{counts[t.id]}</span> : null}
              </button>
            )
          })}
          <i className="omt-pa-fv-bar" aria-hidden="true" style={vars({ "--omt-pa-bar-x": bar.x, "--omt-pa-bar-w": bar.w })} />
        </div>

        <div
          key={tab}
          className="omt-pa-fv-panel"
          role="tabpanel"
          id={`${baseId}-p${tab}`}
          aria-labelledby={`${baseId}-t${tab}`}
          data-tab={tab}
        >
          {tab === "o" ? <Overview account={account} info={info} index={index} E={E} /> : null}
          {tab === "s" ? (
            <DealScore account={account} index={index} E={E} onAskCopilot={onAskCopilot} onOpenAccount={onOpenAccount} />
          ) : null}
          {tab === "a" ? <ActivityTab items={items} /> : null}
          {tab === "p" ? <PeopleTab info={info} index={index} E={E} /> : null}
          {tab === "d" ? <DealsTab E={E} /> : null}
          {tab === "e" ? <EmailsTab index={index} E={E} /> : null}
          {tab === "f" ? <FilesTab index={index} E={E} /> : null}
          {tab === "n" ? <NotesTab account={account} info={info} E={E} /> : null}
        </div>
      </div>

      <aside className="omt-pa-fv-side" aria-label="Details">
        <div className="omt-pa-fv-sec">
          <div className="omt-pa-h"><span>Company</span></div>
          <dl className="omt-pa-fv-dl">
            <DlRow icon={LanguageIcon} label="Domain">
              <a href={`https://${info.domain}`} onClick={(event) => event.preventDefault()}>
                {info.domain}
                <OpenInNewIcon className="omt-icon omt-icon--sm" aria-hidden="true" />
              </a>
            </DlRow>
            <DlRow icon={BusinessCenterIcon} label="Industry">{info.industry}</DlRow>
            <DlRow icon={LocationOnIcon} label="HQ">{info.hq}</DlRow>
            <DlRow icon={GroupIcon} label="Employees">{info.size}</DlRow>
            <DlRow icon={WorkspacePremiumIcon} label="Founded">{E.founded}</DlRow>
            <DlRow icon={TrendingUpIcon} label="Funding">
              {`${E.funding} · ${E.raised}`}
            </DlRow>
          </dl>
        </div>
        <div className="omt-pa-fv-sec">
          <div className="omt-pa-h"><span>Account</span></div>
          <dl className="omt-pa-fv-dl">
            <DlRow icon={PersonIcon} label="Owner">
              <OwnerAvatar account={account} />
              {owner.name}
            </DlRow>
            <DlRow icon={FlagIcon} label="Stage">
              <span className="omt-pa-dot" data-stage={stageTone[account.stage]} />
              {account.stage}
            </DlRow>
            <DlRow icon={CreditCardIcon} label="Plan">{E.si === 4 ? "Business · annual" : "Trial → Business"}</DlRow>
            <DlRow icon={AutorenewIcon} label="Renewal">{E.renew}</DlRow>
            <DlRow icon={InboxIcon} label="Billing">Invoice · net 30</DlRow>
            <DlRow icon={ScheduleIcon} label="Last touch">{account.touched}</DlRow>
          </dl>
        </div>
        <div className="omt-pa-fv-sec">
          <div className="omt-pa-h">
            <span>Tech stack</span>
            <span className="omt-pa-muted">{E.techs.length}</span>
          </div>
          <div className="omt-pa-fv-tags">
            {E.techs.map((tech) => (
              <Chip key={tech}>{tech}</Chip>
            ))}
          </div>
          <div className="omt-pa-h omt-pa-fv-h2"><span>Also evaluating</span></div>
          <div className="omt-pa-fv-tags">
            {E.comp.map((name) => (
              <Chip key={name} tone="warn">
                {name}
              </Chip>
            ))}
          </div>
        </div>
        <div className="omt-pa-fv-sec">
          <div className="omt-pa-h">
            <span>Fit breakdown</span>
            <button type="button" className="omt-pa-fv-go" onClick={() => select("s")}>
              Details
            </button>
          </div>
          {info.fit.map((value, row) => (
            <div key={fitLabels[row]} className="omt-pa-fitrow">
              <span>{fitLabels[row]}</span>
              <Ticks score={value} />
              <b>{value}</b>
            </div>
          ))}
        </div>
        <div className="omt-pa-fv-sec">
          <div className="omt-pa-h"><span>Signals</span></div>
          <ul className="omt-pa-signals">
            {info.signals.map((signal) => (
              <li key={signal.text} className="omt-pa-signal" data-tone={signal.tone}>
                {signal.tone === "ok" ? (
                  <CheckCircleIcon className="omt-icon" aria-label="Positive" />
                ) : (
                  <ErrorIcon className="omt-icon" aria-label="Risk" />
                )}
                <span>{signal.text}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="omt-pa-fv-sec">
          <div className="omt-pa-h"><span>Similar accounts</span></div>
          {E.look.map((j) => {
            const other = accounts[j]
            return (
              <button key={other.slug} type="button" className="omt-pa-fv-look" onClick={() => onOpenAccount(other.slug)}>
                <Logo account={other} size="md" />
                <span className="omt-pa-fv-look-nm">
                  {other.name}
                  <em>
                    {`${other.stage} · ${formatArr(other.arr)}`}
                  </em>
                </span>
                <span className="omt-pa-fv-look-sc">{other.score}</span>
              </button>
            )
          })}
        </div>
      </aside>
    </div>
  )
}
