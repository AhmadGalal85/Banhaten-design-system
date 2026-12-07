import * as React from "react"
import {
  Check as CheckIcon,
  Close as CloseIcon,
  Lock as LockIcon,
} from "@nine-thirty-five/material-symbols-react/rounded/500"

import { type AppInfo, importStep, permissions } from "./apps-data"
import { AppTile, FieldnoteMark } from "./apps-parts"

/**
 * The connect flow (permissions → three progress steps → connected) and the
 * disconnect confirmation. Escape, the close button and the backdrop close
 * them, except while a connection is being made.
 */

const STEP_MS = 700

function useDialogKeys(onClose: () => void) {
  React.useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose()
    }
    document.addEventListener("keydown", onKey)
    return () => document.removeEventListener("keydown", onKey)
  }, [onClose])
}

function Shell({
  labelledBy,
  onClose,
  children,
}: {
  labelledBy: string
  onClose: () => void
  children: React.ReactNode
}) {
  useDialogKeys(onClose)
  return (
    <div className="omt-ap-scrim" onPointerDown={(event) => event.target === event.currentTarget && onClose()}>
      <div className="omt-ap-dialog" role="dialog" aria-modal="true" aria-labelledby={labelledBy}>
        <button type="button" className="omt-ap-dlg-close" aria-label="Close" onClick={onClose}>
          <CloseIcon className="omt-icon" aria-hidden="true" />
        </button>
        {children}
      </div>
    </div>
  )
}

export function ConnectDialog({
  app,
  onClose,
  onConnected,
  onOpenSettings,
}: {
  app: AppInfo
  onClose: () => void
  onConnected: () => void
  onOpenSettings: () => void
}) {
  const titleId = React.useId()
  // -1 asks for permission; 0–2 is the step running; 3 is connected.
  const [step, setStep] = React.useState(-1)
  const primary = React.useRef<HTMLButtonElement>(null)
  const connected = React.useRef(onConnected)
  connected.current = onConnected
  const done = step === 3

  React.useEffect(() => {
    primary.current?.focus()
  }, [done])

  React.useEffect(() => {
    if (step < 0 || step > 2) return
    const timer = window.setTimeout(() => {
      setStep(step + 1)
      if (step === 2) connected.current()
    }, STEP_MS)
    return () => window.clearTimeout(timer)
  }, [step])

  const steps = [`Signing in to ${app.name}`, importStep[app.category], "Matching to your 12 accounts"]
  const busy = step >= 0 && step < 3

  return (
    <Shell labelledBy={titleId} onClose={busy ? () => {} : onClose}>
      {done ? (
        <span className="omt-ap-dlg-ok" aria-hidden="true">
          <CheckIcon />
        </span>
      ) : (
        <div className="omt-ap-dlg-logos" aria-hidden="true">
          <FieldnoteMark size="48" />
          <span className="omt-ap-dlg-dots" data-busy={busy ? "" : undefined}>
            <i />
            <i />
            <i />
          </span>
          <AppTile app={app} size="48" />
        </div>
      )}
      <h2 className="omt-ap-dlg-title" id={titleId}>
        {done ? `${app.name} is connected` : `Connect ${app.name} to Fieldnote`}
      </h2>
      <p className="omt-ap-dlg-sub">
        {done ? "Activity will show up on your accounts within a few minutes." : `You’ll sign in to ${app.name} in a secure window.`}
      </p>

      {step < 0 ? (
        <>
          <div className="omt-ap-dlg-box">
            <b>Fieldnote will be able to</b>
            <ul>
              {permissions[app.category].map((line) => (
                <li key={line}>
                  <CheckIcon className="omt-icon omt-icon--sm" aria-hidden="true" />
                  {line}
                </li>
              ))}
            </ul>
          </div>
          <p className="omt-ap-dlg-note">
            <LockIcon className="omt-icon omt-icon--sm" aria-hidden="true" />
            Your {app.name} data is never used to train AI models. Disconnect anytime from Apps.
          </p>
        </>
      ) : (
        <ol className="omt-ap-dlg-steps" aria-live="polite">
          {steps.map((label, index) => {
            const state = index < step ? "done" : index === step ? "active" : "pending"
            return (
              <li key={label} className="omt-ap-step" data-state={state}>
                <span className="omt-ap-step-mark" aria-hidden="true">
                  {state === "done" ? <CheckIcon /> : null}
                </span>
                <span>{label}</span>
                {state === "done" ? <em>{index === 2 ? "12 matched" : "Done"}</em> : null}
              </li>
            )
          })}
        </ol>
      )}

      <div className="omt-ap-dlg-actions">
        {done ? (
          <>
            <button type="button" className="omt-ap-dlg-btn" onClick={onClose}>
              Done
            </button>
            <button type="button" className="omt-ap-dlg-btn" data-variant="primary" ref={primary} onClick={onOpenSettings}>
              Open settings
            </button>
          </>
        ) : (
          <>
            <button type="button" className="omt-ap-dlg-btn" disabled={busy} onClick={onClose}>
              Cancel
            </button>
            <button
              type="button"
              className="omt-ap-dlg-btn"
              data-variant="primary"
              ref={primary}
              disabled={busy}
              onClick={() => setStep(0)}
            >
              Connect {app.name}
            </button>
          </>
        )}
      </div>
    </Shell>
  )
}

export function DisconnectDialog({ app, onClose, onConfirm }: { app: AppInfo; onClose: () => void; onConfirm: () => void }) {
  const titleId = React.useId()
  const cancel = React.useRef<HTMLButtonElement>(null)
  React.useEffect(() => {
    cancel.current?.focus()
  }, [])
  return (
    <Shell labelledBy={titleId} onClose={onClose}>
      <div className="omt-ap-dlg-logos" aria-hidden="true">
        <AppTile app={app} size="48" />
      </div>
      <h2 className="omt-ap-dlg-title" id={titleId}>
        {`Disconnect ${app.name}?`}
      </h2>
      <p className="omt-ap-dlg-sub">
        Synced history stays on your accounts. Alerts, syncing and Copilot actions in {app.name} stop right away.
      </p>
      <div className="omt-ap-dlg-actions">
        <button type="button" className="omt-ap-dlg-btn" ref={cancel} onClick={onClose}>
          Cancel
        </button>
        <button type="button" className="omt-ap-dlg-btn" data-variant="danger" onClick={onConfirm}>
          Disconnect
        </button>
      </div>
    </Shell>
  )
}
