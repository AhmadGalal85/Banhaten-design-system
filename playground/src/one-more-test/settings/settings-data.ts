/** Copy and records for the Settings screens, as the reference shows them. */

export type Role = "Admin" | "Member" | "Viewer"
export type Tone = "amber" | "blue" | "green" | "purple"

export type Person = {
  id: string
  initials: string
  name: string
  email: string
  tone: Tone
  role: Role | "Owner"
  active: string
  you?: boolean
}

export type Invite = { id: string; email: string; role: Role; sent: string }

export type Device = { id: string; name: string; where: string; kind: "desktop" | "phone"; current?: boolean }

export type Invoice = { date: string; text: string; amount: string }

export const roles: { value: Role; hint: string }[] = [
  { value: "Admin", hint: "Manage members, billing and connected apps" },
  { value: "Member", hint: "Work every account, run playbooks and use Copilot" },
  { value: "Viewer", hint: "Read pipelines and reports, no edits" },
]

export const people: Person[] = [
  { id: "mo", initials: "MO", name: "Maja Ostrowska", email: "maja@fieldnote.io", tone: "amber", role: "Owner", active: "Active now", you: true },
  { id: "tb", initials: "TB", name: "Tom Becker", email: "tom@fieldnote.io", tone: "blue", role: "Admin", active: "2 h ago" },
  { id: "on", initials: "ON", name: "Ola Nowak", email: "ola@fieldnote.io", tone: "green", role: "Member", active: "Today" },
  { id: "kl", initials: "KL", name: "Kuba Lis", email: "kuba@fieldnote.io", tone: "purple", role: "Member", active: "Yesterday" },
  { id: "lh", initials: "LH", name: "Lena Hartmann", email: "lena@fieldnote.io", tone: "amber", role: "Member", active: "3 days ago" },
  { id: "rs", initials: "RS", name: "Rui Santos", email: "rui@fieldnote.io", tone: "blue", role: "Viewer", active: "Last week" },
]

export const invites: Invite[] = [
  { id: "i1", email: "jan.zielinski@fieldnote.io", role: "Member", sent: "Invited 2 days ago by Maja" },
  { id: "i2", email: "finance@fieldnote.io", role: "Viewer", sent: "Invited 5 h ago by Tom" },
]

export const devices: Device[] = [
  { id: "s1", name: "Chrome on macOS", where: "Warsaw, PL", kind: "desktop", current: true },
  { id: "s2", name: "Fieldnote for iPhone", where: "Warsaw, PL · Active 2 h ago", kind: "phone" },
  { id: "s3", name: "Fieldnote for Mac", where: "Kraków, PL · Active yesterday", kind: "desktop" },
  { id: "s4", name: "Firefox on Windows", where: "Berlin, DE · Active Nov 18", kind: "desktop" },
]

export const invoices: Invoice[] = [
  { date: "Nov 1, 2026", text: "Enrichment top-up · 1,000 accounts", amount: "$90" },
  { date: "Sep 12, 2026", text: "2 extra seats, prorated", amount: "$382" },
  { date: "Aug 3, 2026", text: "Enrichment top-up · 1,000 accounts", amount: "$90" },
  { date: "Feb 1, 2026", text: "Growth · 8 seats, billed yearly", amount: "$4,704" },
  { date: "Feb 1, 2025", text: "Starter · 5 seats, billed yearly", amount: "$1,140" },
]

export type Option = { value: string; hint?: string }

export const currencies: Option[] = [
  { value: "USD", hint: "US dollar" },
  { value: "EUR", hint: "Euro" },
  { value: "GBP", hint: "British pound" },
  { value: "PLN", hint: "Polish złoty" },
]

export const months: Option[] = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
].map((value) => ({ value }))

export const zones: Option[] = [
  { value: "Warsaw", hint: "GMT+1" },
  { value: "London", hint: "GMT+0" },
  { value: "New York", hint: "GMT−5" },
  { value: "San Francisco", hint: "GMT−8" },
]

export const PRICE = 49
export const EMAIL = /^[^\s@,]+@[^\s@,]+\.[^\s@,]+$/

export const plural = (count: number, one: string, many = `${one}s`) => `${count} ${count === 1 ? one : many}`
export const money = (value: number) => `$${value.toLocaleString("en-US")}`
