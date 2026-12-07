import * as React from "react"
import {
  Close as CloseIcon,
  Flag as FlagIcon,
  KeyboardArrowDown as KeyboardArrowDownIcon,
  Mail as MailIcon,
  Refresh as RefreshIcon,
  Videocam as VideocamIcon,
} from "@nine-thirty-five/material-symbols-react/rounded/500"

import { type Account, formatArr } from "../data"
import { Logo } from "../parts"
import { type AccountDetails, type Person, initialsOf } from "./details"

/**
 * Draft email: Copilot writes a first email from the account's own data
 * (stage, signals, next step) and streams it in word by word. Tone and
 * length rewrite it; Send logs it to the account and shows an Undo toast.
 */

export type SentEmail = { slug: string; to: string; toIndex: number; subject: string; text: string; tone: Tone }
type Tone = "friendly" | "direct" | "formal"
type Length = "short" | "normal" | "long"

const lc = (text: string) => text.charAt(0).toLowerCase() + text.slice(1)
const first = (name: string) => name.split(" ")[0]

export function emailOf(person: Person, domain: string) {
  return `${person.name.toLowerCase().replace(/[^a-z ]/g, "").replace(" ", ".")}@${domain}`
}

function subjectFor(account: Account) {
  return (
    {
      "Closed won": `Kickoff: next steps for ${account.name}`,
      Negotiation: "Re: pricing and next steps",
      Proposal: "Following up on the proposal",
      Discovery: "Great talking — a few next steps",
      Qualified: "Quick follow-up from Fieldnote",
    }[account.stage] ?? "Following up"
  )
}

const OPENERS: Record<Account["stage"], Record<Tone, string>> = {
  "Closed won": {
    friendly: "Thanks again for choosing us — the whole team is excited to get started.",
    direct: "Signed contract is in, thank you.",
    formal: "Thank you for your trust; we are delighted to begin working together.",
  },
  Negotiation: {
    friendly: "Thanks for the quick turnaround on the last round.",
    direct: "Picking up where we left off on pricing.",
    formal: "Thank you for your feedback on the commercial terms.",
  },
  Proposal: {
    friendly: "Hope the proposal landed well with the team.",
    direct: "Checking in on the proposal.",
    formal: "I wanted to follow up on the proposal we shared.",
  },
  Discovery: {
    friendly: "Really enjoyed our conversation — lots of good detail to work with.",
    direct: "Thanks for the call — here’s what I took away.",
    formal: "Thank you for taking the time to speak with us.",
  },
  Qualified: {
    friendly: "Hope your week is off to a good start.",
    direct: "Short note, as promised.",
    formal: "I hope this message finds you well.",
  },
}

/** Blockers worth answering in the email; internal risks stay internal. */
const RISK: Record<string, [string, string, string]> = {
  "Legal asked for a custom DPA": [
    "On the custom DPA your legal team asked for — no problem at all, I’ll send our template today.",
    "Custom DPA: no problem, sending our template today.",
    "Regarding the custom DPA requested by your legal team, we will share our template today.",
  ],
  "Long security review cycle": [
    "To keep the security review moving, I can send our SOC 2 report and questionnaire answers upfront.",
    "I’ll send the SOC 2 pack now to speed up security review.",
    "To support your security review, we can provide our SOC 2 report and completed questionnaire in advance.",
  ],
  "Procurement freeze until January": [
    "Totally understand the timing with procurement — happy to line things up now so you’re ready to go in January.",
    "Re procurement: let’s prep now so you can sign first thing in January.",
    "We understand the procurement timeline and are glad to prepare everything for January.",
  ],
  "Incumbent vendor contract until March": [
    "Since your current contract runs until March, we can plan the switch so there’s no overlap.",
    "We’ll time the switch to your March renewal — no overlap.",
    "Given your current agreement runs until March, we can plan the transition to avoid any overlap.",
  ],
  "Budget not confirmed": [
    "If it helps with budget, I can put together a short business case for your finance team.",
    "Want a one-page business case for finance?",
    "Should it be useful, we can prepare a brief business case for your finance team.",
  ],
  "Comparing against an in-house tool": [
    "If useful, I can share a quick comparison with building this in-house.",
    "Happy to send a build-vs-buy comparison.",
    "We would be glad to share a comparison with an in-house approach.",
  ],
}

export function draftEmail(account: Account, info: AccountDetails, person: Person, tone: Tone, length: Length) {
  const name = first(person.name)
  const news = info.signals.find((signal) => signal.tone === "ok" && !/^(Opened|Champion)/.test(signal.text))?.text
  const warn = info.signals.find((signal) => signal.tone === "warn")?.text
  const next = info.next.replace(/\.$/, "")
  const hi = tone === "formal" ? `Dear ${name},` : tone === "direct" ? `${name} —` : `Hi ${name},`
  const open = OPENERS[account.stage][tone]
  const point = !news
    ? ""
    : tone === "direct"
      ? `Saw the news (${lc(news)}) — good timing for the rollout.`
      : tone === "formal"
        ? `We also noted the recent news — ${lc(news)} — which aligns well with the scope we discussed.`
        : `Also caught the news: ${lc(news)}. Congrats — that lines up nicely with what we talked about.`
  const risk = warn && RISK[warn] ? RISK[warn][tone === "friendly" ? 0 : tone === "direct" ? 1 : 2] : ""
  const ask =
    tone === "formal"
      ? `Could you confirm whether the following still suits you: ${lc(next)}?`
      : tone === "direct"
        ? `Still on for this: ${lc(next)}?`
        : `Does this still work on your side: ${lc(next)}?`
  const bye = tone === "formal" ? "Kind regards,\nTom Becker" : tone === "direct" ? "Thanks,\nTom" : "Best,\nTom"
  const parts =
    length === "short"
      ? [hi, open, ask, bye]
      : length === "long"
        ? [
            hi,
            open + (point ? ` ${point}` : ""),
            risk,
            ask +
              (tone === "formal"
                ? " I would be glad to arrange a short call if that is easier."
                : " Happy to jump on a quick call if that’s easier."),
            bye,
          ]
        : [hi, open, point, risk, ask, bye]
  return parts.filter(Boolean).join("\n\n")
}

function contextChips(account: Account, info: AccountDetails) {
  const emails = 3 + (account.score % 5)
  const call = info.next.match(/on ([A-Z][a-z]+ ?\d*)/)?.[1] ?? "last week"
  return [
    { kind: "mail" as const, label: `${emails} emails` },
    { kind: "call" as const, label: `Call · ${call}` },
    { kind: "flag" as const, label: `${account.stage} · ${formatArr(account.arr)}` },
  ]
}

/** Two sparkles, Copilot's mark (drawn in viewBox units). */
function Spark() {
  return (
    <svg className="omt-pa-spark" viewBox="0 0 16 16" aria-hidden="true">
      <path d="M6.5 3.5C7 7 9 9 12.5 9.5 9 10 7 12 6.5 15.5 6 12 4 10 .5 9.5 4 9 6 7 6.5 3.5Z" />
      <path d="M13 .5c.2 1.5 1 2.3 2.5 2.5-1.5.2-2.3 1-2.5 2.5-.2-1.5-1-2.3-2.5-2.5 1.5-.2 2.3-1 2.5-2.5Z" />
    </svg>
  )
}

const reduce = () => typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches

export function Composer({ account, info, docked, restore, onClose, onSend }: {
  account: Account
  info: AccountDetails
  docked: boolean
  restore?: SentEmail
  onClose: () => void
  onSend: (email: SentEmail) => void
}) {
  const people = info.people.length ? info.people : [{ name: "Alex Morgan", role: "Operations lead" }]
  const [to, setTo] = React.useState(restore?.toIndex ?? 0)
  const [tone, setTone] = React.useState<Tone>(restore?.tone ?? "friendly")
  const [length, setLength] = React.useState<Length>("normal")
  const [subject, setSubject] = React.useState(restore?.subject ?? subjectFor(account))
  const [text, setText] = React.useState(restore?.text ?? "")
  const [status, setStatus] = React.useState<"busy" | "ok" | "edited" | "restored">(restore ? "restored" : "busy")
  const [run, setRun] = React.useState(restore ? 0 : 1)
  const [fast, setFast] = React.useState(false)
  const [menu, setMenu] = React.useState(false)
  const [leaving, setLeaving] = React.useState(false)
  const bodyRef = React.useRef<HTMLDivElement>(null)
  const person = people[to]

  // Stream the draft in, two words at a time.
  React.useEffect(() => {
    if (!run) return
    const full = draftEmail(account, info, person, tone, length)
    const words = full.split(/(\s+)/)
    let shown = 0
    let timer = 0
    setStatus("busy")
    if (reduce()) {
      setText(full)
      setStatus("ok")
      return
    }
    const step = fast ? 3 : 1
    const delay = fast ? 12 : 26
    const tick = () => {
      shown = Math.min(words.length, shown + step * 2)
      setText(words.slice(0, shown).join(""))
      if (bodyRef.current) bodyRef.current.scrollTop = bodyRef.current.scrollHeight
      if (shown < words.length) timer = window.setTimeout(tick, delay + Math.random() * delay)
      else {
        setText(full)
        setStatus("ok")
      }
    }
    tick()
    return () => window.clearTimeout(timer)
    // Rewrites are triggered by bumping `run`.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [run])

  // Keep the contenteditable in step with the streamed text (not while the user types).
  React.useEffect(() => {
    const body = bodyRef.current
    if (body && body.innerText !== text && status !== "edited") body.textContent = text
  }, [text, status])

  React.useEffect(() => {
    const timer = window.setTimeout(() => bodyRef.current?.focus({ preventScroll: true }), 60)
    return () => window.clearTimeout(timer)
  }, [])

  const writing = status === "busy"
  const rewrite = (fastMode: boolean) => {
    setFast(fastMode)
    setRun((n) => n + 1)
  }

  const send = () => {
    if (writing) return
    const email: SentEmail = {
      slug: account.slug,
      to: person.name,
      toIndex: to,
      subject: subject.trim() || subjectFor(account),
      text: bodyRef.current?.innerText ?? text,
      tone,
    }
    if (reduce()) onSend(email)
    else {
      setLeaving(true)
      window.setTimeout(() => onSend(email), 300)
    }
  }

  const onKeyDown = (event: React.KeyboardEvent) => {
    // The panel underneath must not react (Escape, Tab).
    event.stopPropagation()
    if (menu && event.key === "Escape") {
      event.preventDefault()
      setMenu(false)
      return
    }
    if ((event.metaKey || event.ctrlKey) && event.key === "Enter") {
      event.preventDefault()
      send()
      return
    }
    if (event.key === "Escape") {
      event.preventDefault()
      onClose()
    }
  }

  const statusLabel = { busy: "Copilot is writing…", ok: "Draft ready", edited: "Edited", restored: "Draft restored" }[status]

  return (
    <div
      className="omt-pa-em"
      data-docked={docked ? "" : undefined}
      data-leaving={leaving ? "" : undefined}
      role="dialog"
      aria-label={`New email to ${person.name}`}
      onKeyDown={onKeyDown}
    >
      <div className="omt-pa-em-hd">
        <Logo account={account} size="sm" />
        <b>New email</b>
        <span className="omt-pa-faint">· {account.name}</span>
        <span className="omt-pa-spacer" />
        <span className="omt-pa-em-st" data-state={status} aria-live="polite">
          <i />
          {statusLabel}
        </span>
        <button type="button" className="omt-pa-ibtn" aria-label="Close (Esc)" onClick={onClose}>
          <CloseIcon className="omt-icon omt-icon--sm" aria-hidden="true" />
        </button>
      </div>

      <div className="omt-pa-em-f">
        <span className="omt-pa-em-label">To</span>
        <span className="omt-pa-em-to">
          <button
            type="button"
            className="omt-pa-em-rc"
            aria-haspopup="menu"
            aria-expanded={menu}
            onClick={() => setMenu((open) => !open)}
          >
            <span className="omt-pa-av" data-tone={to % 5} data-size="xs">
              {initialsOf(person.name)}
            </span>
            {person.name} <em>{emailOf(person, info.domain)}</em>
            <KeyboardArrowDownIcon className="omt-icon omt-icon--sm" aria-hidden="true" />
          </button>
          {menu ? (
            <span className="omt-pa-em-menu" role="menu">
              {people.map((candidate, k) => (
                <button
                  key={candidate.name}
                  type="button"
                  role="menuitemradio"
                  aria-checked={k === to}
                  onClick={() => {
                    setMenu(false)
                    if (k !== to) {
                      setTo(k)
                      rewrite(true)
                    }
                  }}
                >
                  <span className="omt-pa-av" data-tone={k % 5} data-size="xs">
                    {initialsOf(candidate.name)}
                  </span>
                  {candidate.name}
                  <em>{candidate.role.split(" · ")[0]}</em>
                </button>
              ))}
            </span>
          ) : null}
        </span>
      </div>

      <div className="omt-pa-em-f">
        <span className="omt-pa-em-label">Subject</span>
        <input
          className="omt-pa-em-subj"
          aria-label="Subject"
          value={subject}
          onChange={(event) => setSubject(event.target.value)}
        />
      </div>

      <div className="omt-pa-em-ctx">
        <span>Based on</span>
        {contextChips(account, info).map((chip) => (
          <span key={chip.kind} className="omt-pa-em-cx">
            {chip.kind === "mail" ? (
              <span className="omt-pa-app" data-app="gmail" aria-hidden="true">
                <MailIcon />
              </span>
            ) : chip.kind === "call" ? (
              <span className="omt-pa-app" data-app="zoom" aria-hidden="true">
                <VideocamIcon />
              </span>
            ) : (
              <FlagIcon className="omt-icon omt-icon--sm" aria-hidden="true" />
            )}
            {chip.label}
          </span>
        ))}
      </div>

      <div
        ref={bodyRef}
        className="omt-pa-em-body"
        data-writing={writing ? "" : undefined}
        role="textbox"
        aria-multiline="true"
        aria-label="Message"
        contentEditable={!writing}
        suppressContentEditableWarning
        spellCheck={false}
        tabIndex={0}
        onInput={() => setStatus("edited")}
      />

      <div className="omt-pa-em-ai">
        <span className="omt-pa-em-ai-label">
          <Spark />
          Copilot
        </span>
        <div className="omt-pa-switch" role="group" aria-label="Tone">
          {(
            [
              ["friendly", "Friendly"],
              ["direct", "Direct"],
              ["formal", "Formal"],
            ] as const
          ).map(([value, label]) => (
            <button
              key={value}
              type="button"
              aria-pressed={tone === value}
              disabled={writing}
              onClick={() => {
                if (tone === value) return
                setTone(value)
                rewrite(true)
              }}
            >
              {label}
            </button>
          ))}
        </div>
        <span className="omt-pa-spacer" />
        {(
          [
            ["short", "Shorter"],
            ["long", "Longer"],
          ] as const
        ).map(([value, label]) => (
          <button
            key={value}
            type="button"
            className="omt-pa-em-ab"
            disabled={writing}
            onClick={() => {
              setLength((current) => (current === value ? "normal" : current === "normal" ? value : "normal"))
              rewrite(true)
            }}
          >
            {label}
          </button>
        ))}
        <button type="button" className="omt-pa-em-ab" disabled={writing} aria-label="Rewrite" onClick={() => rewrite(false)}>
          <RefreshIcon className="omt-icon omt-icon--sm" aria-hidden="true" />
          Rewrite
        </button>
      </div>

      <div className="omt-pa-em-ft">
        <span className="omt-pa-em-hint">Logged to {account.name} when sent</span>
        <span className="omt-pa-spacer" />
        <button type="button" className="omt-pa-ibtn" aria-label="Discard draft" onClick={onClose}>
          <CloseIcon className="omt-icon" aria-hidden="true" />
        </button>
        <button type="button" className="omt-pa-em-send" disabled={writing} onClick={send}>
          Send
          <kbd className="omt-pa-kbd">⌘↵</kbd>
        </button>
      </div>
    </div>
  )
}

/** "Email sent to …" with Undo; hides itself after five seconds. */
export function Toast({ email, onUndo, onDone }: { email: SentEmail; onUndo: () => void; onDone: () => void }) {
  React.useEffect(() => {
    const timer = window.setTimeout(onDone, 5000)
    return () => window.clearTimeout(timer)
  }, [onDone])
  return (
    <div className="omt-pa-toast" role="status">
      <span className="omt-pa-app" data-app="gmail" aria-hidden="true">
        <MailIcon />
      </span>
      <span className="omt-pa-toast-msg">
        <b>Email sent</b> to {email.to}
      </span>
      <button type="button" onClick={onUndo}>
        Undo
      </button>
    </div>
  )
}
