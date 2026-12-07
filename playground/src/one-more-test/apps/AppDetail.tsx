import * as React from "react"
import {
  Add as AddIcon,
  ArrowForward as ArrowForwardIcon,
  Check as CheckIcon,
  Close as CloseIcon,
  KeyboardArrowDown as KeyboardArrowDownIcon,
  Logout as LogoutIcon,
  Sync as SyncIcon,
  Tag as TagIcon,
  Warning as WarningIcon,
} from "@nine-thirty-five/material-symbols-react/rounded/500"

import { findAccount } from "../data"
import { Logo } from "../parts"
import { type AppInfo, type Chip, type Detail, type PreviewTab, type Setting, detailFor, genericPreview, permissions } from "./apps-data"
import { AccountChip, AppTile, FieldnoteMark, StatusBadge } from "./apps-parts"

/**
 * One app's page. Connected apps get tasks for Copilot, this month's numbers,
 * how data flows, a live preview, settings, recent activity and Disconnect;
 * apps that are not connected show what Fieldnote will be able to do and a
 * preview, with a Connect button.
 */

export function AppDetail({
  app,
  onConnect,
  onDisconnect,
  onToast,
  onAskCopilot,
}: {
  app: AppInfo
  onConnect: () => void
  onDisconnect: () => void
  onToast: (id: string, text: React.ReactNode) => void
  onAskCopilot: (question?: string) => void
}) {
  const detail = detailFor(app)
  const connected = app.status !== "available"

  return (
    <div className="omt-ap-page">
      <div className="omt-ap-detail" data-app={app.id}>
        <AppTile app={app} size="52" />
        {connected ? (
          <ConnectedHero app={app} detail={detail} onToast={onToast} onReconnect={onConnect} />
        ) : (
          <>
            <div className="omt-ap-hero-head" data-layout="split">
              <h1 className="omt-ap-h1">
                {app.name}
                <StatusBadge status="available" />
              </h1>
              <button type="button" className="omt-ap-cta" onClick={onConnect}>
                <AddIcon className="omt-icon" aria-hidden="true" />
                Connect
              </button>
            </div>
            <p className="omt-ap-hero-desc">{app.description}</p>
            <SectionHead title="Fieldnote will be able to" />
            <div className="omt-ap-well">
              <ul className="omt-ap-sheet omt-ap-perms">
                {permissions[app.category].map((line) => (
                  <li key={line}>
                    <CheckIcon className="omt-icon omt-icon--sm" aria-hidden="true" />
                    {line}
                  </li>
                ))}
              </ul>
            </div>
            <Preview app={app} tabs={[genericPreview(app.name)]} />
          </>
        )}

        {connected ? (
          <>
            <Tasks app={app} detail={detail} onAskCopilot={onAskCopilot} />
            <SectionHead title="This month" />
            <div className="omt-ap-stats">
              {detail.stats.map((stat) => (
                <div key={stat.label} className="omt-ap-stat">
                  <b>{stat.value}</b>
                  <span>{stat.label}</span>
                  <em>{stat.note}</em>
                </div>
              ))}
            </div>
            <Flows app={app} detail={detail} />
            <Preview app={app} tabs={detail.preview} />
            <Settings key={app.id} settings={detail.settings} />
            <SectionHead title="Recent activity" />
            <div className="omt-ap-well">
              <ul className="omt-ap-sheet">
                {detail.activity.map((item) => (
                  <li key={item.text} className="omt-ap-activity">
                    <AppTile app={app} size="22" />
                    <span className="omt-ap-activity-text">{item.text}</span>
                    {item.account ? <AccountChip slug={item.account} tone="grey" /> : null}
                    <span className="omt-ap-activity-time">{item.time}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="omt-ap-danger">
              <p>
                <b>Disconnect {app.name}</b>
                Fieldnote stops syncing. Logged history stays on your accounts.
              </p>
              <button type="button" className="omt-ap-disconnect" onClick={onDisconnect}>
                <LogoutIcon className="omt-icon omt-icon--sm" aria-hidden="true" />
                Disconnect
              </button>
            </div>
          </>
        ) : null}
      </div>
    </div>
  )
}

function SectionHead({ title, aside, description }: { title: string; aside?: string; description?: string }) {
  return (
    <div className="omt-ap-sec" data-desc={description ? "" : undefined}>
      <h2 className="omt-ap-sec-title">{title}</h2>
      {aside ? <em className="omt-ap-sec-aside">{aside}</em> : null}
      {description ? <p className="omt-ap-sec-desc">{description}</p> : null}
    </div>
  )
}

function ConnectedHero({
  app,
  detail,
  onToast,
  onReconnect,
}: {
  app: AppInfo
  detail: Detail
  onToast: (id: string, text: React.ReactNode) => void
  onReconnect: () => void
}) {
  const [sync, setSync] = React.useState<"idle" | "syncing" | "done">("idle")

  React.useEffect(() => {
    if (sync !== "syncing") return
    const timer = window.setTimeout(() => {
      setSync("done")
      onToast(
        app.id,
        <>
          <b>{app.name}</b> synced · 3 new items
        </>,
      )
    }, 1400)
    return () => window.clearTimeout(timer)
  }, [sync, app, onToast])

  return (
    <>
      <div className="omt-ap-hero-head">
        <h1 className="omt-ap-h1">
          {app.name}
          <StatusBadge status={app.status} />
        </h1>
      </div>
      <p className="omt-ap-hero-desc">{app.description}</p>
      <div className="omt-ap-facts">
        <span className="omt-ap-fact">
          <FieldnoteMark size="16" />
          Fieldnote
        </span>
        <span className="omt-ap-fact">{detail.handle}</span>
        <span className="omt-ap-fact">Added by Tom B. · Nov 3</span>
        <span className="omt-ap-fact">
          <i className="omt-ap-live" data-state={sync} aria-hidden="true" />
          {sync === "syncing" ? "Syncing…" : sync === "done" ? "Just now" : "22 min ago"}
        </span>
        <button
          type="button"
          className="omt-ap-sync"
          data-state={sync}
          disabled={sync === "syncing"}
          onClick={() => setSync("syncing")}
        >
          <SyncIcon className="omt-icon omt-icon--sm" aria-hidden="true" />
          Sync now
        </button>
      </div>
      {app.status === "attention" ? (
        <div className="omt-ap-banner" role="alert">
          <WarningIcon className="omt-icon omt-icon--sm" aria-hidden="true" />
          <span>Fieldnote lost access to {app.name} 2 days ago. New files won’t be attached until you reconnect.</span>
          <button type="button" className="omt-ap-btn" onClick={onReconnect}>
            <SyncIcon className="omt-icon omt-icon--sm" aria-hidden="true" />
            Reconnect
          </button>
        </div>
      ) : null}
    </>
  )
}

function Tasks({
  app,
  detail,
  onAskCopilot,
}: {
  app: AppInfo
  detail: Detail
  onAskCopilot: (question?: string) => void
}) {
  // The task that was just run; Copilot opens with its prompt a moment later.
  const [sent, setSent] = React.useState<{ title: string; prompt: string } | null>(null)
  const [ask, setAsk] = React.useState("")

  React.useEffect(() => {
    if (!sent) return
    const timer = window.setTimeout(() => {
      setSent(null)
      onAskCopilot(sent.prompt)
    }, 900)
    return () => window.clearTimeout(timer)
  }, [sent, onAskCopilot])

  return (
    <>
      <SectionHead title={`Put Copilot to work in ${app.name}`} aside={`Runs with your pipeline and ${app.name} data`} />
      <section className="omt-ap-tasks" aria-label={`Copilot tasks for ${app.name}`}>
        <div className="omt-ap-task-row">
          {detail.tasks.map((task) => {
            const Glyph = task.icon
            const isSent = sent?.title === task.title
            return (
              <button
                key={task.title}
                type="button"
                className="omt-ap-task"
                data-sent={isSent ? "" : undefined}
                onClick={() => setSent({ title: task.title, prompt: task.prompt })}
              >
                <span className="omt-ap-task-icon" aria-hidden="true">
                  <Glyph />
                </span>
                <b className="omt-ap-task-title">{task.title}</b>
                <span className="omt-ap-task-desc">{task.description}</span>
                <span className="omt-ap-task-foot">
                  <span className="omt-ap-task-tag">
                    <AppTile app={app} size="14" />
                    {task.tag}
                  </span>
                  <span className="omt-ap-run">
                    {isSent ? "Sent to Copilot" : "Run"}
                    {isSent ? (
                      <CheckIcon className="omt-icon omt-icon--sm" aria-hidden="true" />
                    ) : (
                      <ArrowForwardIcon className="omt-icon omt-icon--sm" aria-hidden="true" />
                    )}
                  </span>
                </span>
              </button>
            )
          })}
        </div>
        <form
          className="omt-ap-ask"
          onSubmit={(event) => {
            event.preventDefault()
            const question = ask.trim()
            setAsk("")
            onAskCopilot(question || undefined)
          }}
        >
          <AddIcon className="omt-icon omt-icon--sm" aria-hidden="true" />
          <input
            value={ask}
            onChange={(event) => setAsk(event.target.value)}
            placeholder="Or describe your own task…"
            aria-label={`Describe a task for Copilot in ${app.name}`}
          />
        </form>
      </section>
    </>
  )
}

function Flows({ app, detail }: { app: AppInfo; detail: Detail }) {
  return (
    <>
      <SectionHead title="How it flows" description={`What Fieldnote takes from ${app.name}, and where it ends up.`} />
      <div className="omt-ap-well">
        <ul className="omt-ap-sheet">
          {detail.flows.map((flow) => {
            const Glyph = flow.icon
            return (
              <li key={flow.from} className="omt-ap-flow">
                <span className="omt-ap-flow-src">
                  <AppTile app={app} size="24" />
                  <b>{flow.from}</b>
                </span>
                <ArrowForwardIcon className="omt-icon omt-icon--sm omt-ap-flow-arrow" aria-hidden="true" />
                <span className="omt-ap-flow-dst">
                  <span className="omt-ap-dst-icon" aria-hidden="true">
                    <Glyph />
                  </span>
                  <span>
                    <b>{flow.to}</b>
                    <em>{flow.note}</em>
                  </span>
                </span>
              </li>
            )
          })}
        </ul>
        <div className="omt-ap-quiet">
          <span>No {app.name} activity yet for</span>
          {detail.quiet.map((slug) => (
            <AccountChip key={slug} slug={slug} />
          ))}
        </div>
      </div>
    </>
  )
}

function Preview({ app, tabs }: { app: AppInfo; tabs: PreviewTab[] }) {
  const [index, setIndex] = React.useState(0)
  const tab = tabs[index] ?? tabs[0]
  const ChannelIcon = tab.channel.icon
  const message = tab.message
  return (
    <section className="omt-ap-well omt-ap-preview" aria-label="Preview">
      <div className="omt-ap-preview-head">
        <span>Preview</span>
        {tabs.length > 1 ? (
          <div className="omt-ap-seg" role="tablist" aria-label="Preview">
            {tabs.map((item, itemIndex) => (
              <button
                key={item.label}
                type="button"
                role="tab"
                className="omt-ap-seg-option"
                aria-selected={itemIndex === index}
                onClick={() => setIndex(itemIndex)}
              >
                {item.label}
              </button>
            ))}
          </div>
        ) : null}
      </div>
      <div className="omt-ap-sheet omt-ap-pv">
        <div className="omt-ap-pv-channel">
          <ChannelIcon className={tab.channel.large ? "omt-icon" : "omt-icon omt-icon--sm"} aria-hidden="true" />
          <b>{tab.channel.label}</b>
          <span>{tab.aside}</span>
        </div>
        <div className="omt-ap-msg">
          {message.from === "fieldnote" ? <FieldnoteMark size="32" /> : <AppTile app={app} size="32" />}
          <div className="omt-ap-msg-main">
            <div className="omt-ap-msg-head">
              <b>{message.title}</b>
              {message.tag ? (
                <span className="omt-ap-msg-tag" data-tag={message.tag}>
                  {message.tag}
                </span>
              ) : null}
              {message.time ? <span className="omt-ap-msg-time">{message.time}</span> : null}
            </div>
            <p className="omt-ap-msg-body">{message.body}</p>
            {message.bullets ? (
              <ul className="omt-ap-msg-list">
                {message.bullets.map((bullet, bulletIndex) => (
                  <li key={bulletIndex}>{bullet}</li>
                ))}
              </ul>
            ) : null}
            {message.card ? <AttachCard {...message.card} /> : null}
            {message.chips ? (
              <div className="omt-ap-msg-chips">
                {message.chips.map((chip, chipIndex) => (
                  <MessageChip key={chipIndex} chip={chip} />
                ))}
              </div>
            ) : null}
            {message.actions ? (
              <div className="omt-ap-msg-actions">
                {message.actions.map((action, actionIndex) => (
                  <button key={action} type="button" className="omt-ap-msg-action" data-primary={actionIndex === 0 ? "" : undefined}>
                    {action}
                  </button>
                ))}
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  )
}

function AttachCard({ account, sub, dot }: { account: string; sub: string; dot: string }) {
  return (
    <div className="omt-ap-attach">
      <AccountChipTile slug={account} />
      <span>
        <b>{accountName(account)}</b>
        <em>
          <i className="omt-ap-dot" data-dot={dot} aria-hidden="true" />
          {sub}
        </em>
      </span>
    </div>
  )
}

function accountName(slug: string) {
  return findAccount(slug)?.name ?? slug
}

function AccountChipTile({ slug }: { slug: string }) {
  const account = findAccount(slug)
  return account ? <Logo account={account} /> : null
}

function MessageChip({ chip }: { chip: Chip }) {
  if (chip.kind === "logged") {
    return (
      <span className="omt-ap-logged">
        <CheckIcon className="omt-icon omt-icon--sm" aria-hidden="true" />
        Logged to
        <AccountChip slug={chip.account} tone="inline" />
      </span>
    )
  }
  const Glyph = chip.icon
  return (
    <span className="omt-ap-note">
      <Glyph className="omt-icon omt-icon--sm" aria-hidden="true" />
      {chip.text}
    </span>
  )
}

function Settings({ settings }: { settings: Detail["settings"] }) {
  return (
    <>
      <SectionHead title={settings.title} description={settings.description} />
      <div className="omt-ap-well">
        <ul className="omt-ap-sheet">
          {settings.rows.map((row) => (
            <SettingRow key={row.title} row={row} />
          ))}
        </ul>
      </div>
    </>
  )
}

function SettingRow({ row }: { row: Setting }) {
  const control = row.control
  const [on, setOn] = React.useState(control.kind === "toggle" ? control.on : false)
  const [choice, setChoice] = React.useState(control.kind === "segment" ? control.value : "")
  const [items, setItems] = React.useState(control.kind === "chips" ? control.items : [])
  const id = React.useId()
  const ChipIcon = control.kind === "chips" ? control.icon : undefined

  return (
    <li className="omt-ap-setting" data-kind={control.kind}>
      <span className="omt-ap-setting-text">
        <b id={id}>{row.title}</b>
        <span>{row.description}</span>
      </span>
      {control.kind === "toggle" ? (
        <button
          type="button"
          role="switch"
          className="omt-ap-switch"
          aria-checked={on}
          aria-labelledby={id}
          onClick={() => setOn(!on)}
        />
      ) : control.kind === "select" ? (
        <button type="button" className="omt-ap-select" aria-label={`${row.title}: ${control.value}`}>
          <TagIcon className="omt-icon omt-icon--sm" aria-hidden="true" />
          {control.value}
          <KeyboardArrowDownIcon className="omt-icon omt-icon--sm" aria-hidden="true" />
        </button>
      ) : control.kind === "segment" ? (
        <div className="omt-ap-seg" role="radiogroup" aria-labelledby={id}>
          {control.options.map((option) => (
            <button
              key={option}
              type="button"
              role="radio"
              className="omt-ap-seg-option"
              aria-checked={choice === option}
              onClick={() => setChoice(option)}
            >
              {option}
            </button>
          ))}
        </div>
      ) : (
        <div className="omt-ap-tagchips">
          {items.map((item) => (
            <span key={item} className="omt-ap-tagchip">
              {ChipIcon ? <ChipIcon className="omt-icon omt-icon--sm" aria-hidden="true" /> : null}
              {item}
              <button type="button" aria-label={`Remove ${item}`} onClick={() => setItems(items.filter((value) => value !== item))}>
                <CloseIcon className="omt-icon omt-icon--sm" aria-hidden="true" />
              </button>
            </span>
          ))}
          <button type="button" className="omt-ap-add">
            <AddIcon className="omt-icon omt-icon--sm" aria-hidden="true" />
            Add
          </button>
        </div>
      )}
    </li>
  )
}
