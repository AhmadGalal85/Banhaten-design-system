import * as React from "react"

import { checkboxTokenNames } from "../../checkbox-spec"
import {
  dividerTokenNames,
  type DividerVariantSpec,
} from "../../divider-spec"
import { radioCardTokenNames } from "../../radio-card-spec"
import { selectTokenNames } from "../../select-spec"
import { tagTokenNames } from "../../tag-spec"
import { textareaTokenNames } from "../../textarea-spec"
import type { Direction } from "../types"

export function RadioCardTokenTable({ tokens }: { tokens: Record<string, string> }) {
  return (
    <div className="rounded-md border border-border bg-card p-4">
      <h3 className="text-sm font-semibold">Radio Card Tokens</h3>
      <div className="mt-4 grid gap-2">
        {radioCardTokenNames.map((token) => (
          <div
            key={token}
            className="grid grid-cols-[14rem_minmax(0,1fr)] gap-3 text-xs"
          >
            <span className="font-medium">{token}</span>
            <span className="truncate text-muted-foreground" title={tokens[token]}>
              {tokens[token] || "-"}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

export function CheckboxTokenTable({ tokens }: { tokens: Record<string, string> }) {
  return (
    <div className="rounded-md border border-border bg-card p-4">
      <h3 className="text-sm font-semibold">Checkbox Tokens</h3>
      <div className="mt-4 grid gap-2 md:grid-cols-2">
        {checkboxTokenNames.map((token) => (
          <div
            key={token}
            className="grid grid-cols-[13rem_minmax(0,1fr)] gap-3 text-xs"
          >
            <span className="font-medium">{token}</span>
            <span className="truncate text-muted-foreground" title={tokens[token]}>
              {tokens[token] || "-"}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

const dividerDirections: {
  id: DividerVariantSpec["direction"]
  label: string
}[] = [
  { id: "horizontal", label: "Horizontal" },
  { id: "vertical", label: "Vertical" },
]

const dividerTypes: {
  id: DividerVariantSpec["type"]
  label: string
}[] = [
  { id: "solid", label: "Solid" },
  { id: "dotted", label: "Dotted" },
]

export function DividerTokenTable({ tokens }: { tokens: Record<string, string> }) {
  return (
    <div className="rounded-md border border-border bg-card p-4">
      <h3 className="text-sm font-semibold">Divider Tokens</h3>
      <div className="mt-4 grid gap-2">
        {dividerTokenNames.map((token) => (
          <div
            key={token}
            className="grid grid-cols-[10rem_minmax(0,1fr)] gap-3 text-xs"
          >
            <span className="font-medium">{token}</span>
            <span className="truncate text-muted-foreground" title={tokens[token]}>
              {tokens[token] || "-"}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

export function SelectTokenTable({ tokens }: { tokens: Record<string, string> }) {
  return (
    <div className="rounded-md border border-border bg-card p-4">
      <h3 className="text-sm font-semibold">Select Tokens</h3>
      <div className="mt-4 grid gap-2">
        {selectTokenNames.map((token) => (
          <div
            key={token}
            className="grid grid-cols-[13rem_minmax(0,1fr)] gap-3 text-xs"
          >
            <span className="font-medium">{token}</span>
            <span className="truncate text-muted-foreground" title={tokens[token]}>
              {tokens[token] || "-"}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

export function TextareaTokenTable({ tokens }: { tokens: Record<string, string> }) {
  return (
    <div className="rounded-md border border-border bg-card p-4">
      <h3 className="text-sm font-semibold">Textarea Tokens</h3>
      <div className="mt-4 grid gap-2">
        {textareaTokenNames.map((token) => (
          <div
            key={token}
            className="grid grid-cols-[13rem_minmax(0,1fr)] gap-3 text-xs"
          >
            <span className="font-medium">{token}</span>
            <span className="truncate text-muted-foreground" title={tokens[token]}>
              {tokens[token] || "-"}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

const paginationDirections: { id: Direction; label: string }[] = [
  { id: "ltr", label: "LTR" },
  { id: "rtl", label: "RTL" },
]

const paginationShadowSpecs = [
  {
    token: "--shadow-pagination-control",
    layers: 1,
    usage: "Soft pagination buttons use the Figma transparent top inset.",
  },
  {
    token: "--shadow-pagination-active",
    layers: 3,
    usage:
      "Active numeric page uses the brand button shadow from the Figma color-button effect.",
  },
  {
    token: "--shadow-pagination-focus",
    layers: 1,
    usage: "Keyboard focus ring reuses the Banhaten brand focus token.",
  },
]

export function TagTokenTable({ tokens }: { tokens: Record<string, string> }) {
  return (
    <div className="rounded-md border border-border bg-card p-4">
      <h3 className="text-sm font-semibold">Tag Tokens</h3>
      <div className="mt-4 grid gap-2">
        {tagTokenNames.map((token) => (
          <div
            key={token}
            className="grid grid-cols-[13rem_minmax(0,1fr)] gap-3 text-xs"
          >
            <span className="font-medium">{token}</span>
            <span className="truncate text-muted-foreground" title={tokens[token]}>
              {tokens[token] || "-"}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

export function TokenReadout({ rows }: { rows: [string, string][] }) {
  return (
    <div className="mt-4 grid gap-2 text-xs">
      {rows.map(([label, value]) => (
        <div key={label} className="grid grid-cols-[7rem_minmax(0,1fr)] gap-3">
          <span className="font-medium">{label}</span>
          <span className="truncate text-muted-foreground" title={value}>
            {value || "-"}
          </span>
        </div>
      ))}
    </div>
  )
}
