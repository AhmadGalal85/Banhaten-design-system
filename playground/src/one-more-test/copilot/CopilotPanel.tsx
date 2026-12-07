import {
  Add as AddIcon,
  ArrowUpward as ArrowUpwardIcon,
  AttachFile as AttachFileIcon,
  BarChart as BarChartIcon,
  Bolt as BoltIcon,
  ChatBubble as ChatBubbleIcon,
  Check as CheckIcon,
  ChevronRight as ChevronRightIcon,
  Close as CloseIcon,
  ContentCopy as ContentCopyIcon,
  Description as DescriptionIcon,
  GridView as GridViewIcon,
  Mail as MailIcon,
  SubdirectoryArrowRight as SubdirectoryArrowRightIcon,
  ThumbDown as ThumbDownIcon,
  ThumbUp as ThumbUpIcon,
} from "@nine-thirty-five/material-symbols-react/rounded/500"
import * as React from "react"

import { accounts, fitMeter } from "../data"
import { setFlagged, setPointed } from "../highlight"
import { type Icon, Logo, StageDot } from "../parts"
import { type Block, type Chunk, type Seg, type Spec, answerFor, chunksOf, questionSegs, savedThreads, suggestions } from "./answers"
import "./copilot.css"

/**
 * Copilot: a chat panel between the sidebar and the main card. Questions get
 * scripted answers built from the CRM data (see answers.ts) that stream in
 * like the reference: the steps tick off one by one, then the text arrives a
 * couple of words at a time while chips, tables and drafts fade in whole.
 * Saved threads (`?copilot=draft-outbound` …) replay their question at once.
 */

type Props = {
  thread: string
  onClose: () => void
  onNewChat: () => void
  onOpenAccount: (slug: string) => void
  /** A question to ask at once (the route's `?ask=`), from Ask Copilot buttons elsewhere. */
  ask?: string | null
  /** Called once `ask` has been taken, so the route can drop it. */
  onAsked?: () => void
}

export function CopilotPanel({ ask, onAsked, ...props }: Props) {
  // A new chat remounts the conversation, even when the route is already "new".
  const [round, setRound] = React.useState(0)
  const [opening, setOpening] = React.useState<string | null>(null)
  React.useEffect(() => {
    if (!ask) return
    setOpening(ask)
    setRound((value) => value + 1)
    onAsked?.()
  }, [ask, onAsked])
  return (
    <Conversation
      key={`${props.thread}:${round}`}
      {...props}
      opening={opening}
      onNewChat={() => {
        setOpening(null)
        setRound((value) => value + 1)
        props.onNewChat()
      }}
    />
  )
}

type Message = { id: number; text: string; skill: boolean; spec: Spec; live: boolean }

const prefersReducedMotion = () =>
  typeof window !== "undefined" && typeof window.matchMedia === "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches

const suggestionIcons: Record<(typeof suggestions)[number], { icon: Icon; small: boolean }> = {
  "Show churn risk across all accounts": { icon: BoltIcon, small: true },
  "Why did Arc’s score drop?": { icon: BarChartIcon, small: false },
  "Draft outbound for top-fit accounts": { icon: MailIcon, small: true },
  "Summarize last week’s calls": { icon: DescriptionIcon, small: true },
}

function Conversation({
  thread,
  opening,
  onClose,
  onNewChat,
  onOpenAccount,
}: Omit<Props, "ask" | "onAsked"> & { opening: string | null }) {
  const bodyRef = React.useRef<HTMLDivElement>(null)
  const inputRef = React.useRef<HTMLTextAreaElement>(null)
  const nextId = React.useRef(1)
  // A question passed in streams like a typed one; a saved thread replays at once.
  const openingLive = !!opening && !prefersReducedMotion()
  const [messages, setMessages] = React.useState<Message[]>(() => {
    if (opening) return [{ id: 0, text: opening, skill: false, spec: answerFor(opening, false), live: openingLive }]
    const saved = savedThreads[thread]
    return saved ? [{ id: 0, text: saved, skill: false, spec: answerFor(saved, false), live: false }] : []
  })
  const [finished, setFinished] = React.useState<ReadonlySet<number>>(() => (openingLive ? new Set() : new Set([0])))
  const [value, setValue] = React.useState("")
  const [skill, setSkill] = React.useState(false)

  const busy = messages.some((message) => message.live && !finished.has(message.id))
  const lastDone = [...messages].reverse().find((message) => !message.live || finished.has(message.id))
  const title = lastDone ? lastDone.spec.title : "Copilot"

  const scrollEnd = React.useCallback(() => {
    const body = bodyRef.current
    if (body) body.scrollTop = body.scrollHeight
  }, [])

  React.useLayoutEffect(scrollEnd, [messages, scrollEnd])

  // A new chat focuses the composer, like opening the panel does in the reference.
  React.useEffect(() => {
    if (savedThreads[thread] || opening) return
    const timer = window.setTimeout(() => inputRef.current?.focus({ preventScroll: true }), prefersReducedMotion() ? 0 : 120)
    return () => window.clearTimeout(timer)
  }, [thread, opening])

  const ask = (text: string, withSkill = false) => {
    const question = text.trim()
    if (!question || busy) return
    setSkill(false) // the skill applies to one question only
    const id = nextId.current++
    setMessages((list) => [
      ...list,
      { id, text: question, skill: withSkill, spec: answerFor(question, withSkill), live: !prefersReducedMotion() },
    ])
  }

  const submit = () => {
    if (busy || !value.trim()) return
    const text = value
    setValue("")
    ask(text, skill)
  }

  const markDone = React.useCallback((id: number) => setFinished((done) => new Set(done).add(id)), [])

  // While an answer streams, its accounts light up in the Accounts table.
  const streaming = messages.find((message) => message.live && !finished.has(message.id))
  const flagged = streaming ? streaming.spec.flags.map((index) => accounts[index].slug) : []
  const flagKey = flagged.join()
  React.useEffect(() => {
    setFlagged(flagKey ? flagKey.split(",") : [])
  }, [flagKey])
  React.useEffect(() => () => {
    setFlagged([])
    setPointed(null)
  }, [])

  return (
    <section
      className="omt-copilot omt-co"
      aria-labelledby="omt-co-title"
      onKeyDown={(event) => {
        if (event.key === "Escape" && !event.defaultPrevented) {
          event.preventDefault()
          onClose()
        }
      }}
    >
      <div className="omt-co-head">
        <span className="omt-co-mark" aria-hidden="true">
          <ChatBubbleIcon />
        </span>
        <h2 className="omt-co-title" id="omt-co-title">
          {title}
        </h2>
        <span className="omt-co-spacer" />
        <button type="button" className="omt-co-ibtn" aria-label="New chat" title="New chat" onClick={onNewChat}>
          <AddIcon className="omt-icon" aria-hidden="true" />
        </button>
        <button type="button" className="omt-co-ibtn" aria-label="Close Copilot (⌘J)" title="Close ⌘J" onClick={onClose}>
          <CloseIcon className="omt-icon" aria-hidden="true" />
        </button>
      </div>

      <div className="omt-co-body" ref={bodyRef} aria-live="polite" aria-busy={busy || undefined}>
        {messages.length === 0 ? (
          <div className="omt-co-hello">
            <span className="omt-co-mark omt-co-mark--lg" aria-hidden="true">
              <ChatBubbleIcon />
            </span>
            <h3 className="omt-co-hello-title">Ask about your pipeline</h3>
            <p className="omt-co-hello-text">
              Copilot reads your accounts, signals and activity. Mention an account by name to focus on it.
            </p>
            <div className="omt-co-sugs">
              {suggestions.map((text) => {
                const { icon: SugIcon, small } = suggestionIcons[text]
                return (
                  <button key={text} type="button" className="omt-co-sug" onClick={() => ask(text)}>
                    <SugIcon className={small ? "omt-icon omt-icon--sm" : "omt-icon"} aria-hidden="true" />
                    <span>{text}</span>
                  </button>
                )
              })}
            </div>
          </div>
        ) : (
          messages.map((message) => (
            <React.Fragment key={message.id}>
              <div className={message.live ? "omt-co-user omt-co-in" : "omt-co-user"}>
                <ContextChip />
                <div className="omt-co-bubble">
                  {message.skill ? (
                    <>
                      Run <SkillToken /> ·{" "}
                    </>
                  ) : null}
                  <Rich segs={questionSegs(message.text)} onOpenAccount={onOpenAccount} />
                </div>
              </div>
              <Answer
                id={message.id}
                spec={message.spec}
                live={message.live}
                busy={busy}
                onDone={markDone}
                onTick={scrollEnd}
                onAsk={ask}
                onOpenAccount={onOpenAccount}
              />
            </React.Fragment>
          ))
        )}
      </div>

      <div className="omt-co-foot">
        <form
          className="omt-co-comp"
          onSubmit={(event) => {
            event.preventDefault()
            submit()
          }}
        >
          <div className="omt-co-ctx">
            <ContextChip />
            <span className="omt-co-hint">Mention an account by name</span>
          </div>
          <textarea
            ref={inputRef}
            className="omt-co-input"
            rows={2}
            placeholder="Ask about your pipeline…"
            aria-label="Ask Copilot"
            value={value}
            data-filled={value ? "" : undefined}
            onChange={(event) => setValue(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter" && !event.shiftKey && !event.nativeEvent.isComposing) {
                event.preventDefault()
                submit()
              }
            }}
          />
          <div className="omt-co-actions">
            <button type="button" className="omt-co-ibtn" aria-label="Attach file">
              <AttachFileIcon className="omt-icon omt-icon--sm omt-co-attach" aria-hidden="true" />
            </button>
            <button
              type="button"
              className="omt-co-pill"
              aria-pressed={skill}
              onClick={() => {
                setSkill((on) => !on)
                inputRef.current?.focus()
              }}
            >
              <BoltIcon className="omt-icon omt-icon--sm" aria-hidden="true" />
              Churn risk skill
            </button>
            <button type="submit" className="omt-co-send" aria-label="Send" disabled={busy || !value.trim()}>
              <ArrowUpwardIcon className="omt-icon omt-icon--sm" aria-hidden="true" />
            </button>
          </div>
        </form>
      </div>
    </section>
  )
}

function ContextChip() {
  return (
    <span className="omt-co-chip">
      <GridViewIcon className="omt-icon omt-icon--sm" aria-hidden="true" />
      Accounts
    </span>
  )
}

function SkillToken() {
  return (
    <span className="omt-co-tok omt-co-tok--static">
      <BoltIcon className="omt-icon omt-icon--sm" aria-hidden="true" />
      <span>Churn risk skill</span>
    </span>
  )
}

function AccountToken({ index, onOpenAccount }: { index: number; onOpenAccount: (slug: string) => void }) {
  const account = accounts[index]
  return (
    <button
      type="button"
      className="omt-co-tok"
      aria-label={`Open ${account.name}`}
      onClick={() => onOpenAccount(account.slug)}
      onPointerEnter={() => setPointed(account.slug)}
      onPointerLeave={() => setPointed(null)}
    >
      <Logo account={account} size="sm" />
      <span>{account.name}</span>
    </button>
  )
}

function ChunkView({ chunk, onOpenAccount }: { chunk: Chunk; onOpenAccount: (slug: string) => void }) {
  switch (chunk.kind) {
    case "text":
      return <>{chunk.text}</>
    case "b":
      return <b className="omt-co-strong">{chunk.text}</b>
    case "dim":
      return <span className="omt-co-dim">{chunk.text}</span>
    case "acc":
      return <AccountToken index={chunk.index} onOpenAccount={onOpenAccount} />
    case "stage":
      return (
        <span className="omt-co-stage">
          <StageDot stage={chunk.stage} />
          <b className="omt-co-strong">{chunk.stage}</b>
        </span>
      )
    default:
      return <SkillToken />
  }
}

/** A text run, optionally cut after `upTo` chunks with the streaming caret. */
function Rich({ segs, upTo, onOpenAccount }: { segs: Seg[]; upTo?: number; onOpenAccount: (slug: string) => void }) {
  const chunks = chunksOf(segs)
  const shown = upTo == null ? chunks : chunks.slice(0, upTo)
  // Words of one bold or dimmed run stream one by one but render as one element.
  const runs: Chunk[] = []
  for (const chunk of shown) {
    const last = runs[runs.length - 1]
    if (last && (chunk.kind === "b" || chunk.kind === "dim" || chunk.kind === "text") && last.kind === chunk.kind)
      runs[runs.length - 1] = { kind: chunk.kind, text: last.text + chunk.text }
    else runs.push(chunk)
  }
  return (
    <>
      {runs.map((chunk, index) => (
        <ChunkView key={index} chunk={chunk} onOpenAccount={onOpenAccount} />
      ))}
      {upTo != null ? <span className="omt-co-caret" aria-hidden="true" /> : null}
    </>
  )
}

/* ---------- Answer: steps, then streamed blocks, then tools ---------- */

type Progress = {
  /** Step being worked on; -1 once the work is done. */
  running: number
  /** Blocks shown in full. */
  blocks: number
  /** Inside a streaming text block: finished items and chunks of the current one. */
  item: number
  chunk: number
  done: boolean
}

const isText = (block: Block): block is { p: Seg[] } | { ul: Seg[][] } => "p" in block || "ul" in block
const itemsOf = (block: { p: Seg[] } | { ul: Seg[][] }) => ("p" in block ? [block.p] : block.ul)

/** The reference's timings: 550 ms + 150 ms per step, 28 ms per two words, 240 ms after a table, 120 ms after other blocks. */
function framesFor(spec: Spec) {
  const frames: { progress: Progress; delay: number }[] = []
  spec.steps.forEach((_, step) =>
    frames.push({ progress: { running: step, blocks: 0, item: 0, chunk: 0, done: false }, delay: 550 + step * 150 }),
  )
  spec.blocks.forEach((block, index) => {
    if (isText(block)) {
      itemsOf(block).forEach((segs, item) => {
        const count = chunksOf(segs).length
        for (let chunk = 1; chunk < count; chunk += 2)
          frames.push({ progress: { running: -1, blocks: index, item, chunk: chunk + 1, done: false }, delay: 28 })
      })
    } else {
      frames.push({
        progress: { running: -1, blocks: index + 1, item: 0, chunk: 0, done: false },
        delay: "table" in block ? 240 : 120,
      })
    }
  })
  frames.push({ progress: { running: -1, blocks: spec.blocks.length, item: 0, chunk: 0, done: true }, delay: 0 })
  return frames
}

type AnswerProps = {
  id: number
  spec: Spec
  live: boolean
  busy: boolean
  onDone: (id: number) => void
  onTick: () => void
  onAsk: (text: string) => void
  onOpenAccount: (slug: string) => void
}

function Answer({ id, spec, live, busy, onDone, onTick, onAsk, onOpenAccount }: AnswerProps) {
  const frames = React.useMemo(() => framesFor(spec), [spec])
  const [frame, setFrame] = React.useState(live ? 0 : frames.length - 1)
  const [stepsOpen, setStepsOpen] = React.useState(false)
  const [copied, setCopied] = React.useState(false)
  const [vote, setVote] = React.useState<"up" | "down" | null>(null)
  const ref = React.useRef<HTMLDivElement>(null)
  const { progress } = frames[frame]
  const working = progress.running >= 0
  const seconds = live ? Math.max(1, Math.round(spec.steps.reduce((sum, _, step) => sum + 550 + step * 150, 0) / 1000)) : 1

  React.useEffect(() => {
    if (frame >= frames.length - 1) {
      onDone(id)
      return
    }
    const timer = window.setTimeout(() => setFrame(frame + 1), frames[frame].delay)
    return () => window.clearTimeout(timer)
  }, [frame, frames, id, onDone])

  React.useLayoutEffect(() => {
    if (live) onTick()
  }, [frame, live, onTick])

  React.useEffect(() => {
    if (!copied) return
    const timer = window.setTimeout(() => setCopied(false), 1500)
    return () => window.clearTimeout(timer)
  }, [copied])

  const copy = () => {
    const text = (ref.current?.innerText ?? "").replace(/\s+\n/g, "\n").trim()
    navigator.clipboard?.writeText(text).catch(() => {})
    setCopied(true)
  }

  const fade = live ? " omt-co-in" : ""

  return (
    <div className="omt-co-answer" ref={ref}>
      <button
        type="button"
        className="omt-co-work"
        data-done={working ? undefined : ""}
        disabled={working}
        aria-expanded={working ? undefined : stepsOpen}
        aria-label={working ? undefined : `Worked for ${seconds}s, show steps`}
        onClick={() => setStepsOpen((open) => !open)}
      >
        <svg className="omt-co-star" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 3v18M3 12h18M5.6 5.6l12.8 12.8M18.4 5.6 5.6 18.4" />
        </svg>
        <span>{working ? "Working…" : `Worked for ${seconds}s`}</span>
        {working ? null : <ChevronRightIcon className="omt-icon omt-icon--sm omt-co-chev" aria-hidden="true" />}
      </button>
      <div className="omt-co-steps" data-open={working || stepsOpen ? "" : undefined}>
        <div>
          {spec.steps.map((step, index) => (
            <div
              key={step}
              className="omt-co-step"
              data-state={!working || index < progress.running ? "ok" : index === progress.running ? "run" : undefined}
            >
              <span className="omt-co-check">
                <CheckIcon aria-hidden="true" />
              </span>
              {step}
            </div>
          ))}
        </div>
      </div>
      {working ? null : (
        <div>
          {spec.blocks.map((block, index) => {
            if (index < progress.blocks || progress.done)
              return <BlockView key={index} block={block} fade={fade} onOpenAccount={onOpenAccount} />
            if (index === progress.blocks && isText(block))
              return <BlockView key={index} block={block} fade="" partial={progress} onOpenAccount={onOpenAccount} />
            return null
          })}
          {progress.done ? (
            <>
              <div className={`omt-co-tools${fade}`}>
                <button type="button" className="omt-co-ibtn" aria-label={copied ? "Copied" : "Copy answer"} title="Copy" onClick={copy}>
                  {copied ? (
                    <CheckIcon className="omt-icon omt-co-icon-xs" aria-hidden="true" />
                  ) : (
                    <ContentCopyIcon className="omt-icon omt-icon--sm" aria-hidden="true" />
                  )}
                </button>
                <button
                  type="button"
                  className="omt-co-ibtn"
                  aria-pressed={vote === "up"}
                  aria-label="Good answer"
                  onClick={() => setVote((current) => (current === "up" ? null : "up"))}
                >
                  <ThumbUpIcon className="omt-icon omt-icon--sm" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  className="omt-co-ibtn"
                  aria-pressed={vote === "down"}
                  aria-label="Bad answer"
                  onClick={() => setVote((current) => (current === "down" ? null : "down"))}
                >
                  <ThumbDownIcon className="omt-icon omt-icon--sm" aria-hidden="true" />
                </button>
              </div>
              {spec.follow.length ? (
                <div className={`omt-co-follow${fade}`}>
                  {spec.follow.map((text) => (
                    <button key={text} type="button" onClick={() => !busy && onAsk(text)}>
                      <SubdirectoryArrowRightIcon className="omt-icon omt-icon--sm" aria-hidden="true" />
                      <span>{text}</span>
                    </button>
                  ))}
                </div>
              ) : null}
            </>
          ) : null}
        </div>
      )}
    </div>
  )
}

function BlockView({
  block,
  fade,
  partial,
  onOpenAccount,
}: {
  block: Block
  fade: string
  partial?: Progress
  onOpenAccount: (slug: string) => void
}) {
  if ("p" in block)
    return (
      <p className="omt-co-p">
        <Rich segs={block.p} upTo={partial?.chunk} onOpenAccount={onOpenAccount} />
      </p>
    )
  if ("ul" in block) {
    const items = partial ? block.ul.slice(0, partial.item + 1) : block.ul
    return (
      <ul className="omt-co-ul">
        {items.map((segs, index) => (
          <li key={index}>
            <Rich segs={segs} upTo={partial && index === partial.item ? partial.chunk : undefined} onOpenAccount={onOpenAccount} />
          </li>
        ))}
      </ul>
    )
  }
  if ("h" in block) return <h4 className={`omt-co-h${fade}`}>{block.h}</h4>
  if ("file" in block)
    return (
      <span className={`omt-co-file${fade}`}>
        <DescriptionIcon className="omt-icon omt-icon--sm" aria-hidden="true" />
        {block.file}
      </span>
    )
  if ("draft" in block)
    return (
      <div className={`omt-co-draft${fade}`}>
        <div className="omt-co-draft-to">To {block.draft.to}</div>
        <div className="omt-co-draft-subject">{block.draft.subject}</div>
        {block.draft.body}
      </div>
    )
  return (
    <div className={`omt-co-table${fade}`} role="table" aria-label="Accounts">
      <div className="omt-co-tr omt-co-th" role="row">
        <span role="columnheader">Company</span>
        <span role="columnheader">Score</span>
      </div>
      {block.table.map((index, order) => {
        const account = accounts[index]
        const { filled, band } = fitMeter(account.score, 6)
        return (
          <div
            key={index}
            className={`omt-co-tr omt-co-row${fade}`}
            role="row"
            tabIndex={0}
            aria-label={`Open ${account.name}`}
            style={{ "--omt-co-order": order } as React.CSSProperties}
            onClick={() => onOpenAccount(account.slug)}
            onKeyDown={(event) => {
              if (event.key === "Enter" || event.key === " ") {
                event.preventDefault()
                onOpenAccount(account.slug)
              }
            }}
          >
            <span className="omt-co-name" role="cell">
              <Logo account={account} />
              <span className="omt-co-trunc">{account.name}</span>
            </span>
            <span className="omt-co-score" role="cell">
              <span className="omt-co-num">{account.score}</span>
              <span className="omt-co-ticks" data-band={band} role="img" aria-label={`${account.score} of 100`}>
                {Array.from({ length: 6 }, (_, tick) => (
                  <span key={tick} className="omt-co-tick" data-on={tick < filled ? "" : undefined} />
                ))}
              </span>
            </span>
          </div>
        )
      })}
    </div>
  )
}
