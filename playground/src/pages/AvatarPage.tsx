import type { ReactNode } from "react"
import {
  MailIcon,
  PlusIcon,
} from "lucide-react"
import {
  ComponentPageHeader,
  SectionHeader,
} from "./shared/inspector"
import { RegistryComponentDocs } from "./shared/registry-docs"
import {
  Avatar,
  AvatarAction,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupCount,
  AvatarIcon,
  AvatarImage,
  AvatarStatus,
} from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import {
  avatarActions,
  avatarSizes,
  avatarStatuses,
  type AvatarActionId,
  type AvatarSizeId,
  type AvatarStatusId,
} from "./shared/specs"

const avatarUrl = new URL("../assets/avatars/avatar-01.jpg", import.meta.url).href

const statusSamples: {
  status: AvatarStatusId
  fallback: string
  showIcon?: boolean
}[] = [
  { status: "offline", fallback: "AG", showIcon: true },
  { status: "available", fallback: "AG" },
  { status: "busy", fallback: "AG" },
  { status: "away", fallback: "AG" },
  { status: "blocked", fallback: "AG" },
]

const statusDotSizes = [
  "xlarge",
  "large",
  "medium",
  "small",
  "xsmall",
  "tiny",
] as const

const actionSizes = [
  "4xl",
  "3xl",
  "2xl",
  "xlarge",
  "large",
  "medium",
  "small",
  "xsmall",
  "tiny",
] as const

export function AvatarPage({ tokens: _tokens }: { tokens: Record<string, string> }) {
  return (
    <section id="avatar" className="border-b border-border py-8">
      <ComponentPageHeader
        title="Avatar"
        description="Focused inspection page for avatar images, initials, icon fallbacks, Figma size scale, status dots, call-to-action overlays, stacked groups, and RTL behavior."
      />

      <RegistryComponentDocs componentId="avatar" />

      <SectionHeader
        title="Avatar"
        description="Circular and rounded avatar forms with image, initials, icon fallback, status, action, group, and profile-row composition."
      />

      <div className="mt-5 grid gap-5 xl:grid-cols-[minmax(0,0.85fr)_minmax(0,1fr)]">
        <Panel title="Core Forms">
          <div className="flex flex-wrap items-center gap-4">
            <Avatar data-audit-avatar size="4xl">
              <AvatarImage src={avatarUrl} alt="Profile portrait" />
              <AvatarFallback>AG</AvatarFallback>
            </Avatar>
            <Avatar data-audit-avatar size="4xl">
              <AvatarFallback>AG</AvatarFallback>
            </Avatar>
            <Avatar data-audit-avatar size="4xl">
              <AvatarIcon />
            </Avatar>
            <Avatar data-audit-avatar shape="rounded" size="4xl">
              <AvatarImage src={avatarUrl} alt="Profile portrait" />
              <AvatarFallback>AG</AvatarFallback>
            </Avatar>
            <Avatar data-audit-avatar shape="rounded" size="4xl">
              <AvatarFallback>AG</AvatarFallback>
            </Avatar>
            <Avatar data-audit-avatar shape="rounded" size="4xl">
              <AvatarIcon />
            </Avatar>
          </div>
        </Panel>

        <Panel title="Status">
          <div className="flex flex-wrap items-center gap-5">
            {statusSamples.map((sample) => (
              <Avatar key={sample.status} data-audit-avatar size="2xl">
                {sample.showIcon ? (
                  <AvatarIcon />
                ) : sample.status === "available" ? (
                  <AvatarImage src={avatarUrl} alt="Profile portrait" />
                ) : (
                  <AvatarFallback>{sample.fallback}</AvatarFallback>
                )}
                <AvatarStatus status={sample.status} size="small" />
              </Avatar>
            ))}
          </div>
        </Panel>
      </div>

      <div className="mt-5 grid gap-5 xl:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
        <Panel title="Call To Action">
          <div className="flex flex-wrap items-center gap-5">
            {avatarActions.map((action) => (
              <AvatarActionPreview key={action.id} action={action.id} />
            ))}
          </div>
        </Panel>

        <Panel title="Size Scale">
          <div className="grid grid-cols-[repeat(auto-fit,minmax(56px,1fr))] items-end gap-4">
            {avatarSizes.map((size) => (
              <SizePreview key={size.id} size={size.id} label={size.label} />
            ))}
          </div>
        </Panel>
      </div>

      <div className="mt-5 grid gap-5 xl:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
        <Panel title="Dot Status Matrix">
          <div className="grid grid-cols-[repeat(5,minmax(24px,1fr))] gap-x-4 gap-y-3">
            {statusDotSizes.map((size) =>
              avatarStatuses.map((status) => (
                <AvatarStatus
                  key={`${size}-${status.id}`}
                  className="static"
                  size={size}
                  status={status.id}
                  title={`${status.label} ${size}`}
                />
              ))
            )}
          </div>
        </Panel>

        <Panel title="CTA Matrix">
          <div className="grid grid-cols-[repeat(4,minmax(32px,1fr))] gap-x-4 gap-y-3">
            {actionSizes.map((size) =>
              avatarActions.map((action) => (
                <AvatarAction
                  key={`${size}-${action.id}`}
                  className="static translate-x-0 translate-y-0 rtl:translate-x-0"
                  size={size}
                  title={`${action.label} ${size}`}
                  type={action.id}
                />
              ))
            )}
          </div>
        </Panel>
      </div>

      <div className="mt-5 grid gap-5 xl:grid-cols-3">
        <Panel title="Group">
          <div className="mt-1 flex items-center gap-3">
            <AvatarGroup>
              {Array.from({ length: 7 }).map((_, index) => (
                <Avatar key={index} size="md">
                  <AvatarImage src={avatarUrl} alt="" />
                  <AvatarFallback>AG</AvatarFallback>
                </Avatar>
              ))}
              <AvatarGroupCount size="md">+10</AvatarGroupCount>
            </AvatarGroup>
            <Avatar
              aria-label="Add member"
              className="border border-dashed border-[var(--bh-border-subtle)] bg-[var(--bh-bg-default)] text-[var(--bh-content-subtle)]"
              size="md"
            >
              <PlusIcon aria-hidden="true" className="size-4" />
            </Avatar>
          </div>
        </Panel>

        <Panel title="Identity Row">
          <IdentityRow size="xl" />
        </Panel>

        <Panel title="Compact Identity Row">
          <IdentityRow size="md" compact />
        </Panel>
      </div>

      <div className="mt-5 rounded-md border border-border bg-card p-4">
        <h3 className="text-sm font-semibold">Trigger Composition</h3>
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <Button variant="outline">
            <Avatar size="sm">
              <AvatarFallback>AG</AvatarFallback>
            </Avatar>
            Account
          </Button>
          <Button variant="secondary">
            <MailIcon data-icon="inline-start" />
            Message
            <Avatar size="sm">
              <AvatarFallback>ER</AvatarFallback>
              <AvatarStatus status="available" size="tiny" />
            </Avatar>
          </Button>
        </div>
      </div>
    </section>
  )
}

function Panel({
  children,
  title,
}: {
  children: ReactNode
  title: string
}) {
  return (
    <div className="rounded-md border border-border bg-card p-4">
      <h3 className="text-sm font-semibold">{title}</h3>
      <div className="mt-4">{children}</div>
    </div>
  )
}

function SizePreview({
  label,
  size,
}: {
  label: string
  size: AvatarSizeId
}) {
  const fallback = size === "2xs" || size === "xs" ? "A" : "AG"

  return (
    <div className="flex min-w-0 flex-col items-center gap-2">
      <Avatar data-audit-avatar size={size}>
        <AvatarFallback>{fallback}</AvatarFallback>
      </Avatar>
      <span className="max-w-full truncate text-xs text-[var(--bh-content-subtle)]">
        {label}
      </span>
    </div>
  )
}

function AvatarActionPreview({ action }: { action: AvatarActionId }) {
  return (
    <Avatar data-audit-avatar size="2xl">
      <AvatarImage src={avatarUrl} alt="Profile portrait" />
      <AvatarFallback>AG</AvatarFallback>
      <AvatarAction type={action} size="xlarge" />
    </Avatar>
  )
}

function IdentityRow({
  compact = false,
  size,
}: {
  compact?: boolean
  size: "md" | "xl"
}) {
  return (
    <div className="flex min-w-0 items-center gap-3">
      <Avatar size={size}>
        <AvatarImage src={avatarUrl} alt="John Doe" />
        <AvatarFallback>JD</AvatarFallback>
        <AvatarStatus status="available" size={compact ? "tiny" : "small"} />
      </Avatar>
      <div className="min-w-0">
        <p
          className={
            compact
              ? "truncate text-sm font-semibold text-[var(--bh-content-default)]"
              : "truncate text-base font-semibold text-[var(--bh-content-default)]"
          }
        >
          John Doe
        </p>
        <p
          className={
            compact
              ? "truncate text-xs text-[var(--bh-content-subtle)]"
              : "truncate text-sm text-[var(--bh-content-subtle)]"
          }
        >
          johndoe@example.com
        </p>
      </div>
    </div>
  )
}
