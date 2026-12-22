import * as React from "react"
import {
  Add as AddIcon,
  ArrowBack as ArrowBackIcon,
  ArrowUpward as ArrowUpwardIcon,
  CheckCircle as CheckCircleIcon,
  Checklist as ChecklistIcon,
  ChevronLeft as ChevronLeftIcon,
  ChevronRight as ChevronRightIcon,
  Circle as CircleIcon,
  Contrast as ContrastIcon,
  Event as EventIcon,
  Group as GroupIcon,
  PersonAdd as PersonAddIcon,
  RadioButtonChecked as RadioButtonCheckedIcon,
  UnfoldMore as UnfoldMoreIcon,
  VitalSigns as VitalSignsIcon,
} from "@nine-thirty-five/material-symbols-react/sharp/500"
import {
  CheckCircle as CheckCircleFilledIcon,
  Sell as SellFilledIcon,
} from "@nine-thirty-five/material-symbols-react/sharp/500/filled"

import { Avatar, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { TabsList, TabsRoot, TabsTrigger } from "@/components/ui/tabs"
import { ChatBubble } from "@/components/ui/chat-bubble"
import { CompanyLogo } from "@/components/ui/company-logo"
import { Divider } from "@/components/ui/divider"
import { Breadcrumbs } from "@/components/ui/expanded/Breadcrumbs"
import { Tag } from "@/components/ui/tag"
import { castPortrait } from "@/lib/portraits"

import { GoogleMark } from "../../shared/google-mark"
import { blockClass } from "../../shared/block"

export const meta = {
  summary:
    "A deal copilot: today's tasks on the left, a chat that lists open next steps and drafts a follow-up, and the deal's plan, people and activity on the right.",
  components: [
    "Button",
    "Badge",
    "Company logo",
    "Chat bubble",
    "Divider",
    "Breadcrumbs",
    "Tag",
    "Avatar",
  ],
}

type LogoName = React.ComponentProps<typeof CompanyLogo>["logo"]
type TaskState = "done" | "now" | "todo"

const taskGroups: { label: string; tasks: { label: string; logo: LogoName; state: TaskState }[] }[] = [
  {
    label: "Now",
    tasks: [
      { label: "Complete security questionnaire", logo: "logo01", state: "done" },
      { label: "Follow up on new pricing", logo: "logo02", state: "done" },
      { label: "FUP with Leo", logo: "logo01", state: "now" },
    ],
  },
  {
    label: "Next",
    tasks: [
      { label: "Next step update for Contra", logo: "logo08", state: "todo" },
      { label: "Revenue assistant", logo: "logo07", state: "todo" },
    ],
  },
  {
    label: "Later this week",
    tasks: [
      { label: "Reply to expanding pilot to EMEA", logo: "logo05", state: "todo" },
      { label: "Triage inbound from website", logo: "logo10", state: "todo" },
    ],
  },
]

const nextSteps: { company: string; logo: LogoName; text: string }[] = [
  {
    company: "Forerunner",
    logo: "logo01",
    text: "Send Maya the current vs. proposed plan comparison, including the pricing increase, added automation capacity, advanced reporting and priority support.",
  },
  { company: "Forerunner", logo: "logo01", text: "Follow up with Maya on Tuesday" },
  {
    company: "Monograph",
    logo: "logo02",
    text: "Finalize the renewal before August 15 to avoid any interruption to the account or existing workflows",
  },
]

const planChecks = [
  { label: "Complete security questionnaire", when: "1w ago", done: true },
  { label: "FUP with Leo", when: "Due tomorrow", done: false },
  { label: "Contract review call", when: "not set", done: false },
]

const people = [
  { name: "Salma Tarek", portrait: "Salma", role: "COO · Champion" },
  { name: "Naguib Samir", portrait: "Naguib", role: "SDR · Decision maker" },
]

const discord = new URL("../../../../lib/brands/discord.svg", import.meta.url).href
const linkedIn = new URL("../../../../lib/brands/linkedin.svg", import.meta.url).href
const slack = new URL("../../../../lib/brands/slack.svg", import.meta.url).href

const activity = [
  { icon: <GroupIcon />, label: "Malek set the size to 51–250", when: "17h" },
  { icon: <img alt="" src={slack} className="size-4 object-contain" />, label: "Slack channel #forerunner-sync linked", when: "8d" },
  { icon: <GroupIcon />, label: "Malek set the size to 51–250", when: "10d" },
  { icon: <UnfoldMoreIcon />, label: "View all activities", when: "" },
  { icon: <PersonAddIcon />, label: "Farida created the deal", when: "1mo" },
]

const icon16 = "size-[var(--bh-space-3xl-16)] shrink-0"
const panelClass = "flex flex-col gap-[var(--bh-space-md-8)] rounded-[var(--bh-radius-2xl-12)] bg-[var(--bh-bg-grouped)] p-[var(--bh-space-xl-12)]"

function TaskRow({ label, logo, state }: { label: string; logo: LogoName; state: TaskState }) {
  const Icon = state === "done" ? CheckCircleIcon : state === "now" ? RadioButtonCheckedIcon : CircleIcon
  return (
    <li
      aria-current={state === "now" ? "step" : undefined}
      className="flex items-center gap-[var(--bh-space-md-8)] px-[var(--bh-space-md-8)] py-[var(--bh-space-sm-6)]"
    >
      <Icon
        aria-label={state === "done" ? "Done" : undefined}
        aria-hidden={state === "done" ? undefined : true}
        className={`${icon16} ${state === "now" ? "text-[var(--bh-content-success-default)]" : "text-[var(--bh-content-muted)]"}`}
      />
      <CompanyLogo logo={logo} size="xs" />
      <span
        className={`min-w-0 flex-1 truncate ${
          state === "now"
            ? "bh-text-body-xs-medium text-[var(--bh-content-success-default)]"
            : state === "done"
              ? "bh-text-body-xs-regular text-[var(--bh-content-muted)]"
              : "bh-text-body-xs-regular text-[var(--bh-content-default)]"
        }`}
      >
        {label}
      </span>
    </li>
  )
}

export function Screen() {
  const [panel, setPanel] = React.useState("chat")
  return (
    <div className={`${blockClass} flex min-h-[780px] flex-col bg-[var(--bh-bg-subtle)] p-[clamp(8px,2%,24px)]`}>
      <TabsRoot value={panel} onValueChange={setPanel} className="bg-[var(--bh-bg-default)] px-4 @min-6xl/block:hidden">
        <TabsList aria-label="Copilot panels">
          <TabsTrigger value="chat">Chat</TabsTrigger>
          <TabsTrigger value="tasks">Tasks</TabsTrigger>
          <TabsTrigger value="context">Deal</TabsTrigger>
        </TabsList>
      </TabsRoot>
      <div className="flex min-h-0 flex-1 overflow-hidden rounded-[var(--bh-radius-3xl-16)] border border-[var(--bh-border-default)] bg-[var(--bh-bg-default)] min-w-0 @max-6xl/block:flex-col">
        <nav aria-label="Tasks" className={`flex w-[260px] shrink-0 flex-col items-start gap-[var(--bh-space-3xl-16)] p-[var(--bh-space-3xl-16)] @max-6xl/block:mx-auto @max-6xl/block:w-full @max-6xl/block:max-w-[560px] ${panel !== "tasks" ? "@max-6xl/block:hidden" : ""}`}>
          <Button size="sm" variant="ghost">
            <ArrowBackIcon aria-hidden="true" />
            Back to app
          </Button>
          {taskGroups.map((group) => (
            <div key={group.label} className="flex w-full flex-col gap-[var(--bh-space-xxs-2)]">
              <div className="flex px-[var(--bh-space-md-8)] py-[var(--bh-space-xs-4)]">
                <Badge badgeStyle="light" color="neutral" size="sm">
                  {group.label}
                </Badge>
              </div>
              <ul aria-label={group.label} className="m-0 flex list-none flex-col p-0">
                {group.tasks.map((task) => (
                  <TaskRow key={task.label} {...task} />
                ))}
              </ul>
            </div>
          ))}
        </nav>

        <section aria-label="Momentum chat" className={`flex min-w-0 flex-1 flex-col ${panel !== "chat" ? "@max-6xl/block:hidden" : ""}`}>
          <div className="flex items-center gap-[var(--bh-space-md-8)] px-[var(--bh-space-5xl-24)] py-[var(--bh-space-xl-12)] @max-md/block:px-4">
            <ContrastIcon aria-hidden="true" className={`${icon16} text-[var(--bh-content-subtle)]`} />
            <h1 className="m-0 bh-text-body-xs-semibold text-[var(--bh-content-default)]">Momentum</h1>
          </div>
          <div className="flex flex-1 px-4 flex-col items-center justify-end pt-4 pb-[var(--bh-space-5xl-24)]">
            <div className="flex w-[560px] flex-col gap-[var(--bh-space-4xl-20)] max-w-full">
              <div className="flex justify-end">
                <ChatBubble variant="sent">List the deals where I’m the owner.</ChatBubble>
              </div>
              <p className="m-0 bh-text-body-sm-regular text-[var(--bh-content-default)]">
                Here are the deals where you’re the owner:
              </p>
              <div className="flex justify-end">
                <ChatBubble variant="sent">Now, what are my next steps this week?</ChatBubble>
              </div>
              <p className="m-0 bh-text-body-sm-regular text-[var(--bh-content-default)]">
                Here’s a summary of your open next steps. “This week” is Mon Jun 1 – Sun Jun 7, 2026. None of your next
                steps have due dates falling in that window. Here’s the full picture:
              </p>
              <div className="flex flex-col gap-[var(--bh-space-md-8)]">
                <h2 className="m-0 bh-text-body-xs-semibold text-[var(--bh-content-default)]">No due date set</h2>
                <ul className="m-0 flex list-none flex-col gap-[var(--bh-space-xl-12)] rounded-[var(--bh-radius-2xl-12)] bg-[var(--bh-bg-subtle)] p-[var(--bh-space-3xl-16)]">
                  {nextSteps.map((step) => (
                    <li key={step.text} className="flex items-start gap-[var(--bh-space-xl-12)] @max-md/block:flex-wrap">
                      <span className="flex w-[120px] shrink-0 items-center gap-[var(--bh-space-md-8)]">
                        <CompanyLogo logo={step.logo} size="md" />
                        <span className="bh-text-body-xs-regular text-[var(--bh-content-subtle)]">{step.company}</span>
                      </span>
                      <span className="flex-1 bh-text-body-xs-regular text-[var(--bh-content-default)]">{step.text}</span>
                      <span className="bh-text-body-2xs-regular text-[var(--bh-content-muted)]">not set</span>
                    </li>
                  ))}
                </ul>
              </div>
              <p className="m-0 bh-text-body-sm-regular text-[var(--bh-content-default)]">
                All 3 dated steps are overdue by about 7 weeks. You don’t have anything due this week, but those overdue
                items need attention. Want me to help you work through them one by one?
              </p>

              <article
                aria-label="Draft follow-up"
                className="flex flex-col overflow-hidden rounded-[var(--bh-radius-3xl-16)] border border-[var(--bh-border-default)] bg-[var(--bh-bg-default)] shadow-[var(--elevation-02)]"
              >
                <div className="flex flex-col gap-[var(--bh-space-xl-12)] p-[var(--bh-space-3xl-16)]">
                  <div className="flex items-center gap-[var(--bh-space-md-8)]">
                    <CompanyLogo logo="logo01" size="md" />
                    <span className="bh-text-body-xs-medium text-[var(--bh-content-default)]">Forerunner</span>
                    <span className="bh-text-body-2xs-regular text-[var(--bh-content-subtle)]">deal-312</span>
                    <span className="flex-1" />
                    <span className="bh-text-body-2xs-regular text-[var(--bh-content-subtle)]">3 of 7</span>
                    <ChevronLeftIcon aria-hidden="true" className={`${icon16} text-[var(--bh-content-subtle)]`} />
                    <ChevronRightIcon aria-hidden="true" className={`${icon16} text-[var(--bh-content-subtle)]`} />
                  </div>
                  <p className="m-0 bh-text-body-sm-medium text-[var(--bh-content-default)]">
                    They just replied to start negotiation on the contract. Draft the follow-up and get the contract
                    call on the calendar before the case study goes out.
                  </p>
                  <div className="flex flex-col gap-[var(--bh-space-md-8)] rounded-[var(--bh-radius-xl-10)] bg-[var(--bh-bg-subtle)] p-[var(--bh-space-3xl-16)]">
                    <div className="flex items-center gap-[var(--bh-space-md-8)]">
                      <CircleIcon aria-hidden="true" className={`${icon16} text-[var(--bh-content-muted)]`} />
                      <span className="flex-1 bh-text-body-xs-regular text-[var(--bh-content-default)]">FUP with Leo</span>
                      <span className="bh-text-body-2xs-regular text-[var(--bh-content-subtle)]">Due tomorrow</span>
                    </div>
                    <Divider className="w-full" />
                    <p className="m-0 bh-text-body-xs-semibold text-[var(--bh-content-default)]">
                      Subject: Contract next steps
                    </p>
                    <p className="m-0 bh-text-body-xs-regular text-[var(--bh-content-default)]">
                      Leo, great to hear you’re ready to move on the contract. Two things to keep momentum:
                    </p>
                    <p className="m-0 bh-text-body-xs-regular text-[var(--bh-content-default)]">
                      1&nbsp;&nbsp;Security questionnaire is done on our side. I’ll send the summary today.
                    </p>
                    <p className="m-0 bh-text-body-xs-regular text-[var(--bh-content-default)]">
                      2&nbsp;&nbsp;Can we grab 30 min this week for the contract review call? Thursday or Friday works.
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-[var(--bh-space-md-8)] border-t border-[var(--bh-border-subtle)] px-[var(--bh-space-xl-12)] py-[var(--bh-space-md-8)] flex-wrap">
                  <Button aria-label="Add" size="icon-sm" variant="ghost">
                    <AddIcon aria-hidden="true" />
                  </Button>
                  <span className="min-w-0 flex-1 bh-text-body-sm-regular text-[var(--bh-content-muted)]">
                    Make it shorter…
                  </span>
                  <Button aria-label="Send" size="icon-sm">
                    <ArrowUpwardIcon aria-hidden="true" />
                  </Button>
                </div>
              </article>
            </div>
          </div>
        </section>

        <aside aria-label="Deal" className={`flex w-[420px] shrink-0 flex-col gap-[var(--bh-space-xl-12)] p-[var(--bh-space-3xl-16)] @max-6xl/block:mx-auto @max-6xl/block:w-full @max-6xl/block:max-w-[560px] ${panel !== "context" ? "@max-6xl/block:hidden" : ""}`}>
          <Breadcrumbs
            items={[
              { label: "Home" },
              { label: "Deals" },
              { current: true, label: "DEAL-312" },
            ]}
            separator="chevron"
          />
          <div className="flex items-center gap-[var(--bh-space-md-8)]">
            <CompanyLogo logo="logo01" size="xl" />
            <h2 className="m-0 bh-text-body-md-semibold text-[var(--bh-content-default)]">Forerunner</h2>
          </div>
          <div className="flex items-center gap-[var(--bh-space-xs-4)] flex-wrap">
            <Tag size="xs" type="dot">
              Negotiation
            </Tag>
            <Tag icon={<SellFilledIcon aria-hidden="true" />} size="xs" type="icon">
              $45.5k
            </Tag>
            <Tag icon={<EventIcon aria-hidden="true" />} size="xs" type="icon">
              6 Aug
            </Tag>
            <span className="flex-1" />
            <span className="flex items-center gap-[var(--bh-space-xs-4)]">
              <span title="Google"><GoogleMark className="size-4" /></span>
              <img alt="Discord" title="Discord" src={discord} className="size-4 object-contain" />
              <img alt="LinkedIn" title="LinkedIn" src={linkedIn} className="size-4 object-contain" />
            </span>
          </div>

          <section aria-label="Deal plan" className={panelClass}>
            <div className="flex items-center gap-[var(--bh-space-md-8)]">
              <ChecklistIcon aria-hidden="true" className={`${icon16} text-[var(--bh-content-subtle)]`} />
              <h3 className="m-0 bh-text-body-xs-medium text-[var(--bh-content-default)]">Deal plan</h3>
              <span className="flex-1" />
              <span className="bh-text-body-2xs-regular text-[var(--bh-content-subtle)]">3d ago via Slack</span>
            </div>
            <p className="m-0 bh-text-body-xs-regular text-[var(--bh-content-subtle)]">
              Land Forerunner in production before their next launch. About $45k · Negotiation · closes on clearing
              process, not convincing anyone.
            </p>
            <ul className="m-0 flex list-none flex-col rounded-[var(--bh-radius-2xl-12)] border border-[var(--bh-border-subtle)] bg-[var(--bh-bg-default)] px-[var(--bh-space-xl-12)] py-[var(--bh-space-xs-4)]">
              {planChecks.map((check, index) => (
                <React.Fragment key={check.label}>
                  {index > 0 && <Divider className="w-full" />}
                  <li className="flex items-center gap-[var(--bh-space-md-8)] py-[var(--bh-space-sm-6)]">
                    {check.done ? (
                      <CheckCircleFilledIcon aria-label="Done" className={`${icon16} text-[var(--bh-content-subtle)]`} />
                    ) : (
                      <CircleIcon aria-hidden="true" className={`${icon16} text-[var(--bh-content-muted)]`} />
                    )}
                    <span
                      className={`flex-1 bh-text-body-xs-regular ${check.done ? "text-[var(--bh-content-muted)]" : "text-[var(--bh-content-default)]"}`}
                    >
                      {check.label}
                    </span>
                    <span className="bh-text-body-2xs-regular text-[var(--bh-content-subtle)]">{check.when}</span>
                  </li>
                </React.Fragment>
              ))}
            </ul>
          </section>

          <section aria-label="People" className={panelClass}>
            {people.map((person) => (
              <div key={person.name} className="flex items-center gap-[var(--bh-space-md-8)]">
                <Avatar size="xs">
                  <AvatarImage alt="" src={castPortrait(person.portrait)} />
                </Avatar>
                <span className="bh-text-body-xs-regular text-[var(--bh-content-default)]">
                  {person.name} · {person.role}
                </span>
              </div>
            ))}
          </section>

          <section aria-label="Activity" className={panelClass}>
            <div className="flex items-center gap-[var(--bh-space-md-8)]">
              <VitalSignsIcon aria-hidden="true" className={`${icon16} text-[var(--bh-content-subtle)]`} />
              <h3 className="m-0 bh-text-body-xs-medium text-[var(--bh-content-default)]">Activity</h3>
            </div>
            {activity.map((entry, index) => (
              <div key={index} className="flex items-center gap-[var(--bh-space-md-8)]">
                <span aria-hidden="true" className="flex text-[var(--bh-content-subtle)] [&_svg]:size-[var(--bh-space-3xl-16)]">
                  {entry.icon}
                </span>
                <span className="min-w-0 flex-1 truncate bh-text-body-2xs-regular text-[var(--bh-content-default)]">
                  {entry.label}
                </span>
                <span className="bh-text-body-2xs-regular text-[var(--bh-content-subtle)]">{entry.when}</span>
              </div>
            ))}
          </section>
        </aside>
      </div>
    </div>
  )
}
