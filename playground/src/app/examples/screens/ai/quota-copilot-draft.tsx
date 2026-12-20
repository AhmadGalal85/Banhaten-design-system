import * as React from "react"
import {
  Add as AddIcon,
  Apartment as ApartmentIcon,
  Bolt as BoltIcon,
  CheckCircle as CheckCircleIcon,
  ContentCopy as ContentCopyIcon,
  Crown as CrownIcon,
  Eco as EcoIcon,
  Forum as ForumIcon,
  Home as HomeIcon,
  Hub as HubIcon,
  IdCard as IdCardIcon,
  Mail as MailIcon,
  Notifications as NotificationsIcon,
  PartlyCloudyDay as PartlyCloudyDayIcon,
  ProgressActivity as ProgressActivityIcon,
  Schedule as ScheduleIcon,
  StickyNoteTwo as StickyNoteIcon,
  SubdirectoryArrowRight as SubdirectoryArrowRightIcon,
  Target as TargetIcon,
  Videocam as VideocamIcon,
} from "@nine-thirty-five/material-symbols-react/rounded/500"

import { Avatar, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ChatBubble } from "@/components/ui/chat-bubble"
import { Divider } from "@/components/ui/divider"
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
import { Tag } from "@/components/ui/tag"
import { castPortrait } from "@/lib/portraits"

export const meta = {
  summary:
    "A quota copilot drafts a Slack message to a deal's champion, with her memory, sources and related records in a context card.",
  components: ["Sidebar", "Button", "Chat bubble", "Badge", "Avatar", "Tag", "Divider"],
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

const memory = [
  "Prefers Thursday calls: mornings, before her exec sync.",
  "Wants the SSO details in writing before anything goes to IT review.",
  "Big on koshary. Mentioned a spot near their office twice, suggest it for the kickoff lunch.",
]

const sources = [
  { icon: <MailIcon />, label: "Replied on the security summary", meta: "2d" },
  { icon: <VideocamIcon />, label: "Led the rollout planning call", meta: "1w" },
  { icon: <ForumIcon />, label: "Quoted by Seif in #holloway", meta: "2w" },
]

const related = [
  { icon: <ProgressActivityIcon />, label: "DEAL-132", meta: "$6.5k" },
  { icon: <ApartmentIcon />, label: "Holloway", meta: "Account" },
]

function SourceRow({ icon, label, meta: detail }: { icon: React.ReactNode; label: string; meta: string }) {
  return (
    <li className="flex items-center gap-[var(--bh-space-md-8)]">
      <span aria-hidden="true" className="flex text-[var(--bh-content-subtle)] [&_svg]:size-[var(--bh-space-3xl-16)]">
        {icon}
      </span>
      <span className="bh-text-body-sm-regular text-[var(--bh-content-default)]">{label}</span>
      <span className="bh-text-body-xs-regular text-[var(--bh-content-subtle)]">{detail}</span>
    </li>
  )
}

export function Screen() {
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
            <div className="flex min-h-0 flex-1 flex-col items-center overflow-hidden px-[var(--bh-space-6xl-32)] py-[var(--bh-space-5xl-24)]">
              <div className="flex w-[496px] flex-col gap-[var(--bh-space-4xl-20)]">
                <p className="m-0 bh-text-body-sm-regular text-[var(--bh-content-default)]">
                  Legal, security and procurement are clear, so we’re waiting on the signature and kickoff. Zeina is
                  your champion; an in-person catch-up could help surface anything still holding things up.
                </p>
                <div className="flex justify-end">
                  <ChatBubble className="max-w-[320px]" variant="sent">
                    Let’s follow up and suggest meeting in person.
                  </ChatBubble>
                </div>
                <p className="m-0 bh-text-body-sm-regular text-[var(--bh-content-default)]">
                  Tea or lunch could work. Tell me what you have in mind and I’ll draft the invite.
                </p>
                <div className="flex justify-end">
                  <ChatBubble className="max-w-[320px]" variant="sent">
                    Draft a Slack message to Zeina suggesting koshary this week, and ask if anything is holding up the
                    kickoff.
                  </ChatBubble>
                </div>
                <p className="m-0 flex items-center gap-[var(--bh-space-sm-6)]">
                  <SubdirectoryArrowRightIcon aria-hidden="true" className={`${icon16} text-[var(--bh-content-muted)]`} />
                  <span className="bh-text-body-xs-regular text-[var(--bh-content-subtle)]">Navigated to</span>
                  <span className="bh-text-body-xs-medium text-[var(--bh-content-default)]">Zeina Kamal</span>
                </p>
                <p className="m-0 bh-text-body-sm-regular text-[var(--bh-content-default)]">
                  Here’s a draft for Zeina, ready in the composer. Send it, or change anything first.
                </p>
                <article
                  aria-label="Draft message"
                  className="flex flex-col overflow-hidden rounded-[var(--bh-radius-3xl-16)] border border-[var(--bh-border-default)] bg-[var(--bh-bg-default)] shadow-[var(--elevation-02)]"
                >
                  <div className="flex flex-col gap-[var(--bh-space-xl-12)] p-[var(--bh-space-3xl-16)]">
                    <div className="flex items-center gap-[var(--bh-space-md-8)]">
                      <ForumIcon aria-hidden="true" className={`${icon16} text-[var(--bh-content-brand-default)]`} />
                      <span className="bh-text-body-xs-medium text-[var(--bh-content-default)]">Direct message to Zeina</span>
                      <Badge badgeStyle="light" color="neutral" size="sm">
                        Draft
                      </Badge>
                      <span className="flex-1" />
                      <Button aria-label="Copy message" size="icon-xs" variant="ghost">
                        <ContentCopyIcon aria-hidden="true" />
                      </Button>
                    </div>
                    <p className="m-0 rounded-[var(--bh-radius-xl-10)] bg-[var(--bh-bg-subtle)] p-[var(--bh-space-3xl-16)] bh-text-body-sm-regular text-[var(--bh-content-default)]">
                      Hi Zeina! Up for koshary this week at the spot near your office? I’d love to hear how things are
                      looking on your side, and whether there’s anything I can help move along before kickoff.
                    </p>
                  </div>
                  <div className="flex items-center gap-[var(--bh-space-md-8)] border-t border-[var(--bh-border-subtle)] px-[var(--bh-space-xl-12)] py-[var(--bh-space-md-8)]">
                    <Button aria-label="Add" size="icon-sm" variant="ghost">
                      <AddIcon aria-hidden="true" />
                    </Button>
                    <span className="min-w-0 flex-1 bh-text-body-sm-regular text-[var(--bh-content-muted)]">
                      e.g. Make it shorter…
                    </span>
                    <Button size="sm" variant="ghost">
                      Discard
                    </Button>
                    <Button size="sm">Send</Button>
                  </div>
                </article>
              </div>
            </div>
          </section>
        </div>

        <div className="flex shrink-0 items-start pb-0 pe-[var(--bh-space-5xl-24)] ps-[var(--bh-space-3xl-16)] pt-[var(--bh-space-9xl-64)]">
          <aside
            aria-label="Zeina Kamal"
            className="flex w-[432px] flex-col gap-[var(--bh-space-4xl-20)] rounded-[var(--bh-radius-4xl-20)] border border-[var(--bh-border-default)] bg-[var(--bh-bg-default)] p-[var(--bh-space-4xl-20)] shadow-[var(--elevation-04)]"
          >
            <div className="flex items-center gap-[var(--bh-space-xl-12)]">
              <Avatar size="md">
                <AvatarImage alt="" src={castPortrait("Zeina")} />
              </Avatar>
              <h2 className="m-0 bh-text-heading-xs-semibold text-[var(--bh-content-default)]">Zeina Kamal</h2>
            </div>
            <div className="flex items-center gap-[var(--bh-space-md-8)]">
              <Tag icon={<IdCardIcon aria-hidden="true" />} size="xs" type="icon">
                COO
              </Tag>
              <Tag icon={<CrownIcon aria-hidden="true" />} size="xs" type="icon">
                Champion
              </Tag>
              <Tag icon={<ScheduleIcon aria-hidden="true" />} size="xs" type="icon">
                7:31 AM
              </Tag>
            </div>
            <section
              aria-label="Memory"
              className="flex flex-col gap-[var(--bh-space-xl-12)] rounded-[var(--bh-radius-2xl-12)] bg-[var(--bh-bg-subtle)] p-[var(--bh-space-3xl-16)]"
            >
              <div className="flex items-center gap-[var(--bh-space-md-8)]">
                <StickyNoteIcon aria-hidden="true" className={`${icon16} text-[var(--bh-content-subtle)]`} />
                <h3 className="m-0 flex-1 bh-text-body-sm-medium text-[var(--bh-content-default)]">Memory</h3>
                <span className="bh-text-body-2xs-regular text-[var(--bh-content-subtle)]">2d ago via Slack</span>
              </div>
              <ul className="m-0 flex list-none flex-col gap-[var(--bh-space-xl-12)] p-0">
                {memory.map((line) => (
                  <li key={line} className="flex items-start gap-[var(--bh-space-md-8)] bh-text-body-sm-regular">
                    <span aria-hidden="true" className="text-[var(--bh-content-subtle)]">
                      •
                    </span>
                    <span className="flex-1 text-[var(--bh-content-default)]">{line}</span>
                  </li>
                ))}
              </ul>
            </section>
            <section aria-label="Sources" className="flex flex-col gap-[var(--bh-space-xl-12)]">
              <h3 className="m-0 bh-text-body-sm-medium text-[var(--bh-content-default)]">Sources</h3>
              <ul className="m-0 flex list-none flex-col gap-[var(--bh-space-xl-12)] p-0">
                {sources.map((source) => (
                  <SourceRow key={source.label} {...source} />
                ))}
              </ul>
            </section>
            <Divider className="w-full" />
            <section aria-label="Related" className="flex flex-col gap-[var(--bh-space-xl-12)]">
              <h3 className="m-0 bh-text-body-sm-medium text-[var(--bh-content-default)]">Related</h3>
              <ul className="m-0 flex list-none flex-col gap-[var(--bh-space-xl-12)] p-0">
                {related.map((item) => (
                  <SourceRow key={item.label} {...item} />
                ))}
              </ul>
            </section>
          </aside>
        </div>
      </SidebarInset>
    </SidebarProvider>
  )
}
