import {
  ArrowOutward as ArrowOutwardIcon,
  Bookmark as BookmarkIcon,
  ChevronRight as ChevronRightIcon,
  TrendingUp as TrendingUpIcon,
  Verified as VerifiedIcon,
} from "@nine-thirty-five/material-symbols-react/rounded/500"

import { ComponentDocPage, type DocAlternative } from "./shared/component-doc-page"
import { Badge } from "@/components/ui/badge"
import { Spinner } from "@/components/ui/spinner"
import {
  badgeSizes,
  badgeStyles,
  badgeTypes,
} from "./shared/specs"

const baseCode = `import { Badge } from "@/components/ui/badge"

export function BadgeBase() {
  return <Badge>Badge</Badge>
}`

export function BadgePage({ tokens }: { tokens: Record<string, string> }) {
  return (
    <ComponentDocPage
      componentId="badge"
      title="Badge"
      description="A small label for a status, a category or a count."
      tokens={tokens}
      base={{
        children: <Badge data-audit-badge>Badge</Badge>,
        code: baseCode,
      }}
      anatomy={{
        options: [
          {
            id: "size",
            label: "Size",
            values: badgeSizes.map((size) => ({
              id: size.id,
              label: size.id,
            })),
          },
          {
            id: "type",
            label: "Type",
            values: badgeTypes
              .filter((type) => type.id !== "flag")
              .map((type) => ({ id: type.id, label: type.label })),
          },
          {
            id: "style",
            label: "Style",
            values: badgeStyles.map((style) => ({
              id: style.id,
              label: style.label,
            })),
          },
        ],
        render: (selection) => (
          <Badge
            badgeStyle={selection.style as "light" | "outline" | "solid"}
            size={selection.size as "sm" | "lg"}
            type={
              selection.type as
                | "default"
                | "leading-icon"
                | "trailing-icon"
                | "dot"
            }
          >
            {selection.type === "leading-icon" && (
              <VerifiedIcon data-anatomy-label="icon" data-icon="inline-start" />
            )}
            Badge
            {selection.type === "trailing-icon" && (
              <ArrowOutwardIcon
                data-anatomy-label="icon"
                data-icon="inline-end"
                data-rtl-flip="true"
              />
            )}
          </Badge>
        ),
      }}
      alternatives={badgeAlternatives}
    />
  )
}

/* ------------------------------------------------------------------ */
/* Examples, one per variation                                         */
/* ------------------------------------------------------------------ */

const colors = [
  "neutral",
  "blue",
  "green",
  "amber",
  "danger",
  "purple",
  "fuchsia",
  "rose",
  "sky",
  "golden",
] as const

const badgeAlternatives: DocAlternative[] = [
  {
    id: "styles",
    title: "Styles",
    code: `<div className="flex flex-wrap items-center gap-2">
  <Badge badgeStyle="light">Light</Badge>
  <Badge badgeStyle="outline">Outline</Badge>
  <Badge badgeStyle="solid">Solid</Badge>
</div>`,
    children: (
      <div className="flex flex-wrap items-center gap-2">
        <Badge data-audit-badge badgeStyle="light">Light</Badge>
        <Badge data-audit-badge badgeStyle="outline">Outline</Badge>
        <Badge data-audit-badge badgeStyle="solid">Solid</Badge>
      </div>
    ),
  },
  {
    id: "colors",
    title: "Colors",
    code: `const colors = [
  "neutral",
  "blue",
  "green",
  "amber",
  "danger",
  "purple",
  "fuchsia",
  "rose",
  "sky",
  "golden",
] as const

return (
  <div className="flex flex-wrap items-center gap-2">
    {colors.map((color) => (
      <Badge key={color} color={color}>
        {color}
      </Badge>
    ))}
  </div>
)`,
    children: (
      <div className="flex flex-wrap items-center gap-2">
        {colors.map((color) => (
          <Badge key={color} data-audit-badge color={color}>
            {color}
          </Badge>
        ))}
      </div>
    ),
  },
  {
    id: "sizes",
    title: "Sizes",
    code: `<div className="flex flex-wrap items-center gap-2">
  <Badge size="sm">Small</Badge>
  <Badge size="lg">Large</Badge>
</div>`,
    children: (
      <div className="flex flex-wrap items-center gap-2">
        <Badge data-audit-badge size="sm">Small</Badge>
        <Badge data-audit-badge size="lg">Large</Badge>
      </div>
    ),
  },
  {
    id: "icons",
    title: "Leading icon",
    code: `import {
  Bookmark as BookmarkIcon,
  Verified as VerifiedIcon,
} from "@nine-thirty-five/material-symbols-react/rounded/500"

<div className="flex flex-wrap items-center gap-2">
  <Badge badgeStyle="solid" color="green" type="leading-icon">
    <VerifiedIcon data-icon="inline-start" />
    Verified
  </Badge>
  <Badge badgeStyle="outline" type="leading-icon">
    <BookmarkIcon data-icon="inline-start" />
    Saved
  </Badge>
</div>`,
    children: (
      <div className="flex flex-wrap items-center gap-2">
        <Badge data-audit-badge badgeStyle="solid" color="green" type="leading-icon">
          <VerifiedIcon data-icon="inline-start" />
          Verified
        </Badge>
        <Badge data-audit-badge badgeStyle="outline" type="leading-icon">
          <BookmarkIcon data-icon="inline-start" />
          Saved
        </Badge>
      </div>
    ),
  },
  {
    id: "trailing-icon",
    title: "Trailing icon",
    code: `import { TrendingUp as TrendingUpIcon } from "@nine-thirty-five/material-symbols-react/rounded/500"

<Badge color="green" type="trailing-icon">
  Sales up 12%
  <TrendingUpIcon data-icon="inline-end" data-rtl-flip="true" />
</Badge>`,
    children: (
      <Badge data-audit-badge color="green" type="trailing-icon">
        Sales up 12%
        <TrendingUpIcon data-icon="inline-end" data-rtl-flip="true" />
      </Badge>
    ),
  },
  {
    id: "dot",
    title: "Dot",
    code: `<div className="flex flex-wrap items-center gap-2">
  <Badge color="green" type="dot">Online</Badge>
  <Badge color="amber" type="dot">Away</Badge>
  <Badge color="purple" type="dot">Live</Badge>
</div>`,
    children: (
      <div className="flex flex-wrap items-center gap-2">
        <Badge data-audit-badge color="green" type="dot">Online</Badge>
        <Badge data-audit-badge color="amber" type="dot">Away</Badge>
        <Badge data-audit-badge color="purple" type="dot">Live</Badge>
      </div>
    ),
  },
  {
    id: "loading",
    title: "Loading",
    code: `import { Spinner } from "@/components/ui/spinner"

<Badge color="sky" type="leading-icon">
  <Spinner data-icon="inline-start" />
  Syncing
</Badge>`,
    children: (
      <Badge data-audit-badge color="sky" type="leading-icon">
        <Spinner data-icon="inline-start" />
        Syncing
      </Badge>
    ),
  },
  {
    id: "invalid",
    title: "Invalid",
    code: `<Badge aria-invalid badgeStyle="outline" color="danger">
  Needs review
</Badge>`,
    children: (
      <Badge data-audit-badge aria-invalid badgeStyle="outline" color="danger">
        Needs review
      </Badge>
    ),
  },
  {
    id: "numeric",
    title: "Count",
    code: `<div className="flex flex-wrap items-center gap-2">
  <Badge color="rose" showNumber>
    2
  </Badge>
  <Badge color="blue" showNumber>
    12
  </Badge>
</div>`,
    children: (
      <div className="flex flex-wrap items-center gap-2">
        <Badge data-audit-badge color="rose" showNumber>
          2
        </Badge>
        <Badge data-audit-badge color="blue" showNumber>
          12
        </Badge>
      </div>
    ),
  },
  {
    id: "link",
    title: "As a link",
    code: `import { ArrowOutward as ArrowOutwardIcon } from "@nine-thirty-five/material-symbols-react/rounded/500"

<Badge asChild badgeStyle="outline" color="blue" type="trailing-icon">
  <a href="#badge">
    Open
    <ArrowOutwardIcon data-icon="inline-end" data-rtl-flip="true" />
  </a>
</Badge>`,
    children: (
      <Badge
        data-audit-badge
        asChild
        badgeStyle="outline"
        color="blue"
        type="trailing-icon"
      >
        <a href="#badge">
          Open
          <ArrowOutwardIcon data-icon="inline-end" data-rtl-flip="true" />
        </a>
      </Badge>
    ),
  },
  {
    id: "split-action",
    title: "Split action",
    code: `import { ChevronRight as ChevronRightIcon } from "@nine-thirty-five/material-symbols-react/rounded/500"

<div className="flex flex-wrap items-center gap-2">
  <Badge asChild color="blue" splitAction type="trailing-icon">
    <a href="#badge">
      In progress
      <ChevronRightIcon aria-hidden="true" data-icon="inline-end" data-rtl-flip="true" />
    </a>
  </Badge>
  <Badge asChild color="green" splitAction type="trailing-icon">
    <a href="#badge">
      Completed
      <ChevronRightIcon aria-hidden="true" data-icon="inline-end" data-rtl-flip="true" />
    </a>
  </Badge>
</div>`,
    children: (
      <div className="flex flex-wrap items-center gap-2">
        <Badge
          data-audit-badge
          data-audit-split-action
          asChild
          color="blue"
          splitAction
          type="trailing-icon"
        >
          <a href="#badge">
            In progress
            <ChevronRightIcon aria-hidden="true" data-icon="inline-end" data-rtl-flip="true" />
          </a>
        </Badge>
        <Badge
          data-audit-badge
          data-audit-split-action
          asChild
          color="green"
          splitAction
          type="trailing-icon"
        >
          <a href="#badge">
            Completed
            <ChevronRightIcon aria-hidden="true" data-icon="inline-end" data-rtl-flip="true" />
          </a>
        </Badge>
      </div>
    ),
  },
  {
    id: "rtl",
    title: "Right to left",
    code: `import {
  ChevronRight as ChevronRightIcon,
  Verified as VerifiedIcon,
} from "@nine-thirty-five/material-symbols-react/rounded/500"

<div dir="rtl" className="flex flex-wrap items-center gap-2">
  <Badge badgeStyle="solid" color="blue" dir="rtl">
    نشط
  </Badge>
  <Badge badgeStyle="solid" color="green" dir="rtl" type="leading-icon">
    <VerifiedIcon data-icon="inline-start" />
    متحقق
  </Badge>
  <Badge asChild color="amber" dir="rtl" splitAction type="trailing-icon">
    <a href="#badge">
      قيد المراجعة
      <ChevronRightIcon aria-hidden="true" data-icon="inline-end" data-rtl-flip="true" />
    </a>
  </Badge>
</div>`,
    children: (
      <div dir="rtl" className="flex flex-wrap items-center gap-2">
        <Badge data-audit-badge badgeStyle="solid" color="blue" dir="rtl">
          نشط
        </Badge>
        <Badge
          data-audit-badge
          badgeStyle="solid"
          color="green"
          dir="rtl"
          type="leading-icon"
        >
          <VerifiedIcon data-icon="inline-start" />
          متحقق
        </Badge>
        <Badge
          data-audit-badge
          data-audit-split-action
          asChild
          color="amber"
          dir="rtl"
          splitAction
          type="trailing-icon"
        >
          <a href="#badge">
            قيد المراجعة
            <ChevronRightIcon aria-hidden="true" data-icon="inline-end" data-rtl-flip="true" />
          </a>
        </Badge>
      </div>
    ),
  },
]
