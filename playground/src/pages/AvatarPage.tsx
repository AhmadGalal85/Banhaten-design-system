import { Mail as MailIcon } from "@nine-thirty-five/material-symbols-react/rounded/500"

import { castPortrait } from "../lib/portraits"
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
  type AvatarSizeId,
} from "./shared/specs"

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
      <AvatarImage src="/avatars/avatar-01.jpg" alt="Ahmed Galal" />
      <AvatarFallback>AG</AvatarFallback>
    </Avatar>
  )
}`

export function AvatarPage({ tokens }: { tokens: Record<string, string> }) {
  return (
    <ComponentDocPage
      componentId="avatar"
      title="Avatar"
      description="A picture, initials or icon that stands for a person or a team."
      tokens={tokens}
      base={{
        children: (
          <Avatar data-audit-avatar>
            <AvatarImage src={castPortrait("Ahmed Galal")} alt="Ahmed Galal" />
            <AvatarFallback>AG</AvatarFallback>
          </Avatar>
        ),
        code: baseCode,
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

/* ------------------------------------------------------------------ */
/* Examples, one per variation                                         */
/* ------------------------------------------------------------------ */

const sizes = ["2xs", "xs", "sm", "md", "lg", "xl", "2xl", "3xl", "4xl"] as const

const statusPeople = [
  { status: "available", name: "Menna Hassan", initials: "MH" },
  { status: "busy", name: "Malek Adel", initials: "MA" },
  { status: "away", name: "Laila Mansour", initials: "LM" },
  { status: "offline", name: "Wesam Tarek", initials: "WT" },
  { status: "blocked", name: "Salma Nabil", initials: "SN" },
] as const

const actions = ["custom", "edit", "verified", "remove"] as const

const team = [
  "Ahmed Galal",
  "Menna Hassan",
  "Malek Adel",
  "Laila Mansour",
  "Wesam Tarek",
]

const avatarAlternatives: DocAlternative[] = [
  {
    id: "sizes",
    title: "Sizes",
    code: `const sizes = ["2xs", "xs", "sm", "md", "lg", "xl", "2xl", "3xl", "4xl"] as const

return (
  <div className="flex flex-wrap items-end gap-4">
    {sizes.map((size) => (
      <div key={size} className="flex flex-col items-center gap-2">
        <Avatar size={size}>
          <AvatarImage src="/avatars/avatar-01.jpg" alt="Ahmed Galal" />
          <AvatarFallback>AG</AvatarFallback>
        </Avatar>
        <span className="text-xs text-[var(--bh-content-subtle)]">{size}</span>
      </div>
    ))}
  </div>
)`,
    children: (
      <div className="flex flex-wrap items-end gap-4">
        {sizes.map((size) => (
          <div key={size} className="flex flex-col items-center gap-2">
            <Avatar data-audit-avatar size={size}>
              <AvatarImage src={castPortrait("Ahmed Galal")} alt="Ahmed Galal" />
              <AvatarFallback>AG</AvatarFallback>
            </Avatar>
            <span className="text-xs text-[var(--bh-content-subtle)]">{size}</span>
          </div>
        ))}
      </div>
    ),
  },
  {
    id: "initials",
    title: "Initials",
    code: `<div className="flex flex-wrap items-center gap-4">
  <Avatar size="xl">
    <AvatarFallback>MH</AvatarFallback>
  </Avatar>
  <Avatar size="2xl">
    <AvatarFallback>MH</AvatarFallback>
  </Avatar>
  <Avatar size="4xl">
    <AvatarFallback>MH</AvatarFallback>
  </Avatar>
</div>`,
    children: (
      <div className="flex flex-wrap items-center gap-4">
        <Avatar data-audit-avatar size="xl">
          <AvatarFallback>MH</AvatarFallback>
        </Avatar>
        <Avatar data-audit-avatar size="2xl">
          <AvatarFallback>MH</AvatarFallback>
        </Avatar>
        <Avatar data-audit-avatar size="4xl">
          <AvatarFallback>MH</AvatarFallback>
        </Avatar>
      </div>
    ),
  },
  {
    id: "icon",
    title: "Icon",
    code: `<div className="flex flex-wrap items-center gap-4">
  <Avatar size="xl">
    <AvatarIcon />
  </Avatar>
  <Avatar size="2xl">
    <AvatarIcon />
  </Avatar>
  <Avatar size="4xl">
    <AvatarIcon />
  </Avatar>
</div>`,
    children: (
      <div className="flex flex-wrap items-center gap-4">
        <Avatar data-audit-avatar size="xl">
          <AvatarIcon />
        </Avatar>
        <Avatar data-audit-avatar size="2xl">
          <AvatarIcon />
        </Avatar>
        <Avatar data-audit-avatar size="4xl">
          <AvatarIcon />
        </Avatar>
      </div>
    ),
  },
  {
    id: "core-forms",
    title: "Shapes",
    code: `<div className="flex flex-wrap items-center gap-4">
  <Avatar shape="circular" size="4xl">
    <AvatarImage src="/avatars/avatar-01.jpg" alt="Ahmed Galal" />
    <AvatarFallback>AG</AvatarFallback>
  </Avatar>
  <Avatar shape="rounded" size="4xl">
    <AvatarImage src="/avatars/avatar-01.jpg" alt="Ahmed Galal" />
    <AvatarFallback>AG</AvatarFallback>
  </Avatar>
</div>`,
    children: (
      <div className="flex flex-wrap items-center gap-4">
        <Avatar data-audit-avatar shape="circular" size="4xl">
          <AvatarImage src={castPortrait("Ahmed Galal")} alt="Ahmed Galal" />
          <AvatarFallback>AG</AvatarFallback>
        </Avatar>
        <Avatar data-audit-avatar shape="rounded" size="4xl">
          <AvatarImage src={castPortrait("Ahmed Galal")} alt="Ahmed Galal" />
          <AvatarFallback>AG</AvatarFallback>
        </Avatar>
      </div>
    ),
  },
  {
    id: "status",
    title: "Status",
    code: `const statusPeople = [
  { status: "available", name: "Menna Hassan", initials: "MH", src: "/avatars/avatar-02.jpg" },
  { status: "busy", name: "Malek Adel", initials: "MA", src: "/avatars/avatar-03.jpg" },
  { status: "away", name: "Laila Mansour", initials: "LM", src: "/avatars/avatar-04.jpg" },
  { status: "offline", name: "Wesam Tarek", initials: "WT", src: "/avatars/avatar-05.jpg" },
  { status: "blocked", name: "Salma Nabil", initials: "SN", src: "/avatars/avatar-06.jpg" },
] as const

return (
  <div className="flex flex-wrap items-center gap-5">
    {statusPeople.map((person) => (
      <Avatar key={person.status} size="2xl">
        <AvatarImage src={person.src} alt={person.name} />
        <AvatarFallback>{person.initials}</AvatarFallback>
        <AvatarStatus status={person.status} />
      </Avatar>
    ))}
  </div>
)`,
    children: (
      <div className="flex flex-wrap items-center gap-5">
        {statusPeople.map((person) => (
          <Avatar key={person.status} data-audit-avatar size="2xl">
            <AvatarImage src={castPortrait(person.name)} alt={person.name} />
            <AvatarFallback>{person.initials}</AvatarFallback>
            <AvatarStatus status={person.status} />
          </Avatar>
        ))}
      </div>
    ),
  },
  {
    id: "actions",
    title: "Actions",
    code: `const actions = ["custom", "edit", "verified", "remove"] as const

return (
  <div className="flex flex-wrap items-center gap-5">
    {actions.map((action) => (
      <Avatar key={action} size="2xl">
        <AvatarImage src="/avatars/avatar-01.jpg" alt="Ahmed Galal" />
        <AvatarFallback>AG</AvatarFallback>
        <AvatarAction type={action} />
      </Avatar>
    ))}
  </div>
)`,
    children: (
      <div className="flex flex-wrap items-center gap-5">
        {actions.map((action) => (
          <Avatar key={action} data-audit-avatar size="2xl">
            <AvatarImage src={castPortrait("Ahmed Galal")} alt="Ahmed Galal" />
            <AvatarFallback>AG</AvatarFallback>
            <AvatarAction type={action} />
          </Avatar>
        ))}
      </div>
    ),
  },
  {
    id: "group",
    title: "Group",
    code: `const team = [
  { name: "Ahmed Galal", src: "/avatars/avatar-01.jpg" },
  { name: "Menna Hassan", src: "/avatars/avatar-02.jpg" },
  { name: "Malek Adel", src: "/avatars/avatar-03.jpg" },
  { name: "Laila Mansour", src: "/avatars/avatar-04.jpg" },
  { name: "Wesam Tarek", src: "/avatars/avatar-05.jpg" },
]

return (
  <AvatarGroup>
    {team.map(({ name, src }) => (
      <Avatar key={name} size="md">
        <AvatarImage src={src} alt={name} />
        <AvatarFallback>{name.slice(0, 1)}</AvatarFallback>
      </Avatar>
    ))}
    <AvatarGroupCount size="md">+10</AvatarGroupCount>
  </AvatarGroup>
)`,
    children: (
      <AvatarGroup>
        {team.map((name) => (
          <Avatar key={name} size="md">
            <AvatarImage src={castPortrait(name)} alt={name} />
            <AvatarFallback>{name.slice(0, 1)}</AvatarFallback>
          </Avatar>
        ))}
        <AvatarGroupCount size="md">+10</AvatarGroupCount>
      </AvatarGroup>
    ),
  },
  {
    id: "identity",
    title: "With name",
    code: `<div className="flex min-w-0 items-center gap-3">
  <Avatar size="xl">
    <AvatarImage src="/avatars/avatar-01.jpg" alt="" />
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
</div>`,
    children: (
      <div className="flex min-w-0 items-center gap-3">
        <Avatar data-audit-avatar size="xl">
          <AvatarImage src={castPortrait("Ahmed Galal")} alt="" />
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
      </div>
    ),
  },
  {
    id: "trigger",
    title: "In a button",
    code: `import { Mail as MailIcon } from "@nine-thirty-five/material-symbols-react/rounded/500"

<div className="flex flex-wrap items-center gap-3">
  <Button variant="outline">
    <Avatar size="sm">
      <AvatarImage src="/avatars/avatar-01.jpg" alt="" />
      <AvatarFallback>AG</AvatarFallback>
    </Avatar>
    Account
  </Button>
  <Button variant="outline">
    <MailIcon data-icon="inline-start" />
    Message
    <Avatar size="sm">
      <AvatarImage src="/avatars/avatar-02.jpg" alt="" />
      <AvatarFallback>MH</AvatarFallback>
      <AvatarStatus status="available" />
    </Avatar>
  </Button>
</div>`,
    children: (
      <div className="flex flex-wrap items-center gap-3">
        <Button variant="outline">
          <Avatar size="sm">
            <AvatarImage src={castPortrait("Ahmed Galal")} alt="" />
            <AvatarFallback>AG</AvatarFallback>
          </Avatar>
          Account
        </Button>
        <Button variant="outline">
          <MailIcon data-icon="inline-start" />
          Message
          <Avatar size="sm">
            <AvatarImage src={castPortrait("Menna Hassan")} alt="" />
            <AvatarFallback>MH</AvatarFallback>
            <AvatarStatus status="available" />
          </Avatar>
        </Button>
      </div>
    ),
  },
  {
    id: "rtl",
    title: "Right to left",
    code: `<div dir="rtl" className="grid gap-5">
  <div className="flex min-w-0 items-center gap-3">
    <Avatar size="xl">
      <AvatarImage src="/avatars/avatar-01.jpg" alt="" />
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
    <Avatar size="2xl">
      <AvatarImage src="/avatars/avatar-07.jpg" alt="نجيب فوزي" />
      <AvatarFallback>نف</AvatarFallback>
      <AvatarAction type="edit" />
    </Avatar>
    <AvatarGroup>
      {["01", "02", "03", "04"].map((portrait) => (
        <Avatar key={portrait} size="md">
          <AvatarImage src={\`/avatars/avatar-\${portrait}.jpg\`} alt="" />
          <AvatarFallback>أ</AvatarFallback>
        </Avatar>
      ))}
      <AvatarGroupCount dir="rtl" size="md">
        ١٠+
      </AvatarGroupCount>
    </AvatarGroup>
  </div>
</div>`,
    children: (
      <div dir="rtl" className="grid w-full gap-5">
        <div className="flex min-w-0 items-center gap-3">
          <Avatar data-audit-avatar size="xl">
            <AvatarImage src={castPortrait("Ahmed Galal")} alt="" />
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
            <AvatarImage src={castPortrait("Naguib Fawzy")} alt="نجيب فوزي" />
            <AvatarFallback>نف</AvatarFallback>
            <AvatarAction type="edit" />
          </Avatar>
          <AvatarGroup>
            {["Ahmed Galal", "Menna Hassan", "Malek Adel", "Laila Mansour"].map((name) => (
              <Avatar key={name} size="md">
                <AvatarImage src={castPortrait(name)} alt="" />
                <AvatarFallback>أ</AvatarFallback>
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
  {
    id: "status-matrix",
    title: "Status dot matrix",
    code: `<div className="grid grid-cols-[repeat(5,minmax(24px,1fr))] gap-x-4 gap-y-3">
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
</div>`,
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
    code: `<div className="grid grid-cols-[repeat(4,minmax(32px,1fr))] gap-x-4 gap-y-3">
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
</div>`,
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
]
