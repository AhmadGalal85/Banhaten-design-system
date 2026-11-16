import { MailIcon, PlusIcon } from "lucide-react"

import { portraits } from "../lib/portraits"
import { ComponentDocPage, type DocAlternative } from "./shared/component-doc-page"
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

const avatarUrl = portraits[0]
const groupPortraits = portraits.slice(0, 7)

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

const baseCode = `import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

export function AvatarBase() {
  return (
    <Avatar>
      <AvatarImage src={avatarUrl} alt="Ahmed Galal" />
      <AvatarFallback>AG</AvatarFallback>
    </Avatar>
  )
}`

const coreFormsCode = `<div className="flex flex-wrap items-center gap-4">
  <Avatar size="4xl">
    <AvatarImage src={avatarUrl} alt="Ahmed Galal" />
    <AvatarFallback>AG</AvatarFallback>
  </Avatar>
  <Avatar size="4xl">
    <AvatarFallback>AG</AvatarFallback>
  </Avatar>
  <Avatar size="4xl">
    <AvatarIcon />
  </Avatar>
  <Avatar shape="rounded" size="4xl">
    <AvatarImage src={avatarUrl} alt="Ahmed Galal" />
    <AvatarFallback>AG</AvatarFallback>
  </Avatar>
  <Avatar shape="rounded" size="4xl">
    <AvatarFallback>AG</AvatarFallback>
  </Avatar>
  <Avatar shape="rounded" size="4xl">
    <AvatarIcon />
  </Avatar>
</div>`

const statusCode = `<div className="flex flex-wrap items-center gap-5">
  <Avatar size="2xl">
    <AvatarIcon />
    <AvatarStatus status="offline" />
  </Avatar>
  <Avatar size="2xl">
    <AvatarImage src={avatarUrl} alt="Ahmed Galal" />
    <AvatarStatus status="available" />
  </Avatar>
  <Avatar size="2xl">
    <AvatarFallback>AG</AvatarFallback>
    <AvatarStatus status="busy" />
  </Avatar>
  <Avatar size="2xl">
    <AvatarFallback>AG</AvatarFallback>
    <AvatarStatus status="away" />
  </Avatar>
  <Avatar size="2xl">
    <AvatarFallback>AG</AvatarFallback>
    <AvatarStatus status="blocked" />
  </Avatar>
</div>`

const actionsCode = `<div className="flex flex-wrap items-center gap-5">
  {["custom", "edit", "verified", "remove"].map((action) => (
    <Avatar key={action} size="2xl">
      <AvatarImage src={avatarUrl} alt="Ahmed Galal" />
      <AvatarFallback>AG</AvatarFallback>
      <AvatarAction type={action} />
    </Avatar>
  ))}
</div>`

const sizesCode = `<div className="grid grid-cols-[repeat(auto-fit,minmax(56px,1fr))] items-end gap-4">
  {["2xs", "xs", "sm", "md", "lg", "xl", "2xl", "3xl", "4xl"].map((size) => (
    <div key={size} className="flex min-w-0 flex-col items-center gap-2">
      <Avatar size={size}>
        <AvatarFallback>AG</AvatarFallback>
      </Avatar>
      <span className="max-w-full truncate text-xs text-[var(--bh-content-subtle)]">
        {size}
      </span>
    </div>
  ))}
</div>`

const statusMatrixCode = `<div className="grid grid-cols-[repeat(5,minmax(24px,1fr))] gap-x-4 gap-y-3">
  {["xlarge", "large", "medium", "small", "xsmall", "tiny"].map((size) =>
    ["offline", "busy", "blocked", "available", "away"].map((status) => (
      <AvatarStatus
        key={size + status}
        className="static"
        size={size}
        status={status}
      />
    ))
  )}
</div>`

const actionMatrixCode = `<div className="grid grid-cols-[repeat(4,minmax(32px,1fr))] gap-x-4 gap-y-3">
  {["4xl", "3xl", "2xl", "xlarge", "large", "medium", "small", "xsmall", "tiny"].map(
    (size) =>
      ["custom", "edit", "verified", "remove"].map((action) => (
        <AvatarAction
          key={size + action}
          className="static translate-x-0 translate-y-0 rtl:translate-x-0"
          size={size}
          type={action}
        />
      ))
  )}
</div>`

const groupCode = `<div className="flex items-center gap-3">
  <AvatarGroup>
    {portraits.slice(0, 7).map((src) => (
      <Avatar key={src} size="md">
        <AvatarImage src={src} alt="" />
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
</div>`

const identityCode = `<div className="flex min-w-0 items-center gap-3">
  <Avatar size="xl">
    <AvatarImage src={avatarUrl} alt="Ahmed Galal" />
    <AvatarFallback>AG</AvatarFallback>
    <AvatarStatus status="available" />
  </Avatar>
  <div className="min-w-0">
    <p className="truncate text-base font-semibold text-[var(--bh-content-default)]">
      Ahmed Galal
    </p>
    <p className="truncate text-sm text-[var(--bh-content-subtle)]">
      ahmed@ahmedgalal.com
    </p>
  </div>
</div>`

const triggerCode = `<div className="flex flex-wrap items-center gap-3">
  <Button variant="outline">
    <Avatar size="sm">
      <AvatarImage src={portraits[0]} alt="" />
      <AvatarFallback>AG</AvatarFallback>
    </Avatar>
    Account
  </Button>
  <Button variant="outline">
    <MailIcon data-icon="inline-start" />
    Message
    <Avatar size="sm">
      <AvatarImage src={portraits[1]} alt="" />
      <AvatarFallback>MH</AvatarFallback>
      <AvatarStatus status="available" />
    </Avatar>
  </Button>
</div>`

const rtlCode = `<div dir="rtl" className="grid gap-5">
  <div className="flex min-w-0 items-center gap-3">
    <Avatar size="xl">
      <AvatarImage src={avatarUrl} alt="أحمد جلال" />
      <AvatarFallback>أج</AvatarFallback>
      <AvatarStatus status="available" />
    </Avatar>
    <div className="min-w-0">
      <p className="truncate text-base font-semibold text-[var(--bh-content-default)]">
        أحمد جلال
      </p>
      <p className="truncate text-sm text-[var(--bh-content-subtle)]">
        مصمم منتجات
      </p>
    </div>
  </div>
  <AvatarGroup>
    {portraits.slice(0, 4).map((src) => (
      <Avatar key={src} size="md">
        <AvatarImage src={src} alt="" />
        <AvatarFallback>أج</AvatarFallback>
      </Avatar>
    ))}
    <AvatarGroupCount dir="rtl" size="md">
      ١٠+
    </AvatarGroupCount>
  </AvatarGroup>
</div>`

export function AvatarPage({ tokens }: { tokens: Record<string, string> }) {
  return (
    <ComponentDocPage
      componentId="avatar"
      title="Avatar"
      description="Circular and rounded avatar forms: image, initials, and icon fallbacks, the full Figma size scale, status dots, call-to-action overlays, stacked groups, identity rows, trigger composition, and bilingual RTL layout."
      tokens={tokens}
      base={{
        children: (
          <Avatar data-audit-avatar>
            <AvatarImage src={avatarUrl} alt="Ahmed Galal" />
            <AvatarFallback>AG</AvatarFallback>
          </Avatar>
        ),
        code: baseCode,
        description:
          "A circular avatar at the default size with an image and an initials fallback. Everything below adds one axis of variation to this component.",
      }}
      anatomy={{
        description:
          "Measured from the avatar root across the Figma size scale. Scrub shape to swap the radius token and content to swap the fallback slot.",
        options: [
          {
            id: "size",
            label: "Size",
            values: avatarSizes.map((size) => ({
              id: size.id,
              label: size.id,
            })),
          },
          {
            id: "shape",
            label: "Shape",
            values: [
              { id: "circular", label: "Circular" },
              { id: "rounded", label: "Rounded" },
            ],
          },
          {
            id: "content",
            label: "Content",
            values: [
              { id: "initials", label: "Initials" },
              { id: "icon", label: "Icon" },
            ],
          },
        ],
        render: (selection) => (
          <Avatar
            shape={selection.shape as "circular" | "rounded"}
            size={selection.size as AvatarSizeId}
          >
            {selection.content === "icon" ? (
              <AvatarIcon data-anatomy-label="icon" />
            ) : (
              <AvatarFallback>
                {selection.size === "2xs" || selection.size === "xs"
                  ? "A"
                  : "AG"}
              </AvatarFallback>
            )}
          </Avatar>
        ),
      }}
      alternatives={avatarAlternatives}
    />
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
      <AvatarImage src={avatarUrl} alt="Ahmed Galal" />
      <AvatarFallback>AG</AvatarFallback>
      <AvatarAction type={action} />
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
        <AvatarImage src={avatarUrl} alt="Ahmed Galal" />
        <AvatarFallback>AG</AvatarFallback>
        <AvatarStatus status="available" />
      </Avatar>
      <div className="min-w-0">
        <p
          className={
            compact
              ? "truncate text-sm font-semibold text-[var(--bh-content-default)]"
              : "truncate text-base font-semibold text-[var(--bh-content-default)]"
          }
        >
          Ahmed Galal
        </p>
        <p
          className={
            compact
              ? "truncate text-xs text-[var(--bh-content-subtle)]"
              : "truncate text-sm text-[var(--bh-content-subtle)]"
          }
        >
          ahmed@ahmedgalal.com
        </p>
      </div>
    </div>
  )
}

const avatarAlternatives: DocAlternative[] = [
  {
    id: "core-forms",
    title: "Core forms",
    description:
      "Image, initials, and icon fallbacks in both shapes. Circular is the default; rounded swaps the radius token only.",
    code: coreFormsCode,
    children: (
      <div className="flex flex-wrap items-center gap-4">
        <Avatar data-audit-avatar size="4xl">
          <AvatarImage src={avatarUrl} alt="Ahmed Galal" />
          <AvatarFallback>AG</AvatarFallback>
        </Avatar>
        <Avatar data-audit-avatar size="4xl">
          <AvatarFallback>AG</AvatarFallback>
        </Avatar>
        <Avatar data-audit-avatar size="4xl">
          <AvatarIcon />
        </Avatar>
        <Avatar data-audit-avatar shape="rounded" size="4xl">
          <AvatarImage src={avatarUrl} alt="Ahmed Galal" />
          <AvatarFallback>AG</AvatarFallback>
        </Avatar>
        <Avatar data-audit-avatar shape="rounded" size="4xl">
          <AvatarFallback>AG</AvatarFallback>
        </Avatar>
        <Avatar data-audit-avatar shape="rounded" size="4xl">
          <AvatarIcon />
        </Avatar>
      </div>
    ),
  },
  {
    id: "status",
    title: "Status",
    description:
      "Presence dots pinned to the inline-end bottom corner, with a ring drawn in the page background so they read on any surface.",
    code: statusCode,
    children: (
      <div className="flex flex-wrap items-center gap-5">
        {statusSamples.map((sample) => (
          <Avatar key={sample.status} data-audit-avatar size="2xl">
            {sample.showIcon ? (
              <AvatarIcon />
            ) : sample.status === "available" ? (
              <AvatarImage src={avatarUrl} alt="Ahmed Galal" />
            ) : (
              <AvatarFallback>{sample.fallback}</AvatarFallback>
            )}
            <AvatarStatus status={sample.status} />
          </Avatar>
        ))}
      </div>
    ),
  },
  {
    id: "actions",
    title: "Call to action",
    description:
      "Overlay affordances at the inline-end top corner: custom, edit, verified, and remove.",
    code: actionsCode,
    children: (
      <div className="flex flex-wrap items-center gap-5">
        {avatarActions.map((action) => (
          <AvatarActionPreview key={action.id} action={action.id} />
        ))}
      </div>
    ),
  },
  {
    id: "sizes",
    title: "Size scale",
    description:
      "Nine sizes from 2xs to 4xl. Each size drives the avatar box, the fallback type scale, and the icon size from one token set.",
    code: sizesCode,
    children: (
      <div className="grid w-full grid-cols-[repeat(auto-fit,minmax(56px,1fr))] items-end gap-4">
        {avatarSizes.map((size) => (
          <SizePreview key={size.id} size={size.id} label={size.label} />
        ))}
      </div>
    ),
  },
  {
    id: "status-matrix",
    title: "Status dot matrix",
    description:
      "Every status tone across every dot size, rendered inline so the ring width and dot size can be compared directly.",
    code: statusMatrixCode,
    children: (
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
    ),
  },
  {
    id: "action-matrix",
    title: "Call-to-action matrix",
    description:
      "Every action type across every action size, with the corner offset neutralized so the badge geometry is measurable.",
    code: actionMatrixCode,
    children: (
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
    ),
  },
  {
    id: "group",
    title: "Group",
    description:
      "Stacked avatars with a logical negative inline-start offset, an overflow count, and a dashed add-member affordance.",
    code: groupCode,
    children: (
      <div className="flex items-center gap-3">
        <AvatarGroup>
          {groupPortraits.map((src) => (
            <Avatar key={src} size="md">
              <AvatarImage src={src} alt="" />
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
    ),
  },
  {
    id: "identity",
    title: "Identity rows",
    description:
      "The standard and compact profile rows: xl and md, each with the status dot size Figma pairs with that avatar size, and the md row on a tighter type scale.",
    code: identityCode,
    children: (
      <div className="grid w-full gap-5 sm:grid-cols-2">
        <IdentityRow size="xl" />
        <IdentityRow size="md" compact />
      </div>
    ),
  },
  {
    id: "trigger",
    title: "Trigger composition",
    description:
      "Avatars nested inside buttons keep their own ring and status dot while inheriting the button's content gap.",
    code: triggerCode,
    children: (
      <div className="flex flex-wrap items-center gap-3">
        <Button variant="outline">
          <Avatar size="sm">
            <AvatarImage src={portraits[0]} alt="" />
            <AvatarFallback>AG</AvatarFallback>
          </Avatar>
          Account
        </Button>
        <Button variant="outline">
          <MailIcon data-icon="inline-start" />
          Message
          <Avatar size="sm">
            <AvatarImage src={portraits[1]} alt="" />
            <AvatarFallback>MH</AvatarFallback>
            <AvatarStatus status="available" />
          </Avatar>
        </Button>
      </div>
    ),
  },
  {
    id: "rtl",
    title: "RTL",
    description:
      "Arabic identity copy mirrors the status dot, the action corner, and the group stacking order without any per-locale overrides.",
    code: rtlCode,
    children: (
      <div dir="rtl" className="grid w-full gap-5">
        <div className="flex min-w-0 items-center gap-3">
          <Avatar data-audit-avatar size="xl">
            <AvatarImage src={avatarUrl} alt="أحمد جلال" />
            <AvatarFallback>أج</AvatarFallback>
            <AvatarStatus status="available" />
          </Avatar>
          <div className="min-w-0">
            <p className="truncate text-base font-semibold text-[var(--bh-content-default)]">
              أحمد جلال
            </p>
            <p className="truncate text-sm text-[var(--bh-content-subtle)]">
              مصمم منتجات
            </p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-5">
          <Avatar data-audit-avatar size="2xl">
            <AvatarFallback>أج</AvatarFallback>
            <AvatarAction type="edit" />
          </Avatar>
          <Avatar data-audit-avatar size="2xl">
            <AvatarFallback>نف</AvatarFallback>
            <AvatarStatus status="busy" />
          </Avatar>
          <AvatarGroup>
            {portraits.slice(0, 4).map((src) => (
              <Avatar key={src} size="md">
                <AvatarImage src={src} alt="" />
                <AvatarFallback>أج</AvatarFallback>
              </Avatar>
            ))}
            <AvatarGroupCount dir="rtl" size="md">
              ١٠+
            </AvatarGroupCount>
          </AvatarGroup>
        </div>
      </div>
    ),
  },
]
