import * as React from "react"
import {
  Bolt as BoltIcon,
  CalendarMonth as CalendarMonthIcon,
  ChatBubble as ChatBubbleIcon,
  Check as CheckIcon,
  CheckBox as CheckBoxGlyph,
  CheckCircle as CheckCircleIcon,
  Cloud as CloudIcon,
  CreditCard as CreditCardIcon,
  Description as DescriptionIcon,
  VitalSigns as TimelineGlyph,
  Edit as EditIcon,
  EventAvailable as EventAvailableIcon,
  FolderOpen as FolderOpenIcon,
  Forum as ForumIcon,
  Group as GroupIcon,
  Groups as GroupsIcon,
  Hub as HubIcon,
  Mail as MailIcon,
  Notifications as NotificationsIcon,
  Person as PersonIcon,
  Schedule as ScheduleIcon,
  SmartDisplay as SmartDisplayIcon,
  Stacks as StacksIcon,
  Tag as TagIcon,
  VideoCall as VideoCallIcon,
  Videocam as VideocamIcon,
  Work as WorkIcon,
} from "@nine-thirty-five/material-symbols-react/rounded/500"

import type { Icon } from "../parts"
import { AccountChip } from "./apps-parts"

/**
 * Apps catalogue and the per-app detail pages of Fieldnote's Apps screen.
 * Third-party marks are not copied: each app is a white tile with a generic
 * Material glyph tinted near the brand colour (`data-app` in apps.css).
 */

export type Category = "Communication" | "Email & calendar" | "Meetings" | "Data & CRM" | "Workflow"
export type Status = "connected" | "attention" | "available"

export type AppInfo = {
  id: string
  name: string
  description: string
  category: Category
  status: Status
  /** Footer line on a connected card. */
  meta?: string
  glyph: Icon
}

export const apps: AppInfo[] = [
  { id: "slack", name: "Slack", description: "Deal alerts, a morning digest and @Copilot in your channels.", category: "Communication", status: "connected", meta: "#sales · 4 channels", glyph: TagIcon },
  { id: "gmail", name: "Gmail", description: "Log every email to the right account and draft replies with Copilot.", category: "Email & calendar", status: "connected", meta: "1,204 emails synced", glyph: MailIcon },
  { id: "google-calendar", name: "Google Calendar", description: "Pre-meeting briefs 15 minutes before every customer call.", category: "Email & calendar", status: "connected", meta: "Synced 4 min ago", glyph: CalendarMonthIcon },
  { id: "zoom", name: "Zoom", description: "Record calls and add summaries and next steps to the account.", category: "Meetings", status: "connected", meta: "38 calls this month", glyph: VideocamIcon },
  { id: "linear", name: "Linear", description: "Link customer requests to issues and see their status on accounts.", category: "Workflow", status: "connected", meta: "27 linked issues", glyph: StacksIcon },
  { id: "google-drive", name: "Google Drive", description: "Attach proposals and contracts to deals automatically.", category: "Workflow", status: "attention", meta: "Access expired 2 days ago", glyph: FolderOpenIcon },
  { id: "google-meet", name: "Google Meet", description: "Join, record and summarize Meet calls without a bot.", category: "Meetings", status: "available", glyph: VideoCallIcon },
  { id: "microsoft-teams", name: "Microsoft Teams", description: "Get deal alerts and ask Copilot from any Teams channel.", category: "Communication", status: "available", glyph: GroupsIcon },
  { id: "intercom", name: "Intercom", description: "See open conversations and CSAT next to every account.", category: "Communication", status: "available", glyph: ForumIcon },
  { id: "calendly", name: "Calendly", description: "Create meetings and contacts when a prospect books time.", category: "Email & calendar", status: "available", glyph: EventAvailableIcon },
  { id: "loom", name: "Loom", description: "Track who watched your videos and for how long.", category: "Meetings", status: "available", glyph: SmartDisplayIcon },
  { id: "hubspot", name: "HubSpot", description: "Import companies, contacts and deals in one go.", category: "Data & CRM", status: "available", glyph: HubIcon },
  { id: "salesforce", name: "Salesforce", description: "Two-way sync of accounts, opportunities and activity.", category: "Data & CRM", status: "available", glyph: CloudIcon },
  { id: "stripe", name: "Stripe", description: "Show MRR, plan and unpaid invoices on every account.", category: "Data & CRM", status: "available", glyph: CreditCardIcon },
  { id: "linkedin", name: "LinkedIn", description: "Enrich people with titles and get alerts on job changes.", category: "Data & CRM", status: "available", glyph: WorkIcon },
  { id: "notion", name: "Notion", description: "Turn account notes and briefs into shared Notion pages.", category: "Workflow", status: "available", glyph: DescriptionIcon },
  { id: "zapier", name: "Zapier", description: "Trigger 6,000+ apps when deals move between stages.", category: "Workflow", status: "available", glyph: BoltIcon },
]

/** Category pills (Workflow apps only show under All). */
export const pillCategories: Category[] = ["Communication", "Email & calendar", "Meetings", "Data & CRM"]

/** What the connect dialog promises, by category. */
export const permissions: Record<Category, string[]> = {
  Communication: ["Post messages to channels you choose", "Read messages where @Copilot is mentioned", "See channel names and members"],
  "Email & calendar": ["Read email or event metadata with your accounts", "Create drafts on your behalf", "See contact names and titles"],
  Meetings: ["Read recordings and transcripts you own", "Add summaries to account timelines", "See meeting guests"],
  "Data & CRM": ["Read companies, contacts and deals", "Write activity back to matching records", "Run a one-time import"],
  Workflow: ["Read items you share with Fieldnote", "Create items from accounts and notes", "See workspace members"],
}

/** The middle step of the connect progress, by category. */
export const importStep: Record<Category, string> = {
  Communication: "Reading 12 channels",
  "Email & calendar": "Reading 90 days of activity",
  Meetings: "Importing 46 recordings",
  "Data & CRM": "Importing 1,284 records",
  Workflow: "Indexing 312 items",
}

/* ---------- Detail pages ---------- */

export type Task = { title: string; description: string; tag: string; icon: Icon; prompt: string }
export type Stat = { value: string; label: string; note: string }
export type Flow = { from: string; to: string; note: string; icon: Icon }

/** Inline account chip inside rich preview text. */
function AccountRef({ slug }: { slug: string }) {
  return <AccountChip slug={slug} tone="inline" />
}

export type Chip =
  | { kind: "logged"; account: string }
  | { kind: "note"; icon: Icon; text: string }

export type Message = {
  /** Fieldnote's own bot post, or an item from the app. */
  from: "fieldnote" | "app"
  title: string
  tag?: "App" | "Copilot"
  time: string
  body: React.ReactNode
  bullets?: React.ReactNode[]
  card?: { account: string; sub: string; dot: "won" | "risk" | "negotiation" }
  chips?: Chip[]
  actions?: string[]
}

export type PreviewTab = {
  label: string
  channel: { icon: Icon; label: string; large?: boolean }
  aside: string
  message: Message
}

export type Setting = {
  title: string
  description: string
  control:
    | { kind: "toggle"; on: boolean }
    | { kind: "select"; value: string }
    | { kind: "segment"; options: string[]; value: string }
    | { kind: "chips"; items: string[]; icon?: Icon }
}

export type Activity = { text: string; account?: string; time: string }

export type Detail = {
  /** Middle item of the meta line. */
  handle: React.ReactNode
  tasks: Task[]
  stats: Stat[]
  flows: Flow[]
  quiet: string[]
  preview: PreviewTab[]
  settings: { title: string; description?: string; rows: Setting[] }
  activity: Activity[]
}

const genericTasks = (name: string): Task[] => [
  { title: "Weekly summary", description: `What ${name} logged across your accounts this week.`, tag: "This week", icon: DescriptionIcon, prompt: `Summarize what ${name} logged this week` },
  { title: "Find gaps", description: `Accounts with no ${name} activity yet.`, tag: "All accounts", icon: GroupIcon, prompt: `Which accounts have no ${name} activity yet?` },
  { title: "Next steps", description: `Turn recent ${name} activity into tasks.`, tag: "Tasks", icon: CheckCircleIcon, prompt: `Turn recent ${name} activity into tasks` },
]

/** The default page every app gets (Zoom, Linear, Google Drive, newly connected apps). */
export function genericDetail(name: string): Detail {
  return {
    handle: "tom@fieldnote.app",
    tasks: genericTasks(name),
    stats: [
      { value: "124", label: "items synced", note: "this month" },
      { value: "9", label: "Copilot actions", note: "this week" },
      { value: "7", label: "accounts linked", note: "of 12" },
      { value: "0", label: "errors", note: "since Nov 3" },
    ],
    flows: [
      { from: `${name} activity`, to: "Account timeline", note: "Matched to people", icon: DescriptionIcon },
      { from: "Copilot requests", to: `${name}, on your behalf`, note: "Only when you ask", icon: BoltIcon },
    ],
    quiet: ["clerk", "raycast", "arc", "figma", "supabase"],
    preview: [genericPreview(name)],
    settings: {
      title: "Settings",
      rows: [
        { title: "Log activity to accounts", description: `Match ${name} activity to accounts and people.`, control: { kind: "toggle", on: true } },
        { title: `Let Copilot use ${name}`, description: `Copilot can read and act in ${name} when you ask.`, control: { kind: "toggle", on: true } },
        { title: "Notify account owner", description: "Ping the owner in Slack when something new arrives.", control: { kind: "toggle", on: false } },
      ],
    },
    activity: [{ text: "Synced 24 records", account: "cursor", time: "22 min ago" }],
  }
}

/** The preview a not-yet-connected app shows (and the generic detail's only tab). */
export function genericPreview(name: string): PreviewTab {
  return {
    label: "Account timeline",
    channel: { icon: TimelineGlyph, label: "Account timeline", large: true },
    aside: "Preview",
    message: {
      from: "app",
      title: `New from ${name}`,
      time: "Just now",
      body: `Activity from ${name} lands on the matching account, and Copilot can use it in answers.`,
      chips: [{ kind: "logged", account: "cursor" }],
    },
  }
}

const details: Record<string, Detail> = {
  slack: {
    handle: (
      <>
        <code>@fieldnote</code> bot
      </>
    ),
    tasks: [
      { title: "Morning digest", description: "Pipeline changes and today’s calls, posted to #sales.", tag: "#sales", icon: DescriptionIcon, prompt: "Post the morning digest to #sales now" },
      { title: "Find stalled threads", description: "Deals in #deals-linear with no reply for 3+ days.", tag: "#deals-linear", icon: ScheduleIcon, prompt: "Find stalled threads in #deals-linear" },
      { title: "Wins recap", description: "This week’s closed won deals, with ARR and owners.", tag: "#wins", icon: CheckCircleIcon, prompt: "Post this week’s wins recap to #wins" },
    ],
    stats: [
      { value: "42", label: "posts this week", note: "+8 vs last week" },
      { value: "17", label: "Copilot threads", note: "answered in 4 min" },
      { value: "6", label: "wins celebrated", note: "this month" },
      { value: "0", label: "failed posts", note: "since Nov 3" },
    ],
    flows: [
      { from: "#wins", to: "Closed won deals", note: "ARR, owner and a confetti emoji", icon: TagIcon },
      { from: "#sales", to: "Risk alerts + morning digest", note: "Weekdays at 8:00", icon: TagIcon },
      { from: "@Copilot mentions", to: "Answers in thread", note: "Reads the account first", icon: ChatBubbleIcon },
    ],
    quiet: ["clerk", "raycast", "arc"],
    preview: [
      {
        label: "Deal won",
        channel: { icon: TagIcon, label: "wins" },
        aside: "Slack · preview",
        message: {
          from: "fieldnote",
          title: "Fieldnote",
          tag: "App",
          time: "9:41",
          body: (
            <>
              <b>Perplexity</b> moved to <b>Closed won</b> — <b>$120k</b> ARR. Closed by Tom Becker after 87 days.
            </>
          ),
          card: { account: "perplexity", sub: "Closed won · $120k · 4 stakeholders", dot: "won" },
          actions: ["Open in Fieldnote", "Ask Copilot"],
        },
      },
      {
        label: "At risk",
        channel: { icon: TagIcon, label: "sales" },
        aside: "Slack · preview",
        message: {
          from: "fieldnote",
          title: "Fieldnote",
          tag: "App",
          time: "9:41",
          body: (
            <>
              <b>Arc</b> has gone quiet for 14 days. Kuba, want me to draft a check-in?
            </>
          ),
          card: { account: "arc", sub: "Qualified · $12k · last touch 2 weeks ago", dot: "risk" },
          actions: ["Draft check-in", "Snooze 7 days"],
        },
      },
      {
        label: "Digest",
        channel: { icon: TagIcon, label: "sales" },
        aside: "Slack · preview",
        message: {
          from: "fieldnote",
          title: "Fieldnote",
          tag: "App",
          time: "9:41",
          body: (
            <>
              <b>Good morning.</b> Your pipeline for Tue, Nov 24:
            </>
          ),
          bullets: [
            <>
              <AccountRef slug="cursor" /> moved to Negotiation · $96k
            </>,
            <>
              <AccountRef slug="supabase" /> moved to Proposal · $72k
            </>,
            "3 customer meetings today, first at 10:00",
            <>
              Weighted pipeline <b>$612k</b>, up 4% this week
            </>,
          ],
          actions: ["Open pipeline"],
        },
      },
      {
        label: "Stage moved",
        channel: { icon: TagIcon, label: "sales" },
        aside: "Slack · preview",
        message: {
          from: "fieldnote",
          title: "Fieldnote",
          tag: "App",
          time: "9:41",
          body: (
            <>
              <b>Cursor</b> moved from Proposal to <b>Negotiation</b> · $96k
            </>
          ),
          card: { account: "cursor", sub: "Next step: pricing review on Thu", dot: "negotiation" },
          actions: ["Open in Fieldnote"],
        },
      },
    ],
    settings: {
      title: "Notifications",
      description: "Choose where Fieldnote posts and what it posts about.",
      rows: [
        { title: "Alerts channel", description: "Deal alerts, approvals and the morning digest post here.", control: { kind: "select", value: "sales" } },
        { title: "Chat channels", description: "Tag @Copilot in these channels and it answers in a thread.", control: { kind: "chips", items: ["sales", "wins", "deals-linear", "revops"], icon: TagIcon } },
        { title: "Deal moved stage", description: "Post when a deal moves forward or back.", control: { kind: "toggle", on: true } },
        { title: "Deal won", description: "Celebrate in #wins with ARR and who closed it.", control: { kind: "toggle", on: true } },
        { title: "Deal at risk", description: "Warn the owner when a deal goes quiet for 7 days.", control: { kind: "toggle", on: true } },
        { title: "Morning digest", description: "Weekdays at 8:00 — pipeline changes and today’s meetings.", control: { kind: "toggle", on: true } },
        { title: "Every new account", description: "Post each account added to Fieldnote. Can get noisy.", control: { kind: "toggle", on: false } },
      ],
    },
    activity: [
      { text: "Posted the morning digest to #sales", time: "Today, 8:00" },
      { text: "Celebrated a win in #wins", account: "perplexity", time: "Yesterday" },
      { text: "@Copilot answered Ola in #deals-linear", account: "linear", time: "2 days ago" },
      { text: "Warned Kuba about a quiet deal", account: "arc", time: "3 days ago" },
    ],
  },
  gmail: {
    handle: "tom@fieldnote.app",
    tasks: [
      { title: "Follow-up drafts", description: "A draft for every customer thread that went quiet.", tag: "Drafts", icon: MailIcon, prompt: "Draft follow-ups for quiet customer threads" },
      { title: "Thread summary", description: "Your last thread with Cursor in five bullets.", tag: "Cursor", icon: DescriptionIcon, prompt: "Summarize my last thread with Cursor in five bullets" },
      { title: "Log stray emails", description: "Match unlogged emails to the right accounts.", tag: "6 emails", icon: GroupIcon, prompt: "Match my unlogged emails to the right accounts" },
    ],
    stats: [
      { value: "318", label: "emails logged", note: "this month" },
      { value: "24", label: "drafts written", note: "9 sent as-is" },
      { value: "11", label: "people updated", note: "from signatures" },
      { value: "3", label: "quiet threads", note: "need a follow-up" },
    ],
    flows: [
      { from: "Customer emails", to: "Account timeline", note: "Matched by domain", icon: MailIcon },
      { from: "Email signatures", to: "People · title & phone", note: "Only when it changed", icon: PersonIcon },
      { from: "Copilot replies", to: "Your Gmail drafts", note: "Never sent without you", icon: EditIcon },
    ],
    quiet: ["arc"],
    preview: [
      {
        label: "Logged email",
        channel: { icon: MailIcon, label: "Cursor" },
        aside: "Account timeline · preview",
        message: {
          from: "app",
          title: "Re: Pricing for 120 seats",
          time: "10:12",
          body: "Hannah Price → Tom Becker · “Thanks — legal is fine with the DPA. Can we lock the annual price before Friday?”",
          chips: [
            { kind: "logged", account: "cursor" },
            { kind: "note", icon: PersonIcon, text: "Title updated: Head of Procurement" },
          ],
        },
      },
      {
        label: "Copilot draft",
        channel: { icon: EditIcon, label: "Gmail drafts" },
        aside: "Preview",
        message: {
          from: "app",
          title: "Draft · Re: Pricing for 120 seats",
          tag: "Copilot",
          time: "",
          body: "Hi Hannah — great news on the DPA. I can hold the annual price of $96k until Friday if we sign by then. Want me to send the order form today?",
          chips: [{ kind: "note", icon: BoltIcon, text: "Based on 3 calls and the last proposal" }],
        },
      },
    ],
    settings: {
      title: "Email sync",
      description: "Only emails with people at your accounts are logged.",
      rows: [
        { title: "What to sync", description: "Log emails with known accounts only, or everything.", control: { kind: "segment", options: ["Accounts only", "All email"], value: "Accounts only" } },
        { title: "Log emails to accounts", description: "Match sender and recipients to people in Fieldnote.", control: { kind: "toggle", on: true } },
        { title: "Update people from signatures", description: "Pick up new titles and phone numbers.", control: { kind: "toggle", on: true } },
        { title: "Draft replies with Copilot", description: "Suggested replies appear in Gmail drafts.", control: { kind: "toggle", on: true } },
        { title: "Track opens", description: "Show when a prospect opens your email.", control: { kind: "toggle", on: false } },
        { title: "Never sync", description: "Emails from these domains or senders are skipped.", control: { kind: "chips", items: ["gmail.com", "notion.so", "calendar-notification"] } },
      ],
    },
    activity: [
      { text: "Logged 18 emails", account: "cursor", time: "12 min ago" },
      { text: "Updated Hannah Price’s title", account: "cursor", time: "1 h ago" },
      { text: "Drafted a reply to procurement", account: "linear", time: "Yesterday" },
      { text: "Logged 6 emails", account: "supabase", time: "Yesterday" },
    ],
  },
  "google-calendar": {
    handle: "2 calendars",
    tasks: [
      { title: "Brief tomorrow", description: "One page per customer call on tomorrow’s calendar.", tag: "3 calls", icon: DescriptionIcon, prompt: "Brief me on tomorrow’s customer calls" },
      { title: "Who we haven’t met", description: "Open accounts with no meeting this quarter.", tag: "This quarter", icon: GroupIcon, prompt: "Which open accounts have we not met this quarter?" },
      { title: "Demo prep", description: "Agenda, attendees and risks for the Figma demo.", tag: "Figma", icon: CheckCircleIcon, prompt: "Prep the Figma demo: agenda, attendees and risks" },
    ],
    stats: [
      { value: "46", label: "meetings logged", note: "this quarter" },
      { value: "19", label: "briefs sent", note: "15 min before" },
      { value: "12", label: "prep tasks", note: "created" },
      { value: "4", label: "skipped", note: "internal only" },
    ],
    flows: [
      { from: "Customer meetings", to: "Account timeline", note: "Title and guests only", icon: CalendarMonthIcon },
      { from: "Upcoming calls", to: "Brief in your Slack DM", note: "15 min before", icon: NotificationsIcon },
      { from: "Demos tomorrow", to: "Prep task for the owner", note: "Due 9:00 the day before", icon: CheckIcon },
    ],
    quiet: ["raycast", "arc"],
    preview: [
      {
        label: "Pre-meeting brief",
        channel: { icon: NotificationsIcon, label: "Slack DM" },
        aside: "15 min before · preview",
        message: {
          from: "fieldnote",
          title: "Fieldnote",
          tag: "App",
          time: "9:45",
          body: (
            <>
              <b>In 15 min:</b> <AccountRef slug="cursor" /> pricing review with Hannah Price and Leo Grant.
            </>
          ),
          bullets: [
            "Last call: legal approved the DPA, price is the open question",
            "They compared us with HubSpot last week",
            "Ask: who signs, and is Friday realistic?",
          ],
          actions: ["Open brief", "Join Zoom"],
        },
      },
      {
        label: "Logged meeting",
        channel: { icon: CalendarMonthIcon, label: "Linear" },
        aside: "Account timeline · preview",
        message: {
          from: "app",
          title: "Linear · weekly sync",
          time: "Yesterday",
          body: "45 min · Ola Nowak, Jonas Weber, Mia Chen",
          chips: [
            { kind: "logged", account: "linear" },
            { kind: "note", icon: CheckBoxGlyph, text: "Prep task created" },
          ],
        },
      },
    ],
    settings: {
      title: "Meetings",
      description: "Fieldnote reads event titles and guests — never descriptions or attachments.",
      rows: [
        { title: "Pre-meeting brief", description: "A Copilot brief in Slack 15 minutes before each customer call.", control: { kind: "toggle", on: true } },
        { title: "Log meetings to accounts", description: "Create a meeting on the account when a guest matches.", control: { kind: "toggle", on: true } },
        { title: "Prep tasks", description: "Add a “prepare for call” task the day before.", control: { kind: "toggle", on: true } },
        { title: "Include internal meetings", description: "Also log meetings with only your team.", control: { kind: "toggle", on: false } },
        { title: "Calendars", description: "Events from these calendars are synced.", control: { kind: "chips", items: ["tom@fieldnote.app", "Sales team"], icon: CalendarMonthIcon } },
      ],
    },
    activity: [
      { text: "Sent a pre-meeting brief", account: "cursor", time: "Today, 9:45" },
      { text: "Logged the weekly sync", account: "linear", time: "Yesterday" },
      { text: "Added a prep task for the demo", account: "figma", time: "Yesterday" },
      { text: "Skipped 4 internal meetings", time: "2 days ago" },
    ],
  },
}

export function detailFor(app: AppInfo): Detail {
  return details[app.id] ?? genericDetail(app.name)
}
