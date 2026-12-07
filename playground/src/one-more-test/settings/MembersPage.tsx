import {
  ContentCopy as ContentCopyIcon,
  Delete as DeleteIcon,
  KeyboardArrowDown as KeyboardArrowDownIcon,
  Mail as MailIcon,
  MoreHoriz as MoreHorizIcon,
  Search as SearchIcon,
  Send as SendIcon,
} from "@nine-thirty-five/material-symbols-react/rounded/500"
import * as React from "react"

import { Button, Meter, MenuItem, PageHead, Popover, Section, Segmented, Select, useToast } from "./kit"
import { EMAIL, type Invite, type Role, plural, roles } from "./settings-data"
import type { Workspace } from "./SettingsView"

const roleOptions = roles.map((role) => ({ value: role.value, hint: role.hint }))

function RoleMenu({ value, name, onChange }: { value: Role; name: string; onChange: (role: Role) => void }) {
  return (
    <Popover
      label={`Role for ${name}`}
      wide
      renderTrigger={({ ref, open, onClick, ...aria }) => (
        <button ref={ref} type="button" className="omt-se-role" aria-label={`Role for ${name}: ${value}`} onClick={onClick} {...aria}>
          {value}
          <KeyboardArrowDownIcon className="omt-icon omt-icon--sm omt-se-chevron" data-open={open ? "" : undefined} aria-hidden="true" />
        </button>
      )}
    >
      {(close) =>
        roleOptions.map((option) => (
          <MenuItem
            key={option.value}
            label={option.value}
            hint={option.hint}
            checked={option.value === value}
            onSelect={() => {
              close()
              if (option.value !== value) onChange(option.value as Role)
            }}
          />
        ))
      }
    </Popover>
  )
}

/** Settings · Members: seats, invites, and the Members / Pending table. */
export function MembersPage({ workspace, billingHref }: { workspace: Workspace; billingHref: string }) {
  const toast = useToast()
  const { members, setMembers, pending, setPending, seats } = workspace
  const [show, setShow] = React.useState<"members" | "pending">("members")
  const [search, setSearch] = React.useState("")
  const [draft, setDraft] = React.useState("")
  const [inviteRole, setInviteRole] = React.useState<Role>("Member")
  const [resent, setResent] = React.useState<string[]>([])
  const input = React.useRef<HTMLInputElement>(null)

  const taken = members.length + pending.length
  const free = Math.max(0, seats - taken)
  const tokens = draft.split(/[\s,;]+/).filter(Boolean)
  const valid = tokens.length > 0 && tokens.every((token) => EMAIL.test(token))
  const over = valid ? tokens.length - free : 0
  const canSend = valid && over <= 0

  const send = (event: React.FormEvent) => {
    event.preventDefault()
    if (!canSend) return
    const sent: Invite[] = tokens.map((email, index) => ({ id: `n${Date.now()}${index}`, email, role: inviteRole, sent: "Invited just now by Maja" }))
    const before = pending
    setPending([...sent, ...pending])
    setDraft("")
    setShow("pending")
    setSearch("")
    toast({
      message: (
        <>
          {sent.length === 1 ? "Invite sent to " : `${sent.length} invites sent to `}
          <b>{sent.length === 1 ? sent[0].email : sent.map((item) => item.email).join(", ")}</b>
        </>
      ),
      undo: () => setPending(before),
    })
    input.current?.focus()
  }

  const needle = search.trim().toLowerCase()
  const shownMembers = members.filter((person) => !needle || `${person.name} ${person.email}`.toLowerCase().includes(needle))
  const shownPending = pending.filter((invite) => !needle || invite.email.toLowerCase().includes(needle))

  return (
    <>
      <PageHead title="Members" sub="Invite teammates and choose what each of them can do.">
        <div className="omt-se-seats">
          <span>
            <b>{taken}</b> of {seats} seats
          </span>
          <Meter pct={(taken / seats) * 100} size="sm" />
          <a className="omt-se-link" href={billingHref}>
            Add seats
          </a>
        </div>
      </PageHead>

      <Section>
        <div className="omt-se-card omt-se-invite">
          <b className="omt-se-invite-title">Invite people</b>
          <p className="omt-se-invite-hint">They’ll get an email with a link to join Fieldnote.</p>
          <form className="omt-se-invite-form" noValidate onSubmit={send}>
            <input
              ref={input}
              className="omt-se-input omt-se-invite-input"
              type="text"
              value={draft}
              placeholder="name@company.com, add several with commas"
              aria-label="Email addresses to invite"
              autoComplete="off"
              spellCheck={false}
              onChange={(event) => setDraft(event.target.value)}
            />
            <Select label="Role for new people" value={inviteRole} options={roleOptions} onChange={(value) => setInviteRole(value as Role)} />
            <Button type="submit" tone="primary" icon={SendIcon} disabled={!canSend}>
              Send invite
            </Button>
          </form>
          {valid ? (
            over > 0 ? (
              <p className="omt-se-invite-msg" data-tone="danger" aria-live="polite">
                {`That needs ${plural(over, "more seat", "more seats")}. `}
                <a className="omt-se-link" href={billingHref}>
                  Add seats
                </a>
              </p>
            ) : (
              <p className="omt-se-invite-msg" aria-live="polite">
                {plural(tokens.length, "invite")} · {plural(free - tokens.length, "seat")} left after this
              </p>
            )
          ) : null}
        </div>
      </Section>

      <Section
        tools={
          <>
            <Segmented
              label="Show"
              value={show}
              options={[
                {
                  value: "members",
                  label: (
                    <>
                      Members <em className="omt-se-count">{members.length}</em>
                    </>
                  ),
                },
                {
                  value: "pending",
                  label: (
                    <>
                      Pending <em className="omt-se-count">{pending.length}</em>
                    </>
                  ),
                },
              ]}
              onChange={setShow}
            />
            <label className="omt-se-search">
              <SearchIcon className="omt-icon omt-icon--sm" aria-hidden="true" />
              <input
                type="text"
                value={search}
                placeholder="Search by name or email"
                aria-label="Search members"
                autoComplete="off"
                spellCheck={false}
                onChange={(event) => setSearch(event.target.value)}
              />
            </label>
          </>
        }
      >
        <div className="omt-se-card omt-se-table" data-kind="members" role="table" aria-label={show === "members" ? "Members" : "Pending invites"}>
          <div className="omt-se-tr omt-se-th" role="row">
            <span role="columnheader">{show === "members" ? "Name" : "Email"}</span>
            <span role="columnheader">Role</span>
            <span role="columnheader">{show === "members" ? "Last active" : ""}</span>
            <span role="columnheader" />
          </div>
          {show === "members"
            ? shownMembers.map((person) => (
                <div className="omt-se-tr" role="row" key={person.id}>
                  <span className="omt-se-who" role="cell">
                    <span className="omt-se-av" data-tone={person.tone} aria-hidden="true">
                      {person.initials}
                    </span>
                    <span className="omt-se-who-text">
                      <b className="omt-se-who-name">
                        {person.name}
                        {person.you ? <em className="omt-se-you">You</em> : null}
                      </b>
                      <span className="omt-se-who-mail">{person.email}</span>
                    </span>
                  </span>
                  <span role="cell">
                    {person.role === "Owner" ? (
                      <span className="omt-se-owner">Owner</span>
                    ) : (
                      <RoleMenu
                        value={person.role}
                        name={person.name}
                        onChange={(role) => {
                          const before = members
                          setMembers(members.map((item) => (item.id === person.id ? { ...item, role } : item)))
                          toast({ message: `${person.name} is now a ${role}`, undo: () => setMembers(before) })
                        }}
                      />
                    )}
                  </span>
                  <span className="omt-se-dim" role="cell">
                    {person.active}
                  </span>
                  <span role="cell">
                    {person.you ? null : (
                      <Popover
                        label={`More actions for ${person.name}`}
                        renderTrigger={({ ref, onClick, ...aria }) => (
                          <button ref={ref} type="button" className="omt-se-icon-btn" aria-label={`More actions for ${person.name}`} onClick={onClick} {...aria}>
                            <MoreHorizIcon className="omt-icon" aria-hidden="true" />
                          </button>
                        )}
                      >
                        {(close) => (
                          <>
                            <MenuItem
                              icon={ContentCopyIcon}
                              label="Copy email"
                              onSelect={() => {
                                close()
                                void navigator.clipboard?.writeText(person.email).catch(() => {})
                                toast({ message: `Copied ${person.email}` })
                              }}
                            />
                            <div className="omt-se-sep" role="separator" />
                            <MenuItem
                              icon={DeleteIcon}
                              tone="danger"
                              label="Remove from workspace"
                              onSelect={() => {
                                close()
                                const before = members
                                setMembers(members.filter((item) => item.id !== person.id))
                                toast({
                                  message: (
                                    <>
                                      Removed <b>{person.name}</b> from {workspace.name}
                                    </>
                                  ),
                                  undo: () => setMembers(before),
                                })
                              }}
                            />
                          </>
                        )}
                      </Popover>
                    )}
                  </span>
                </div>
              ))
            : shownPending.map((invite) => (
                <div className="omt-se-tr" role="row" key={invite.id}>
                  <span className="omt-se-who" role="cell">
                    <span className="omt-se-av" data-tone="pending" aria-hidden="true">
                      <MailIcon className="omt-icon omt-icon--sm" />
                    </span>
                    <span className="omt-se-who-text">
                      <b className="omt-se-who-name">{invite.email}</b>
                      <span className="omt-se-who-mail">{invite.sent}</span>
                    </span>
                  </span>
                  <span role="cell">
                    <RoleMenu
                      value={invite.role}
                      name={invite.email}
                      onChange={(role) => setPending(pending.map((item) => (item.id === invite.id ? { ...item, role } : item)))}
                    />
                  </span>
                  <span className="omt-se-pending-actions" role="cell">
                    <button
                      type="button"
                      className="omt-se-link"
                      disabled={resent.includes(invite.id)}
                      onClick={() => {
                        setResent([...resent, invite.id])
                        setPending(pending.map((item) => (item.id === invite.id ? { ...item, sent: "Invited just now by Maja" } : item)))
                        toast({ message: `Invite resent to ${invite.email}` })
                      }}
                    >
                      {resent.includes(invite.id) ? "Sent" : "Resend"}
                    </button>
                    <button
                      type="button"
                      className="omt-se-link"
                      data-tone="danger"
                      onClick={() => {
                        const before = pending
                        setPending(pending.filter((item) => item.id !== invite.id))
                        toast({ message: `Invite to ${invite.email} revoked`, undo: () => setPending(before) })
                      }}
                    >
                      Revoke
                    </button>
                  </span>
                </div>
              ))}
          {(show === "members" ? shownMembers : shownPending).length === 0 ? (
            <p className="omt-se-empty">{needle ? `No one matches “${search.trim()}”` : "No pending invites"}</p>
          ) : null}
        </div>
      </Section>
    </>
  )
}
