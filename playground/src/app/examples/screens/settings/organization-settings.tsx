import * as React from "react"
import {
  AccountCircle as AccountCircleIcon,
  AlternateEmail as AlternateEmailIcon,
  Apartment as ApartmentIcon,
  BusinessCenter as BusinessCenterIcon,
  Code as CodeIcon,
  ContentCopy as ContentCopyIcon,
  Description as DescriptionIcon,
  Group as GroupIcon,
  Groups as GroupsIcon,
  Hub as HubIcon,
  KeyboardArrowDown as KeyboardArrowDownIcon,
  Language as LanguageIcon,
  Layers as LayersIcon,
  Lightbulb as LightbulbIcon,
  Lock as LockIcon,
  ManageAccounts as ManageAccountsIcon,
  Notifications as NotificationsIcon,
  Public as PublicIcon,
  ReceiptLong as ReceiptLongIcon,
  SearchInsights as SearchInsightsIcon,
  StarsTwo as StarsTwoIcon,
  Sync as SyncIcon,
  Tune as TuneIcon,
} from "@nine-thirty-five/material-symbols-react/sharp/500"

import { Button, CloseButton } from "@/components/ui/button"
import { CompanyLogo } from "@/components/ui/company-logo"
import { Divider } from "@/components/ui/divider"
import { FeaturedIcon } from "@/components/ui/featured-icon"
import { Input } from "@/components/ui/input"
import { Kbd } from "@/components/ui/kbd"
import {
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
} from "@/components/ui/sidebar"
import { Toggle } from "@/components/ui/toggle"
import { blockClass } from "../../shared/block"
import { SettingsMenu } from "../../shared/settings-menu"

export const meta = {
  summary:
    "An organization settings dialog: grouped settings navigation, then the organization profile, AI features and publishing options.",
  components: ["Sidebar", "Button", "Close button", "Kbd", "Company logo", "Input", "Featured icon", "Toggle", "Divider"],
}

type NavItem = { label: string; icon: React.ReactNode }

const navGroups: { label: string; items: NavItem[]; workspace?: boolean }[] = [
  {
    label: "Personal settings",
    items: [
      { label: "Profile", icon: <AccountCircleIcon /> },
      { label: "Account", icon: <ManageAccountsIcon /> },
      { label: "Notifications", icon: <NotificationsIcon /> },
      { label: "Organizations", icon: <ApartmentIcon /> },
      { label: "Dev settings", icon: <CodeIcon /> },
    ],
  },
  {
    label: "Company settings",
    workspace: true,
    items: [
      { label: "General", icon: <BusinessCenterIcon /> },
      { label: "Members", icon: <GroupsIcon /> },
      { label: "Teams", icon: <GroupIcon /> },
    ],
  },
  {
    label: "App settings",
    items: [
      { label: "Appearance", icon: <TuneIcon /> },
      { label: "Shortcuts", icon: <AlternateEmailIcon /> },
      { label: "SSO", icon: <LockIcon /> },
      { label: "Integrations", icon: <HubIcon /> },
    ],
  },
  {
    label: "Billing settings",
    items: [
      { label: "Plans", icon: <LayersIcon /> },
      { label: "Subscriptions", icon: <SyncIcon /> },
      { label: "Billing", icon: <ReceiptLongIcon /> },
    ],
  },
]

type FeaturedColor = "brand" | "success" | "info" | "warning" | "danger"

function SettingRow({
  icon,
  color,
  title,
  description,
  action,
}: {
  icon: React.ReactNode
  color: FeaturedColor
  title: string
  description: string
  action: React.ReactNode
}) {
  return (
    <div className="flex items-start gap-[var(--bh-space-xl-12)] @max-2xl/block:flex-wrap">
      <FeaturedIcon color={color} size="sm" variant="solid-square">
        {icon}
      </FeaturedIcon>
      <div className="flex min-w-0 flex-1 flex-col gap-[var(--bh-space-xxs-2)] @max-2xl/block:basis-[72%] [overflow-wrap:anywhere]">
        <p className="m-0 bh-text-body-sm-medium text-[var(--bh-content-default)]">{title}</p>
        <p className="m-0 bh-text-body-xs-regular text-[var(--bh-content-subtle)]">{description}</p>
      </div>
      {action}
    </div>
  )
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return <h2 className="m-0 bh-text-body-sm-semibold text-[var(--bh-content-default)]">{children}</h2>
}

export function Screen() {
  const [active, setActive] = React.useState("General")
  const [semanticSearch, setSemanticSearch] = React.useState(true)
  const [insight, setInsight] = React.useState(true)

  return (
    <div className={`${blockClass} flex flex-1 flex-col bg-[var(--bh-bg-default)] p-[clamp(12px,4%,56px)]`}>
      <div
        aria-label="Organization settings"
        className="flex flex-1 overflow-hidden rounded-[var(--bh-radius-5xl-24)] border border-[var(--bh-border-default)] bg-[var(--bh-bg-default)] @max-5xl/block:flex-col @max-5xl/block:gap-4 @max-5xl/block:p-4"
        role="dialog"
      >
        <SettingsMenu>
          <SidebarProvider className="flex w-[288px] shrink-0 flex-col bg-[var(--bh-bg-subtle)] px-[var(--bh-space-5xl-24)] py-[var(--bh-space-7xl-40)] @max-5xl/block:w-full @max-5xl/block:p-3">
            <nav aria-label="Settings" className="flex flex-col gap-[var(--bh-space-xl-12)]">
              {navGroups.map((group, index) => (
                <React.Fragment key={group.label}>
                  {index > 0 && <Divider className="w-full" decorative />}
                  <div className="flex flex-col gap-[var(--bh-space-xxs-2)]">
                    <p className="m-0 px-[var(--bh-space-md-8)] pb-[var(--bh-space-xs-4)] pt-[var(--bh-space-md-8)] bh-text-body-2xs-medium uppercase text-[var(--bh-content-subtle)]">
                      {group.label}
                    </p>
                    <SidebarMenu className="gap-[var(--bh-space-xxs-2)]">
                      {group.workspace && (
                        <SidebarMenuItem>
                          <SidebarMenuButton
                            icon={<CompanyLogo logo="logo03" size="sm" />}
                            trailingIcon={<KeyboardArrowDownIcon />}
                          >
                            Banha Labs
                          </SidebarMenuButton>
                        </SidebarMenuItem>
                      )}
                      {group.items.map((item) => (
                        <SidebarMenuItem key={item.label}>
                          <SidebarMenuButton
                            active={active === item.label}
                            icon={item.icon}
                            onClick={() => setActive(item.label)}
                          >
                            {item.label}
                          </SidebarMenuButton>
                        </SidebarMenuItem>
                      ))}
                    </SidebarMenu>
                  </div>
                </React.Fragment>
              ))}
            </nav>
          </SidebarProvider>
        </SettingsMenu>

        <div className="flex flex-1 justify-between py-[var(--bh-space-7xl-40)] pe-[var(--bh-space-5xl-24)] ps-[var(--bh-space-7xl-40)] relative min-w-0 gap-4 @max-5xl/block:p-0">
          <main className="flex w-[664px] flex-col gap-[var(--bh-space-5xl-24)] min-w-0 max-w-full @max-5xl/block:w-full">
            <h1 className="m-0 bh-text-heading-sm-semibold text-[var(--bh-content-default)]">General</h1>

            <section aria-label="Organization profile" className="flex flex-col gap-[var(--bh-space-4xl-20)]">
              <div className="flex items-center justify-between flex-wrap gap-2">
                <SectionTitle>Organization profile</SectionTitle>
                <Button size="sm" variant="ghost">
                  <ContentCopyIcon aria-hidden="true" data-icon="inline-start" />
                  Copy organization ID
                </Button>
              </div>
              <div className="flex items-center gap-[var(--bh-space-3xl-16)] flex-wrap">
                {/* Figma uses the logo at 52px; CompanyLogo stops at xl 40, so it sits centred in the 52px slot. */}
                <span className="flex size-[52px] shrink-0 items-center justify-center">
                  <CompanyLogo aria-label="Banha Labs logo" logo="logo03" size="xl" />
                </span>
                <div className="flex flex-1 flex-col gap-[var(--bh-space-xxs-2)] min-w-[155px]">
                  <p className="m-0 bh-text-body-sm-medium text-[var(--bh-content-default)]">Organization logo</p>
                  <p className="m-0 bh-text-body-xs-regular text-[var(--bh-content-subtle)]">
                    Use a photo or image rather than text and upload an image that is 132px square or round.
                  </p>
                </div>
              </div>
              <div className="flex flex-col gap-[var(--bh-space-md-8)] ps-[var(--bh-space-md-8)]">
                <div className="flex flex-col gap-[var(--bh-space-xxs-2)]">
                  <p className="m-0 bh-text-body-sm-medium text-[var(--bh-content-default)]">Display name</p>
                  <p className="m-0 bh-text-body-xs-regular text-[var(--bh-content-subtle)]">
                    How your organization name will appear to members
                  </p>
                </div>
                <Input
                  aria-label="Display name"
                  className="w-full"
                  defaultValue="Banha Labs"
                  hasHelperText={false}
                  hasLabel={false}
                  size="md"
                  variant="soft"
                />
              </div>
            </section>

            <Divider className="w-full" decorative />

            <section aria-label="AI features" className="flex flex-col gap-[var(--bh-space-4xl-20)]">
              <div className="flex items-center gap-[var(--bh-space-sm-6)]">
                <SectionTitle>AI features</SectionTitle>
                <StarsTwoIcon aria-hidden="true" className="size-[var(--bh-space-3xl-16)] text-[var(--bh-content-warning-default)]" />
              </div>
              <SettingRow
                action={
                  <Toggle
                    aria-label="Enable AI semantic search"
                    checked={semanticSearch}
                    onCheckedChange={setSemanticSearch}
                    size="sm"
                  />
                }
                color="success"
                description="AI-powered search lets your team members ask questions about your content in natural language. You can also enable it for published content in the space customization panel."
                icon={<SearchInsightsIcon />}
                title="Enable AI semantic search"
              />
              <SettingRow
                action={
                  <Toggle aria-label="Enable AI insight" checked={insight} onCheckedChange={setInsight} size="sm" />
                }
                color="info"
                description="Get useful insights into your content, including contradicting information within a space."
                icon={<LightbulbIcon />}
                title="Enable AI insight"
              />
            </section>

            <Divider className="w-full" decorative />

            <section aria-label="Publishing" className="flex flex-col gap-[var(--bh-space-5xl-24)]">
              <SectionTitle>Publishing</SectionTitle>
              <SettingRow
                action={
                  <Button size="sm" variant="secondary">
                    Edit subdomain
                  </Button>
                }
                color="warning"
                description="Your organization is configured to use “banha-labs.banhaten.io”. All published content will be accessible under this domain."
                icon={<LanguageIcon />}
                title="Subdomain"
              />
              <SettingRow
                action={
                  <Button size="sm" variant="secondary">
                    Connect domain
                  </Button>
                }
                color="brand"
                description="You currently haven’t set up any custom domains."
                icon={<PublicIcon />}
                title="Custom domain"
              />
              <SettingRow
                action={
                  <Button size="sm" variant="secondary">
                    Change default
                  </Button>
                }
                color="danger"
                description="Users visiting your organization’s public domain will be shown the first public content."
                icon={<DescriptionIcon />}
                title="Default content"
              />
            </section>
          </main>

          <div className="flex flex-col items-center gap-[var(--bh-space-xs-4)] @max-5xl/block:absolute @max-5xl/block:end-0 @max-5xl/block:-top-12 @max-5xl/block:[&>kbd]:hidden">
            <CloseButton label="Close settings" size="md" variant="outlined" />
            <Kbd>Esc</Kbd>
          </div>
        </div>
      </div>
    </div>
  )
}
