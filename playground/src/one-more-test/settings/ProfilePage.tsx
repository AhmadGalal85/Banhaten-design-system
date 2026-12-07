import {
  Add as AddIcon,
  Lock as LockIcon,
  Logout as LogoutIcon,
  Mobile as MobileIcon,
  Monitor as MonitorIcon,
  Schedule as ScheduleIcon,
  Upload as UploadIcon,
} from "@nine-thirty-five/material-symbols-react/rounded/500"
import * as React from "react"

import { Button, PageHead, Row, Section, Select, Switch, useFilePicker, useToast } from "./kit"
import { EMAIL, devices, zones } from "./settings-data"
import type { Workspace } from "./SettingsView"

/** Settings · Profile: you, your details, sign-in, devices and leaving. */
export function ProfilePage({ workspace }: { workspace: Workspace }) {
  const toast = useToast()
  const [photo, setPhoto] = React.useState<string | null>(null)
  const [fullName, setFullName] = React.useState("Maja Ostrowska")
  const [draftName, setDraftName] = React.useState(fullName)
  const [title, setTitle] = React.useState("Head of Sales")
  const [draftTitle, setDraftTitle] = React.useState(title)
  const [emailEdit, setEmailEdit] = React.useState(false)
  const [newEmail, setNewEmail] = React.useState("")
  const [emailBad, setEmailBad] = React.useState(false)
  const [waiting, setWaiting] = React.useState<string | null>(null)
  const [zone, setZone] = React.useState("Warsaw")
  const [twoStep, setTwoStep] = React.useState(true)
  const [passkeys, setPasskeys] = React.useState(0)
  const [sessions, setSessions] = React.useState(devices)
  const picker = useFilePicker(setPhoto)
  const others = sessions.filter((session) => !session.current)

  const commit = (value: string, setValue: (v: string) => void, draft: string, setDraft: (v: string) => void, message: string) => {
    const next = draft.trim()
    if (!next || next === value) {
      setDraft(value)
      return
    }
    setValue(next)
    setDraft(next)
    toast({
      message,
      undo: () => {
        setValue(value)
        setDraft(value)
      },
    })
  }

  const sendLink = () => {
    const next = newEmail.trim()
    if (!EMAIL.test(next)) {
      setEmailBad(true)
      return
    }
    setWaiting(next)
    setEmailEdit(false)
    setNewEmail("")
    toast({ message: `Link sent to ${next}. Your email changes once you open it.` })
  }

  return (
    <>
      <PageHead title="Profile" sub="How you appear to your team, and how you sign in to Fieldnote." />

      <Section>
        <div className="omt-se-card omt-se-me">
          <span className="omt-se-av" data-tone="amber" data-size="xl" aria-hidden="true">
            {photo ? <img src={photo} alt="" /> : "MO"}
          </span>
          <div className="omt-se-me-text">
            <b className="omt-se-me-name">{fullName}</b>
            <span className="omt-se-me-role">
              {title} · Owner of {workspace.name}
            </span>
            <span className="omt-se-me-actions">
              <Button icon={UploadIcon} onClick={picker.open}>
                Upload photo
              </Button>
              {picker.element}
              <span className="omt-se-note">PNG or JPG, at least 256 px</span>
            </span>
          </div>
        </div>
      </Section>

      <Section title="Details">
        <div className="omt-se-card">
          <Row label="Full name" hint="Shown on accounts you own, in notes and in emails Copilot drafts for you.">
            <input
              className="omt-se-input"
              value={draftName}
              maxLength={48}
              autoComplete="name"
              aria-label="Full name"
              onChange={(event) => setDraftName(event.target.value)}
              onBlur={() => commit(fullName, setFullName, draftName, setDraftName, "Name updated")}
              onKeyDown={(event) => {
                if (event.key === "Enter") event.currentTarget.blur()
              }}
            />
          </Row>
          <Row label="Job title" hint="Added to your email signature and pre-meeting briefs.">
            <input
              className="omt-se-input"
              value={draftTitle}
              maxLength={48}
              autoComplete="organization-title"
              aria-label="Job title"
              onChange={(event) => setDraftTitle(event.target.value)}
              onBlur={() => commit(title, setTitle, draftTitle, setDraftTitle, "Job title updated")}
              onKeyDown={(event) => {
                if (event.key === "Enter") event.currentTarget.blur()
              }}
            />
          </Row>
          <Row label="Email" hint="Where sign-in links and notifications go.">
            {emailEdit ? (
              <>
                <input
                  className="omt-se-input"
                  type="email"
                  value={newEmail}
                  placeholder="new@company.com"
                  aria-label="New email"
                  aria-invalid={emailBad || undefined}
                  autoFocus
                  onChange={(event) => {
                    setNewEmail(event.target.value)
                    setEmailBad(false)
                  }}
                  onKeyDown={(event) => {
                    if (event.key === "Enter") sendLink()
                    if (event.key === "Escape") setEmailEdit(false)
                  }}
                />
                <Button
                  onClick={() => {
                    setEmailEdit(false)
                    setEmailBad(false)
                    setNewEmail("")
                  }}
                >
                  Cancel
                </Button>
                <Button tone="primary" onClick={sendLink}>
                  Send link
                </Button>
              </>
            ) : (
              <>
                <span className="omt-se-mail">
                  <span>maja@fieldnote.io</span>
                  {waiting ? (
                    <span className="omt-se-waiting">
                      <ScheduleIcon className="omt-icon omt-icon--sm" aria-hidden="true" />
                      Waiting for {waiting}
                    </span>
                  ) : null}
                </span>
                {waiting ? (
                  <Button onClick={() => toast({ message: `Link sent to ${waiting}. Your email changes once you open it.` })}>Resend</Button>
                ) : (
                  <Button onClick={() => setEmailEdit(true)}>Change</Button>
                )}
              </>
            )}
          </Row>
          <Row label="Your time zone" hint="Reminders and “last touch” times show in this zone, for you only.">
            <Select
              label="Your time zone"
              value={zone}
              options={zones}
              onChange={(value) => {
                setZone(value)
                toast({ message: `Your time zone is now ${value}` })
              }}
            />
          </Row>
        </div>
      </Section>

      <Section title="Sign-in & security">
        <div className="omt-se-card">
          <Row label="Password" hint="Last changed 4 months ago.">
            <Button icon={LockIcon} onClick={() => toast({ message: "We emailed you a link to set a new password" })}>
              Change password
            </Button>
          </Row>
          <Row label="Two-step verification" hint="Ask for a code from your authenticator app when you sign in on a new device.">
            <span className="omt-se-dim">{twoStep ? "On" : "Off"}</span>
            <Switch
              checked={twoStep}
              label="Two-step verification"
              onChange={(next) => {
                setTwoStep(next)
                toast(
                  next
                    ? { message: "Two-step verification is on" }
                    : { message: "Two-step verification is off. Your account is less protected.", undo: () => setTwoStep(true) },
                )
              }}
            />
          </Row>
          <Row
            label="Passkeys"
            hint={
              passkeys
                ? `${passkeys} ${passkeys === 1 ? "passkey" : "passkeys"} · sign in with Touch ID or your phone.`
                : "Sign in with Touch ID, Face ID or your phone instead of a password."
            }
          >
            <Button
              icon={AddIcon}
              onClick={() => {
                setPasskeys((count) => count + 1)
                toast({ message: "Passkey added for this Mac" })
              }}
            >
              Add passkey
            </Button>
          </Row>
        </div>
      </Section>

      <Section
        title="Devices"
        tools={
          others.length ? (
            <button
              type="button"
              className="omt-se-link"
              data-tone="danger"
              onClick={() => {
                const before = sessions
                setSessions(sessions.filter((session) => session.current))
                toast({ message: `Signed out of ${others.length} ${others.length === 1 ? "device" : "devices"}`, undo: () => setSessions(before) })
              }}
            >
              Sign out of {others.length} other {others.length === 1 ? "device" : "devices"}
            </button>
          ) : undefined
        }
      >
        <div className="omt-se-card">
          {sessions.map((session) => {
            const Glyph = session.kind === "phone" ? MobileIcon : MonitorIcon
            return (
              <Row
                key={session.id}
                lead={
                  <span className="omt-se-device" aria-hidden="true">
                    <Glyph className="omt-icon" />
                  </span>
                }
                label={session.name}
                hint={
                  session.current ? (
                    <>
                      <span className="omt-se-current">This device</span> · {session.where}
                    </>
                  ) : (
                    session.where
                  )
                }
              >
                {session.current ? null : (
                  <Button
                    onClick={() => {
                      const before = sessions
                      setSessions(sessions.filter((item) => item.id !== session.id))
                      toast({ message: `Signed out of ${session.name}`, undo: () => setSessions(before) })
                    }}
                  >
                    Sign out
                  </Button>
                )}
              </Row>
            )
          })}
          {others.length ? null : (
            <div className="omt-se-row">
              <p className="omt-se-row-hint">No other devices are signed in.</p>
            </div>
          )}
        </div>
      </Section>

      <Section title="Leave workspace">
        <div className="omt-se-card">
          <Row label={`Leave ${workspace.name}`} hint="You own this workspace. Make another Admin the owner before you leave.">
            <Button icon={LogoutIcon} tone="danger" disabled aria-disabled="true">
              Leave
            </Button>
          </Row>
        </div>
      </Section>
    </>
  )
}
