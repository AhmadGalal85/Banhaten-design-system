import * as React from "react"
import {
  BusinessCenter as BusinessCenterIcon,
  CalendarToday as CalendarIcon,
  ChatBubble as ChatBubbleIcon,
  CheckCircle as CheckCircleIcon,
  Close as CloseIcon,
  CloseFullscreen as CloseFullscreenIcon,
  Edit as EditIcon,
  Error as ErrorIcon,
  Group as GroupIcon,
  KeyboardArrowDown as KeyboardArrowDownIcon,
  KeyboardArrowUp as KeyboardArrowUpIcon,
  LocationOn as LocationOnIcon,
  Mail as MailIcon,
  OpenInFull as OpenInFullIcon,
  Send as SendIcon,
} from "@nine-thirty-five/material-symbols-react/rounded/500"

import { type Account, formatArr, owners, stages, stageTone } from "../data"
import { Logo } from "../parts"
import { useRoute } from "../route"
import "./account-panel.css"
import { activityIcon, Avatar, Chip, OwnerAvatar, StageChip, Ticks } from "./bits"
import { Composer, type SentEmail, Toast } from "./Composer"
import { type AccountDetails, type ActivityItem, details, fitLabels } from "./details"
import { FullView } from "./FullView"

/**
 * The Account panel: a 480-wide card that slides in over the right of the
 * screen when an account row is opened. Up/down step through the accounts,
 * the expand button grows it into the full company view, Draft email opens
 * Copilot's email composer, and Escape, the close button or a click on the
 * dim closes it. Rebuilt from the Fieldnote reference with tokens only.
 */

function SectionHead({ title, children }: { title: string; children?: React.ReactNode }) {
  return (
    <div className="omt-pa-h">
      <h3>{title}</h3>
      {children}
    </div>
  )
}

function DrawerBody({ account, info, index, activity }: {
  account: Account
  info: AccountDetails
  index: number
  activity: ActivityItem[]
}) {
  const stageIndex = stages.indexOf(account.stage)
  const owner = owners[account.owner]
  return (
    <>
      <div className="omt-pa-sec">
        <div className="omt-pa-company">
          <Logo account={account} size="xl" />
          <div className="omt-pa-company-text">
            <h2 id="omt-pa-name" className="omt-pa-name">{account.name}</h2>
            <div className="omt-pa-sub">
              {info.domain}
              <span className="omt-pa-faint">·</span>
              {info.industry}
            </div>
          </div>
        </div>
        <div className="omt-pa-chips">
          <StageChip stage={account.stage} />
          <Chip>
            <OwnerAvatar account={account} />
            {owner.name}
          </Chip>
          <Chip>
            <LocationOnIcon className="omt-icon" aria-hidden="true" />
            {info.hq}
          </Chip>
          <Chip>
            <GroupIcon className="omt-icon" aria-hidden="true" />
            {info.size}
          </Chip>
        </div>
      </div>

      <div className="omt-pa-sec">
        <dl className="omt-pa-stats">
          <div>
            <dt>ARR</dt>
            <dd>{formatArr(account.arr)}</dd>
          </div>
          <div>
            <dt>Fit score</dt>
            <dd>{account.score}</dd>
          </div>
          <div>
            <dt>Seats</dt>
            <dd>{info.seats}</dd>
          </div>
          <div>
            <dt>{stageIndex === 4 ? "Closed" : "Close date"}</dt>
            <dd>{info.close.replace("Closed ", "")}</dd>
          </div>
        </dl>
      </div>

      <div className="omt-pa-sec">
        <SectionHead title="Deal progress">
          <span className="omt-pa-muted">Last touch {account.touched}</span>
        </SectionHead>
        <div
          className="omt-pa-steps"
          data-stage={stageTone[account.stage]}
          role="img"
          aria-label={`Stage ${stageIndex + 1} of 5: ${account.stage}`}
        >
          {stages.map((stage, step) => (
            <span key={stage} data-on={step <= stageIndex ? "" : undefined} />
          ))}
        </div>
        <div className="omt-pa-step-labels" aria-hidden="true">
          {stages.map((stage, step) => (
            <span key={stage} data-on={step === stageIndex ? "" : undefined}>
              {stage === "Negotiation" ? "Negotiate" : stage}
            </span>
          ))}
        </div>
        <div className="omt-pa-next">
          <CalendarIcon className="omt-icon" aria-hidden="true" />
          <span>
            <span className="omt-pa-muted">Next step · </span>
            {info.next}
          </span>
        </div>
      </div>

      <div className="omt-pa-sec">
        <SectionHead title="Fit breakdown" />
        {info.fit.map((value, row) => (
          <div key={fitLabels[row]} className="omt-pa-fitrow">
            <span>{fitLabels[row]}</span>
            <Ticks score={value} />
            <b>{value}</b>
          </div>
        ))}
      </div>

      <div className="omt-pa-sec">
        <SectionHead title="Signals" />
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

      <div className="omt-pa-sec">
        <SectionHead title="People">
          <span className="omt-pa-muted">{info.people.length}</span>
        </SectionHead>
        <ul className="omt-pa-people">
          {info.people.map((person, k) => {
            const mail = `${person.name.toLowerCase().split(" ")[0]}@${info.domain}`
            return (
              <li key={person.name} className="omt-pa-person">
                <Avatar name={person.name} tone={index + k} />
                <div className="omt-pa-person-text">
                  <div className="omt-pa-person-name">{person.name}</div>
                  <div className="omt-pa-person-role">{person.role}</div>
                </div>
                <button type="button" className="omt-pa-ibtn" aria-label={`Email ${person.name} (${mail})`}>
                  <MailIcon className="omt-icon" aria-hidden="true" />
                </button>
              </li>
            )
          })}
        </ul>
      </div>

      <div className="omt-pa-sec">
        <SectionHead title="Activity" />
        <ol className="omt-pa-timeline">
          {activity.map((item, k) => {
            const Glyph = activityIcon[item.kind]
            return (
              <li key={`${item.text}-${k}`} className="omt-pa-tl">
                <span className="omt-pa-tl-icon">
                  <Glyph className="omt-icon" aria-hidden="true" />
                </span>
                <div className="omt-pa-tl-text">
                  <div className="omt-pa-tl-title">{item.text}</div>
                  <div className="omt-pa-tl-when">{item.when}</div>
                </div>
              </li>
            )
          })}
        </ol>
      </div>
    </>
  )
}

const reducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches

export function AccountPanel({ account, index, total, onClose, onStep, onAskCopilot }: {
  account: Account
  index: number
  total: number
  onClose: () => void
  onStep: (direction: -1 | 1) => void
  onAskCopilot: () => void
}) {
  const info = details[account.slug]
  const { navigate } = useRoute()
  const bodyRef = React.useRef<HTMLDivElement>(null)
  const panelRef = React.useRef<HTMLElement>(null)
  const closeRef = React.useRef<HTMLButtonElement>(null)
  const [full, setFull] = React.useState(false)
  /** "idle" | "fading" (body fades out) | "growing" (width animates). */
  const [phase, setPhase] = React.useState<"idle" | "fading" | "growing">("idle")
  /** Bumped to replay the staggered entrance (on open and after expanding). */
  const [entrance, setEntrance] = React.useState(1)
  const [composing, setComposing] = React.useState<null | { restore?: SentEmail }>(null)
  const [toast, setToast] = React.useState<SentEmail | null>(null)
  /** Emails sent from the composer, logged at the top of the account's activity. */
  const [sent, setSent] = React.useState<SentEmail[]>([])

  const activity = React.useMemo(() => {
    const own = sent
      .filter((email) => email.slug === account.slug)
      .map<ActivityItem>((email) => ({ kind: "email", text: `Sent “${email.subject}” to ${email.to}`, when: "Just now" }))
    return [...own, ...(info?.activity ?? [])]
  }, [sent, account.slug, info])

  // Focus the close button when the panel opens (the reference does the same).
  React.useEffect(() => {
    closeRef.current?.focus({ preventScroll: true })
  }, [])

  // Each account starts at the top.
  React.useEffect(() => {
    if (bodyRef.current) bodyRef.current.scrollTop = 0
  }, [account.slug])

  // Escape closes; Tab stays inside the dialog.
  React.useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.defaultPrevented) return
      if (event.key === "Escape") {
        event.preventDefault()
        onClose()
        return
      }
      if (event.key === "Tab" && panelRef.current) {
        const focusable = [
          ...panelRef.current.querySelectorAll<HTMLElement>("button:not(:disabled), [href], [tabindex]:not([tabindex='-1'])"),
        ].filter((element) => element.offsetParent !== null)
        if (!focusable.length) return
        const first = focusable[0]
        const last = focusable[focusable.length - 1]
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault()
          last.focus()
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault()
          first.focus()
        }
      }
    }
    document.addEventListener("keydown", onKey)
    return () => document.removeEventListener("keydown", onKey)
  }, [onClose])

  const toggleFull = () => {
    if (phase !== "idle") return
    if (reducedMotion()) {
      setFull((on) => !on)
      setEntrance((n) => n + 1)
      return
    }
    setPhase("fading")
    window.setTimeout(() => {
      setFull((on) => !on)
      setPhase("growing")
      window.setTimeout(() => {
        setPhase("idle")
        setEntrance((n) => n + 1)
        if (bodyRef.current) bodyRef.current.scrollTop = 0
      }, 420)
    }, 110)
  }

  // Disabled arrows should not strand focus.
  React.useEffect(() => {
    const active = document.activeElement as HTMLButtonElement | null
    if (active?.disabled) {
      panelRef.current?.querySelector<HTMLButtonElement>(index <= 0 ? "[data-step='1']" : "[data-step='-1']")?.focus()
    }
  }, [index])

  if (!info) return null

  const onSend = (email: SentEmail) => {
    setSent((list) => [email, ...list])
    setComposing(null)
    setToast(email)
  }
  const onUndo = (email: SentEmail) => {
    setToast(null)
    setSent((list) => list.filter((item) => item !== email))
    setComposing({ restore: email })
  }

  return (
    <>
      <div className="omt-pa-scrim" onClick={onClose} aria-hidden="true" />
      <section
        ref={panelRef}
        className="omt-pa"
        data-full={full ? "" : undefined}
        data-phase={phase}
        role="dialog"
        aria-modal="true"
        aria-labelledby="omt-pa-name"
      >
        <div className="omt-pa-head">
          <BusinessCenterIcon className="omt-icon" aria-hidden="true" />
          {full ? (
            <span className="omt-pa-crumb">
              Accounts <span className="omt-pa-faint">/</span> <b>{account.name}</b>
            </span>
          ) : (
            <span>Account</span>
          )}
          <span className="omt-pa-pos">
            {index + 1} / {total}
          </span>
          <span className="omt-pa-spacer" />
          <button
            type="button"
            className="omt-pa-ibtn"
            data-step="-1"
            aria-label="Previous account"
            disabled={index <= 0}
            onClick={() => onStep(-1)}
          >
            <KeyboardArrowUpIcon className="omt-icon" aria-hidden="true" />
          </button>
          <button
            type="button"
            className="omt-pa-ibtn"
            data-step="1"
            aria-label="Next account"
            disabled={index >= total - 1}
            onClick={() => onStep(1)}
          >
            <KeyboardArrowDownIcon className="omt-icon" aria-hidden="true" />
          </button>
          <span className="omt-pa-sep" aria-hidden="true" />
          <button
            type="button"
            className="omt-pa-ibtn"
            aria-label={full ? "Collapse to side panel" : "Expand to full view"}
            title={full ? "Collapse to side panel" : "Expand to full view"}
            aria-pressed={full}
            onClick={toggleFull}
          >
            {full ? (
              <CloseFullscreenIcon className="omt-icon" aria-hidden="true" />
            ) : (
              <OpenInFullIcon className="omt-icon" aria-hidden="true" />
            )}
          </button>
          <button ref={closeRef} type="button" className="omt-pa-ibtn" aria-label="Close" onClick={onClose}>
            <CloseIcon className="omt-icon" aria-hidden="true" />
          </button>
        </div>

        <div ref={bodyRef} className="omt-pa-body" key={entrance} data-enter="">
          {full ? (
            <FullView
              account={account}
              info={info}
              index={index}
              activity={activity}
              onAskCopilot={onAskCopilot}
              onOpenAccount={(slug) => navigate({ account: slug })}
            />
          ) : (
            <DrawerBody account={account} info={info} index={index} activity={activity} />
          )}
        </div>

        <div className="omt-pa-foot">
          <button type="button" className="omt-pa-nav" onClick={onAskCopilot}>
            <ChatBubbleIcon className="omt-icon" aria-hidden="true" />
            Ask Copilot
          </button>
          <span className="omt-pa-spacer" />
          <button type="button" className="omt-pa-btn">
            <EditIcon className="omt-icon" aria-hidden="true" />
            Log activity
          </button>
          <button type="button" className="omt-pa-primary" onClick={() => setComposing({})}>
            <SendIcon className="omt-icon" aria-hidden="true" />
            Draft email
          </button>
        </div>
      </section>

      {composing ? (
        <Composer
          key={composing.restore ? "restore" : account.slug}
          account={account}
          info={info}
          docked={!full}
          restore={composing.restore}
          onClose={() => setComposing(null)}
          onSend={onSend}
        />
      ) : null}
      {toast ? <Toast email={toast} onUndo={() => onUndo(toast)} onDone={() => setToast(null)} /> : null}
    </>
  )
}
