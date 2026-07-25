import * as React from "react"
import {
  ArrowUpRightIcon,
  BadgeCheckIcon,
  BookmarkIcon,
  ChevronRightIcon,
} from "lucide-react"

import { ComponentDocPage, type DocAlternative } from "./shared/component-doc-page"
import { Badge } from "@/components/ui/badge"
import { Spinner } from "@/components/ui/spinner"
import {
  badgeColors,
  badgeSizes,
  badgeStyles,
  badgeTypes,
} from "./shared/specs"

const baseCode = `import { Badge } from "@/components/ui/badge"

export function BadgeBase() {
  return <Badge>Badge</Badge>
}`

const stylesCode = `<div className="flex flex-wrap items-center gap-2">
  <Badge badgeStyle="light">Light</Badge>
  <Badge badgeStyle="outline">Outline</Badge>
  <Badge badgeStyle="solid">Solid</Badge>
</div>`

const colorsCode = `<div className="flex flex-wrap items-center gap-2">
  {["neutral", "blue", "green", "amber", "danger", "purple", "fuchsia", "rose", "sky", "golden"].map(
    (color) => (
      <Badge key={color} color={color}>
        {color}
      </Badge>
    )
  )}
</div>`

const sizesCode = `<div className="flex flex-wrap items-center gap-2">
  <Badge size="sm">Small</Badge>
  <Badge size="lg">Large</Badge>
</div>`

const iconsCode = `<div className="flex flex-wrap items-center gap-2">
  <Badge badgeStyle="solid" color="green" type="leading-icon">
    <BadgeCheckIcon data-icon="inline-start" />
    Verified
  </Badge>
  <Badge badgeStyle="outline" type="leading-icon">
    <BookmarkIcon data-icon="inline-start" />
    Bookmark
  </Badge>
  <Badge color="sky" type="leading-icon">
    <Spinner data-icon="inline-start" />
    Syncing
  </Badge>
  <Badge color="purple" type="dot">
    Live
  </Badge>
</div>`

const numericCode = `<div className="flex flex-wrap items-center gap-2">
  <Badge color="rose" showNumber>
    2
  </Badge>
  <Badge color="blue" showNumber>
    12
  </Badge>
</div>`

const linkCode = `<Badge asChild badgeStyle="outline" color="blue" type="trailing-icon">
  <a href="#badge">
    Open
    <ArrowUpRightIcon data-icon="inline-end" data-rtl-flip="true" />
  </a>
</Badge>`

const splitActionCode = `<Badge asChild color="blue" splitAction type="trailing-icon">
  <a href="#badge">
    In progress
    <ChevronRightIcon aria-hidden="true" data-icon="inline-end" data-rtl-flip="true" />
  </a>
</Badge>`

const rtlCode = `<div dir="rtl" className="flex flex-wrap items-center gap-2">
  <Badge badgeStyle="solid" color="blue" dir="rtl">
    نشط
  </Badge>
  <Badge badgeStyle="solid" color="green" dir="rtl" type="leading-icon">
    <BadgeCheckIcon data-icon="inline-start" />
    متحقق
  </Badge>
  <Badge color="amber" dir="rtl">
    قيد المراجعة
  </Badge>
</div>`

export function BadgePage({ tokens }: { tokens: Record<string, string> }) {
  return (
    <ComponentDocPage
      componentId="badge"
      title="Badge"
      description="Status labels and metadata chips: styles, accent colors, sizes, icon and dot composition, numeric counters, link and split-action behavior, and bilingual RTL layout."
      tokens={tokens}
      base={{
        children: <Badge data-audit-badge>Badge</Badge>,
        code: baseCode,
        description:
          "A neutral light badge with no options applied. Everything below adds one axis of variation to this component.",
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
              <BadgeCheckIcon data-anatomy-label="icon" data-icon="inline-start" />
            )}
            Badge
            {selection.type === "trailing-icon" && (
              <ArrowUpRightIcon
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

const badgeAlternatives: DocAlternative[] = [
  {
    id: "styles",
    title: "Styles",
    description:
      "Light, outline, and solid emphasis levels. Light is the default and carries the lowest visual weight.",
    code: stylesCode,
    children: (
      <div className="flex flex-wrap items-center gap-2">
        {badgeStyles.map((style) => (
          <Badge key={style.id} data-audit-badge badgeStyle={style.id}>
            {style.label}
          </Badge>
        ))}
      </div>
    ),
  },
  {
    id: "colors",
    title: "Colors",
    description:
      "Ten accent colors, each rendered across all three styles so the pairing stays legible in both color modes.",
    code: colorsCode,
    children: (
      <div className="grid w-full gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {badgeColors.map((color) => (
          <div
            key={color.id}
            className="grid min-w-0 gap-2 rounded-md border border-border bg-background p-3"
          >
            <div className="flex min-w-0 items-start justify-between gap-3">
              <p className="text-sm font-medium">{color.label}</p>
              <p className="text-xs text-muted-foreground">{color.id}</p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {badgeStyles.map((style) => (
                <Badge
                  key={`${color.id}-${style.id}`}
                  data-audit-badge
                  badgeStyle={style.id}
                  color={color.id}
                >
                  {style.label}
                </Badge>
              ))}
            </div>
          </div>
        ))}
      </div>
    ),
  },
  {
    id: "sizes",
    title: "Sizes",
    description:
      "Small and large. Both keep a pill radius; only height, padding, and type scale change.",
    code: sizesCode,
    children: (
      <div className="flex flex-wrap items-center gap-2">
        {badgeSizes.map((size) => (
          <Badge
            key={size.id}
            data-audit-badge
            data-size={size.id}
            size={size.id}
          >
            {size.label}
          </Badge>
        ))}
      </div>
    ),
  },
  {
    id: "icons",
    title: "Icons and dots",
    description:
      "Leading icons, spinners, and status dots. Icons inherit the badge content color and flip with direction when marked.",
    code: iconsCode,
    children: (
      <div className="flex flex-wrap items-center gap-2">
        <Badge
          data-audit-badge
          badgeStyle="solid"
          color="green"
          type="leading-icon"
        >
          <BadgeCheckIcon data-icon="inline-start" />
          Verified
        </Badge>
        <Badge
          data-audit-badge
          badgeStyle="outline"
          color="neutral"
          type="leading-icon"
        >
          <BookmarkIcon data-icon="inline-start" />
          Bookmark
        </Badge>
        <Badge data-audit-badge color="sky" type="leading-icon">
          <Spinner data-icon="inline-start" />
          Syncing
        </Badge>
        <Badge data-audit-badge color="purple" type="dot">
          Live
        </Badge>
        <Badge data-audit-badge aria-invalid badgeStyle="outline" color="danger">
          Needs review
        </Badge>
      </div>
    ),
  },
  {
    id: "numeric",
    title: "Numeric",
    description:
      "Counter badges use tabular spacing so a one and two digit count keep the same optical center.",
    code: numericCode,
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
    description:
      "`asChild` renders the badge as an anchor while keeping the tokenized surface and focus treatment.",
    code: linkCode,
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
          <ArrowUpRightIcon data-icon="inline-end" data-rtl-flip="true" />
        </a>
      </Badge>
    ),
  },
  {
    id: "split-action",
    title: "Split action",
    description:
      "A trailing affordance separated by an inline divider, for badges that navigate somewhere.",
    code: splitActionCode,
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
            <ChevronRightIcon
              aria-hidden="true"
              data-icon="inline-end"
              data-rtl-flip="true"
            />
          </a>
        </Badge>
        <Badge
          data-audit-badge
          data-audit-split-action
          asChild
          color="green"
          size="lg"
          splitAction
          type="trailing-icon"
        >
          <a href="#badge">
            Completed
            <ChevronRightIcon
              aria-hidden="true"
              data-icon="inline-end"
              data-rtl-flip="true"
            />
          </a>
        </Badge>
      </div>
    ),
  },
  {
    id: "rtl",
    title: "RTL",
    description:
      "Arabic content mirrors padding, icon side, and split-action divider without any per-locale overrides.",
    code: rtlCode,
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
          <BadgeCheckIcon data-icon="inline-start" />
          متحقق
        </Badge>
        <Badge data-audit-badge color="amber" dir="rtl">
          قيد المراجعة
        </Badge>
        <Badge data-audit-badge badgeStyle="outline" dir="rtl">
          English status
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
            <ChevronRightIcon
              aria-hidden="true"
              data-icon="inline-end"
              data-rtl-flip="true"
            />
          </a>
        </Badge>
      </div>
    ),
  },
]
