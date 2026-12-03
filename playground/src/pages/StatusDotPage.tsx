import { StatusDot, type StatusDotColor } from "@/components/ui/status-dot"

import { ComponentDocPage, type DocAlternative } from "./shared/component-doc-page"

const statuses: { color: StatusDotColor; label: string }[] = [
  { color: "success", label: "Online" },
  { color: "warning", label: "Away" },
  { color: "danger", label: "Busy" },
  { color: "gray", label: "Offline" },
]

const colors: StatusDotColor[] = [
  "success",
  "blue",
  "warning",
  "danger",
  "sky",
  "gray",
  "purple",
  "rose",
  "pink",
  "golden",
]

const itemClass =
  "flex items-center gap-[var(--bh-space-sm-6)] text-sm text-[var(--bh-content-default)]"

const baseCode = `<ul className="flex flex-col gap-[var(--bh-space-md-8)]">
  {[
    { color: "success", label: "Online" },
    { color: "warning", label: "Away" },
    { color: "danger", label: "Busy" },
    { color: "gray", label: "Offline" },
  ].map((status) => (
    <li className="flex items-center gap-[var(--bh-space-sm-6)] text-sm" key={status.label}>
      <StatusDot color={status.color} size="md" />
      {status.label}
    </li>
  ))}
</ul>`

export function StatusDotPage() {
  return (
    <ComponentDocPage
      componentId="status-dot"
      title="Status Dot"
      description="A small colored dot before a label that says the status."
      base={{
        children: (
          <ul className="flex flex-col gap-[var(--bh-space-md-8)]">
            {statuses.map((status) => (
              <li className={itemClass} key={status.label}>
                <StatusDot color={status.color} size="md" />
                {status.label}
              </li>
            ))}
          </ul>
        ),
        code: baseCode,
      }}
      alternatives={alternatives}
    />
  )
}

const alternatives: DocAlternative[] = [
  {
    id: "colors",
    title: "Colors",
    code: `<div className="flex flex-wrap items-center gap-[var(--bh-space-xs-4)]">
  <StatusDot color="success" />
  <StatusDot color="blue" />
  <StatusDot color="warning" />
  <StatusDot color="danger" />
  <StatusDot color="sky" />
  <StatusDot color="gray" />
  <StatusDot color="purple" />
  <StatusDot color="rose" />
  <StatusDot color="pink" />
  <StatusDot color="golden" />
</div>`,
    children: (
      <div className="flex flex-wrap items-center gap-[var(--bh-space-xs-4)]">
        {colors.map((color) => (
          <StatusDot color={color} key={color} />
        ))}
      </div>
    ),
  },
  {
    id: "sizes",
    title: "Sizes",
    description: "Each size fills the slot of a 16, 20 or 24px icon, so dots and icons line up in one list.",
    code: `<div className="flex flex-col gap-[var(--bh-space-md-8)]">
  <span className="flex items-center gap-[var(--bh-space-xs-4)] text-xs"><StatusDot size="sm" />Small</span>
  <span className="flex items-center gap-[var(--bh-space-sm-6)] text-sm"><StatusDot size="md" />Medium</span>
  <span className="flex items-center gap-[var(--bh-space-md-8)] text-base"><StatusDot size="lg" />Large</span>
</div>`,
    children: (
      <div className="flex flex-col gap-[var(--bh-space-md-8)] text-[var(--bh-content-default)]">
        <span className="flex items-center gap-[var(--bh-space-xs-4)] text-xs">
          <StatusDot size="sm" />
          Small
        </span>
        <span className="flex items-center gap-[var(--bh-space-sm-6)] text-sm">
          <StatusDot size="md" />
          Medium
        </span>
        <span className="flex items-center gap-[var(--bh-space-md-8)] text-base">
          <StatusDot size="lg" />
          Large
        </span>
      </div>
    ),
  },
  {
    id: "rtl",
    title: "Right to left",
    code: `<ul dir="rtl" className="flex flex-col gap-[var(--bh-space-md-8)]">
  <li className="flex items-center gap-[var(--bh-space-sm-6)] text-sm"><StatusDot size="md" />متصل</li>
  <li className="flex items-center gap-[var(--bh-space-sm-6)] text-sm"><StatusDot color="gray" size="md" />غير متصل</li>
</ul>`,
    children: (
      <ul className="flex flex-col gap-[var(--bh-space-md-8)]" dir="rtl">
        <li className={itemClass}>
          <StatusDot size="md" />
          متصل
        </li>
        <li className={itemClass}>
          <StatusDot color="gray" size="md" />
          غير متصل
        </li>
      </ul>
    ),
  },
]
