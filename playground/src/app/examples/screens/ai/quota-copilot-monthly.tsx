import * as React from "react"
import {
  Bolt as BoltIcon,
  CheckCircle as CheckCircleIcon,
  DirectionsWalk as DirectionsWalkIcon,
  Eco as EcoIcon,
  FindInPage as FindInPageIcon,
  Flag as FlagIcon,
  GraphicEq as GraphicEqIcon,
  Home as HomeIcon,
  Hub as HubIcon,
  Language as LanguageIcon,
  Notifications as NotificationsIcon,
  PartlyCloudyDay as PartlyCloudyDayIcon,
  Radar as RadarIcon,
  Schedule as ScheduleIcon,
  Target as TargetIcon,
} from "@nine-thirty-five/material-symbols-react/rounded/500"

import { AgentInput, type AgentInputModel, type AgentInputSkill } from "@/components/ui/agent-input"
import { Button } from "@/components/ui/button"
import { CompanyLogo } from "@/components/ui/company-logo"
import { ContextMeter } from "@/components/ui/context-meter"
import { Divider } from "@/components/ui/divider"
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemMedia,
  ItemTitle,
} from "@/components/ui/item"
import {
  Sidebar,
  SidebarBody,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarHeaderWorkspaceSwitch,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
} from "@/components/ui/sidebar"
import { StatusDot } from "@/components/ui/status-dot"
import { Tag } from "@/components/ui/tag"
import { ToolButton } from "@/components/ui/tool-button"

export const meta = {
  summary:
    "A quota copilot sums up the month so far, with suggested prompts above the composer and the objective, pace and open deals in a context card.",
  components: [
    "Sidebar",
    "Button",
    "Tag",
    "Agent input",
    "Tool button",
    "Context meter",
    "Item media",
    "Status dot",
    "Divider",
    "Item",
    "Company logo",
  ],
}

type NavItem = { label: string; icon?: React.ReactNode; count?: string; active?: boolean }

const nav: { label?: string; items: NavItem[]; sub?: boolean }[] = [
  {
    items: [
      { label: "Home", icon: <HomeIcon /> },
      { label: "Tasks", icon: <CheckCircleIcon />, count: "10" },
      { label: "Skills", icon: <BoltIcon /> },
    ],
  },
  {
    label: "My workstreams",
    items: [
      { label: "Deal pipeline", icon: <HubIcon /> },
      { label: "Monthly quota", icon: <TargetIcon />, active: true },
    ],
  },
  {
    label: "Shared workstreams",
    items: [
      { label: "Waitlist ICP monitor", icon: <ScheduleIcon /> },
      { label: "Expansion outreach", icon: <EcoIcon /> },
      { label: "DEAL-132", icon: <PartlyCloudyDayIcon />, count: "10K" },
    ],
  },
  {
    label: "Operate",
    sub: true,
    items: [{ label: "Special offers" }, { label: "Action items" }, { label: "Follow-up tasks" }],
  },
]

function QuotaSidebar() {
  return (
    <Sidebar className="h-auto self-stretch">
      <SidebarHeader>
        <SidebarHeaderWorkspaceSwitch image={<img alt="" src={new URL("../../../../../../Logo/Banhaten logo.png", import.meta.url).href} />} label="Banha, Inc" />
      </SidebarHeader>
      <SidebarBody>
        {nav.map((group, index) => (
          <SidebarGroup key={group.label ?? index}>
            {group.label && <SidebarGroupLabel>{group.label}</SidebarGroupLabel>}
            <SidebarMenu>
              {group.items.map((item) => (
                <SidebarMenuItem key={item.label}>
                  <SidebarMenuButton
                    active={item.active}
                    icon={item.icon}
                    supportText={item.count}
                    variant={group.sub ? "level2-line" : "default"}
                  >
                    {item.label}
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroup>
        ))}
      </SidebarBody>
    </Sidebar>
  )
}

const icon16 = "size-[var(--bh-space-3xl-16)] shrink-0"

const insights = [
  { icon: <DirectionsWalkIcon />, label: "Ahead of pace", text: "+$3.5k against $25k pace." },
  { icon: <GraphicEqIcon />, label: "Biggest risk, 9 days quiet", text: "Fielded’s $3.5k has gone silent since Sep 6." },
  { icon: <FlagIcon />, label: "Next decision", text: "Chase Holloway’s signature today, or nudge Fielded first." },
]

const suggestions = ["Unblock Holloway’s signature", "Review open deals", "Plan my path to $50k"]

const models: AgentInputModel[] = [{ id: "atlas-2", name: "Atlas 2" }]

const skills: AgentInputSkill[] = [
  { icon: <LanguageIcon />, id: "web-search", name: "Web search" },
  { icon: <FindInPageIcon />, id: "deep-research", name: "Deep research" },
]

/** Booked, commit and best case as shares of the bar. Figma draws this bar as loose frames. */
const pace = [
  { key: "booked", share: 47, fill: "bg-[var(--bh-bg-success-default)]" },
  { key: "commit", share: 26, fill: "bg-[var(--bh-bg-accent-blue-default)]" },
  { key: "best", share: 14, fill: "bg-[var(--bh-bg-accent-amber-default)]" },
]

const legend: { color: "success" | "blue" | "warning"; label: string }[] = [
  { color: "success", label: "$28.5k booked" },
  { color: "blue", label: "$44k commit" },
  { color: "warning", label: "$52.5k best case" },
]

type LogoName = React.ComponentProps<typeof CompanyLogo>["logo"]
type Deal = { name: string; logo: LogoName; detail: string; amount: string }

const commit: Deal[] = [
  { name: "Holloway", logo: "logo05", detail: "Contract out for signature · Closes Sep 15", amount: "$6.5k" },
  { name: "Tideline", logo: "logo09", detail: "Verbal yes · In security review", amount: "$5.5k" },
  { name: "Bramble", logo: "logo10", detail: "Pricing agreed · Closes Sep 26", amount: "$3.5k" },
]

const bestCase: Deal[] = [
  { name: "Fielded", logo: "logo07", detail: "Gone quiet 9 days · Closes Sep 24", amount: "$3.5k" },
  { name: "Quietwork", logo: "logo03", detail: "Champion aligned · Needs exec sign-off", amount: "$5k" },
]

function DealList({ label, total, deals }: { label: string; total: string; deals: Deal[] }) {
  return (
    <section aria-label={label} className="flex flex-col gap-[var(--bh-space-md-8)]">
      <div className="flex items-center gap-[var(--bh-space-md-8)]">
        <h3 className="m-0 bh-text-body-sm-medium text-[var(--bh-content-default)]">{label}</h3>
        <span className="bh-text-body-xs-regular text-[var(--bh-content-subtle)]">{total}</span>
      </div>
      <ItemGroup dividers={false} size="md" variant="plain">
        {deals.map((deal) => (
          <Item key={deal.name} role="listitem">
            <CompanyLogo className="self-start" logo={deal.logo} size="xl" />
            <ItemContent>
              <ItemTitle>{deal.name}</ItemTitle>
              <ItemDescription>{deal.detail}</ItemDescription>
            </ItemContent>
            <ItemActions>
              <span className="bh-text-body-sm-semibold text-[var(--bh-content-default)]">{deal.amount}</span>
            </ItemActions>
          </Item>
        ))}
      </ItemGroup>
    </section>
  )
}

export function Screen() {
  const [prompt, setPrompt] = React.useState("")

  return (
    <SidebarProvider className="flex h-[1000px] w-full items-stretch">
      <QuotaSidebar />
      <SidebarInset className="flex min-w-0 flex-1 bg-[var(--bh-bg-subtle)]">
        <div className="flex min-w-0 flex-1 py-[var(--bh-space-md-8)]">
          <section
            aria-label="Quota"
            className="flex min-w-0 flex-1 flex-col overflow-hidden rounded-[var(--bh-radius-2xl-12)] border border-[var(--bh-border-default)] bg-[var(--bh-bg-default)]"
          >
            <header className="flex items-center gap-[var(--bh-space-md-8)] border-b border-[var(--bh-border-subtle)] px-[var(--bh-space-4xl-20)] py-[var(--bh-space-xl-12)]">
              <TargetIcon aria-hidden="true" className="size-[var(--bh-space-4xl-20)] text-[var(--bh-content-subtle)]" />
              <h1 className="m-0 flex-1 bh-text-body-sm-medium text-[var(--bh-content-default)]">Quota</h1>
              <Button aria-label="Notifications" size="icon-sm" variant="ghost">
                <NotificationsIcon aria-hidden="true" />
              </Button>
            </header>
            <div className="flex min-h-0 flex-1 flex-col items-center justify-end overflow-hidden px-[var(--bh-space-6xl-32)] py-[var(--bh-space-5xl-24)]">
              <div className="flex w-[496px] flex-col gap-[var(--bh-space-4xl-20)]">
                <div className="flex flex-col gap-[var(--bh-space-md-8)]">
                  <h2 className="m-0 bh-text-body-sm-semibold text-[var(--bh-content-default)]">Final stretch</h2>
                  <p className="m-0 bh-text-body-sm-regular text-[var(--bh-content-default)]">
                    You’ve booked $28.5K toward your $50K September quota. Holloway is close, and Tideline and Fielded
                    are coming up next.
                  </p>
                </div>
                <dl className="m-0 flex flex-col gap-[var(--bh-space-3xl-16)] rounded-[var(--bh-radius-2xl-12)] bg-[var(--bh-bg-subtle)] p-[var(--bh-space-3xl-16)]">
                  {insights.map((insight) => (
                    <div key={insight.label} className="flex flex-col gap-[var(--bh-space-xxs-2)]">
                      <dt className="flex items-center gap-[var(--bh-space-sm-6)] bh-text-body-xs-regular text-[var(--bh-content-subtle)]">
                        <span aria-hidden="true" className="flex [&_svg]:size-[var(--bh-space-3xl-16)]">
                          {insight.icon}
                        </span>
                        {insight.label}
                      </dt>
                      <dd className="m-0 bh-text-body-sm-regular text-[var(--bh-content-default)]">{insight.text}</dd>
                    </div>
                  ))}
                </dl>
                <div className="flex flex-col gap-[var(--bh-space-md-8)]">
                  <div className="flex items-center gap-[var(--bh-space-md-8)]">
                    {suggestions.map((suggestion) => (
                      <Tag asChild key={suggestion} size="xs">
                        <button onClick={() => setPrompt(suggestion)} type="button">
                          {suggestion}
                        </button>
                      </Tag>
                    ))}
                  </div>
                  <AgentInput
                    labels={{ placeholder: "Ask about Quota…" }}
                    models={models}
                    onValueChange={setPrompt}
                    skills={skills}
                    toolLabels="hide"
                    toolbarEnd={<ContextMeter value={60} />}
                    toolbarStart={
                      <ToolButton icon={<LanguageIcon />} iconOnly>
                        Search the web
                      </ToolButton>
                    }
                    value={prompt}
                    voice={{ onCancel: () => {}, onConfirm: () => {}, onStart: () => {}, recording: false }}
                  />
                </div>
              </div>
            </div>
          </section>
        </div>

        <div className="flex shrink-0 items-start pe-[var(--bh-space-5xl-24)] ps-[var(--bh-space-3xl-16)] pt-[var(--bh-space-9xl-64)]">
          <aside
            aria-label="Monthly quota"
            className="flex w-[432px] flex-col gap-[var(--bh-space-4xl-20)] rounded-[var(--bh-radius-4xl-20)] border border-[var(--bh-border-default)] bg-[var(--bh-bg-default)] p-[var(--bh-space-4xl-20)] shadow-[var(--elevation-04)]"
          >
            <div className="flex items-center gap-[var(--bh-space-xl-12)]">
              <ItemGroup role="none" size="sm" variant="plain">
                <ItemMedia variant="tile">
                  <TargetIcon />
                </ItemMedia>
              </ItemGroup>
              <h2 className="m-0 bh-text-heading-xs-semibold text-[var(--bh-content-default)]">Monthly quota</h2>
            </div>
            <section
              aria-label="Objective"
              className="flex flex-col gap-[var(--bh-space-xl-12)] rounded-[var(--bh-radius-2xl-12)] bg-[var(--bh-bg-subtle)] p-[var(--bh-space-3xl-16)]"
            >
              <div className="flex items-center gap-[var(--bh-space-md-8)]">
                <RadarIcon aria-hidden="true" className={`${icon16} text-[var(--bh-content-subtle)]`} />
                <h3 className="m-0 bh-text-body-sm-medium text-[var(--bh-content-default)]">Objective</h3>
              </div>
              <p className="m-0 bh-text-body-sm-regular text-[var(--bh-content-default)]">
                Close $50K in new business by the end of September. Track attainment daily and keep the highest-value
                open deals moving.
              </p>
              <div className="flex flex-col gap-[var(--bh-space-md-8)] rounded-[var(--bh-radius-xl-10)] border border-[var(--bh-border-subtle)] bg-[var(--bh-bg-default)] p-[var(--bh-space-xl-12)]">
                <div
                  aria-label="$28.5k booked, $44k commit and $52.5k best case against a $50k quota"
                  className="flex gap-[var(--bh-space-xxs-2)]"
                  role="img"
                >
                  {pace.map((part) => (
                    <span
                      key={part.key}
                      className={`h-[var(--bh-space-md-8)] rounded-[var(--bh-radius-full)] ${part.fill}`}
                      style={{ width: `${part.share}%` }}
                    />
                  ))}
                  <span className="h-[var(--bh-space-md-8)] flex-1 rounded-[var(--bh-radius-full)] bg-[var(--bh-bg-muted)]" />
                </div>
                <div className="flex justify-between bh-text-body-2xs-regular text-[var(--bh-content-subtle)]">
                  <span>$0</span>
                  <span>Pace</span>
                  <span>$50k</span>
                </div>
                <Divider className="w-full" />
                <ul className="m-0 flex list-none flex-wrap gap-x-[var(--bh-space-xl-12)] gap-y-[var(--bh-space-xs-4)] p-0">
                  {legend.map((entry) => (
                    <li
                      key={entry.label}
                      className="flex items-center gap-[var(--bh-space-xs-4)] bh-text-body-2xs-regular text-[var(--bh-content-subtle)]"
                    >
                      <StatusDot color={entry.color} size="sm" />
                      {entry.label}
                    </li>
                  ))}
                </ul>
              </div>
            </section>
            <DealList deals={commit} label="Commit" total="$15.5k" />
            <Divider className="w-full" />
            <DealList deals={bestCase} label="Best case" total="$8.5k" />
          </aside>
        </div>
      </SidebarInset>
    </SidebarProvider>
  )
}
