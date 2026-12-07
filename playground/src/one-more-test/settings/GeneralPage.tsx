import {
  ContentCopy as ContentCopyIcon,
  Delete as DeleteIcon,
  Download as DownloadIcon,
  Layers as LayersIcon,
  Upload as UploadIcon,
} from "@nine-thirty-five/material-symbols-react/rounded/500"
import * as React from "react"

import { Button, Dialog, PageHead, Row, Section, Segmented, Select, Switch, useFilePicker, useToast } from "./kit"
import { currencies, months, zones } from "./settings-data"
import type { Workspace } from "./SettingsView"

/** Settings · General: workspace identity, defaults and the danger zone. */
export function GeneralPage({ workspace }: { workspace: Workspace }) {
  const toast = useToast()
  const { name, setName } = workspace
  const [draftName, setDraftName] = React.useState(name)
  const [slug, setSlug] = React.useState("fieldnote")
  const [draftSlug, setDraftSlug] = React.useState(slug)
  const [logo, setLogo] = React.useState<string | null>(null)
  const [join, setJoin] = React.useState(true)
  const [currency, setCurrency] = React.useState("USD")
  const [fiscal, setFiscal] = React.useState("February")
  const [zone, setZone] = React.useState("Warsaw")
  const [week, setWeek] = React.useState<"mon" | "sun">("mon")
  const [deleting, setDeleting] = React.useState(false)
  const [confirm, setConfirm] = React.useState("")
  const picker = useFilePicker(setLogo)

  const commitName = () => {
    const next = draftName.trim()
    if (next === name) return
    if (!next) {
      setDraftName(name)
      toast({ message: "A workspace needs a name" })
      return
    }
    const before = name
    setName(next)
    setDraftName(next)
    toast({
      message: (
        <>
          Workspace renamed to <b>{next}</b>
        </>
      ),
      undo: () => {
        setName(before)
        setDraftName(before)
      },
    })
  }

  const commitSlug = () => {
    const next = draftSlug.trim().toLowerCase().replace(/[^a-z0-9-]+/g, "-")
    if (!next || next === slug) {
      setDraftSlug(slug)
      return
    }
    const before = slug
    setSlug(next)
    setDraftSlug(next)
    toast({
      message: `Workspace link is now fieldnote.app/${next}`,
      undo: () => {
        setSlug(before)
        setDraftSlug(before)
      },
    })
  }

  const closeDialog = React.useCallback(() => {
    setDeleting(false)
    setConfirm("")
  }, [])

  const confirmDelete = () => {
    if (confirm !== name) return
    closeDialog()
    toast({
      message: (
        <>
          <b>{name}</b> will be deleted in 14 days
        </>
      ),
      undo: () => {},
    })
  }

  return (
    <>
      <PageHead title="General" sub="How your workspace looks, and the defaults everyone in it starts from." />

      <Section title="Workspace">
        <div className="omt-se-card">
          <Row label="Logo" hint="Shown in the sidebar, on shared briefs and in emails Copilot sends. Square, at least 256 px.">
            <span className="omt-se-logo">
              {logo ? <img src={logo} alt="" /> : <LayersIcon aria-hidden="true" />}
            </span>
            <Button icon={UploadIcon} onClick={picker.open}>
              Replace
            </Button>
            {picker.element}
          </Row>
          <Row label="Name" hint="Everyone in the workspace sees this.">
            <input
              className="omt-se-input"
              value={draftName}
              maxLength={40}
              autoComplete="off"
              aria-label="Workspace name"
              onChange={(event) => setDraftName(event.target.value)}
              onBlur={commitName}
              onKeyDown={(event) => {
                if (event.key === "Enter") event.currentTarget.blur()
              }}
            />
          </Row>
          <Row label="URL" hint="Teammates sign in with this link.">
            <label className="omt-se-input omt-se-prefixed">
              <span className="omt-se-prefix">fieldnote.app/</span>
              <input
                value={draftSlug}
                maxLength={32}
                spellCheck={false}
                autoComplete="off"
                aria-label="Workspace URL"
                onChange={(event) => setDraftSlug(event.target.value)}
                onBlur={commitSlug}
                onKeyDown={(event) => {
                  if (event.key === "Enter") event.currentTarget.blur()
                }}
              />
            </label>
            <button
              type="button"
              className="omt-se-icon-btn"
              aria-label="Copy workspace link"
              title="Copy link"
              onClick={() => {
                void navigator.clipboard?.writeText(`https://fieldnote.app/${slug}`).catch(() => {})
                toast({ message: "Link copied" })
              }}
            >
              <ContentCopyIcon className="omt-icon omt-icon--sm" aria-hidden="true" />
            </button>
          </Row>
          <Row
            label="Join by email domain"
            hint={
              <>
                Anyone with a verified <b className="omt-se-em">@fieldnote.io</b> email joins as a Member, no invite needed.
              </>
            }
          >
            <Switch
              checked={join}
              label="Join by email domain"
              onChange={(next) => {
                setJoin(next)
                toast({ message: next ? "Joining by email domain is on" : "Joining by email domain is off" })
              }}
            />
          </Row>
        </div>
      </Section>

      <Section title="Defaults">
        <div className="omt-se-card">
          <Row label="Currency" hint="Used for ARR, deal values and the forecast.">
            <Select
              label="Currency"
              value={currency}
              options={currencies}
              onChange={(value) => {
                setCurrency(value)
                toast({ message: `Currency set to ${value}` })
              }}
            />
          </Row>
          <Row label="Fiscal year starts in" hint="Quarters in Insights and the forecast follow this.">
            <Select
              label="Fiscal year starts in"
              value={fiscal}
              options={months}
              onChange={(value) => {
                setFiscal(value)
                toast({ message: `Fiscal year now starts in ${value}` })
              }}
            />
          </Row>
          <Row label="Time zone" hint="For reminders, the morning digest and “last touch” times.">
            <Select
              label="Time zone"
              value={zone}
              options={zones}
              onChange={(value) => {
                setZone(value)
                toast({ message: `Time zone set to ${value}` })
              }}
            />
          </Row>
          <Row label="Week starts on" hint="Calendars and weekly reports begin on this day.">
            <Segmented
              label="Week starts on"
              value={week}
              options={[
                { value: "mon", label: "Monday" },
                { value: "sun", label: "Sunday" },
              ]}
              onChange={(value) => {
                if (value === week) return
                setWeek(value)
                toast({ message: `Weeks now start on ${value === "mon" ? "Monday" : "Sunday"}` })
              }}
            />
          </Row>
        </div>
      </Section>

      <Section title="Danger zone">
        <div className="omt-se-card">
          <Row label="Export workspace data" hint="Every account, person, note and activity as CSV files.">
            <Button icon={DownloadIcon} onClick={() => toast({ message: "Preparing your export. We’ll email a link when it’s ready." })}>
              Export
            </Button>
          </Row>
          <Row label="Delete workspace" hint="Removes accounts, notes and connected apps for everyone.">
            <Button icon={DeleteIcon} tone="danger" onClick={() => setDeleting(true)}>
              Delete workspace
            </Button>
          </Row>
        </div>
      </Section>

      {deleting ? (
        <Dialog title="Delete this workspace?" onClose={closeDialog}>
          <p className="omt-se-dialog-text">
            Accounts, notes, playbooks and connected apps are removed for all <b>{workspace.members.length + workspace.pending.length} people</b>. You can
            restore the workspace for 14 days.
          </p>
          <label className="omt-se-dialog-label" htmlFor="omt-se-confirm">
            Type <b>{name}</b> to confirm
          </label>
          <input
            id="omt-se-confirm"
            className="omt-se-input omt-se-dialog-input"
            value={confirm}
            autoComplete="off"
            spellCheck={false}
            onChange={(event) => setConfirm(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter") confirmDelete()
            }}
          />
          <div className="omt-se-dialog-actions">
            <Button onClick={closeDialog}>Cancel</Button>
            <button type="button" className="omt-se-go" disabled={confirm !== name} onClick={confirmDelete}>
              Delete workspace
            </button>
          </div>
        </Dialog>
      ) : null}
    </>
  )
}
