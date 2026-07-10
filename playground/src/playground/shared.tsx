import * as React from "react"
import { CheckIcon, CopyIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { shadowSpecs } from "../button-spec"

export type Direction = "ltr" | "rtl"

export function ComponentPageHeader({
  title,
  description,
}: {
  title: string
  description: string
}) {
  const [copied, setCopied] = React.useState(false)

  const copyPageUrl = async () => {
    try {
      if (window.navigator.clipboard?.writeText) {
        await window.navigator.clipboard.writeText(window.location.href)
      } else {
        const textarea = document.createElement("textarea")
        textarea.value = window.location.href
        textarea.setAttribute("readonly", "")
        textarea.style.position = "fixed"
        textarea.style.opacity = "0"
        document.body.append(textarea)
        textarea.select()
        document.execCommand("copy")
        textarea.remove()
      }
    } catch {
      return
    }

    setCopied(true)
    window.setTimeout(() => setCopied(false), 1600)
  }

  return (
    <div className="mb-10 border-b border-border pb-8">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="min-w-0">
          <h1 className="text-3xl font-semibold tracking-normal md:text-4xl">
            {title}
          </h1>
          <p dir="auto" className="mt-3 max-w-3xl text-base leading-7 text-muted-foreground">
            {description}
          </p>
        </div>
        <Button
          className="shrink-0"
          onClick={copyPageUrl}
          size="sm"
          type="button"
          variant="ghost"
          aria-label={copied ? "Page link copied" : "Copy page link"}
        >
          {copied ? (
            <CheckIcon data-icon="inline-start" />
          ) : (
            <CopyIcon data-icon="inline-start" />
          )}
          {copied ? "Link copied" : "Copy page link"}
        </Button>
      </div>
    </div>
  )
}

export function SectionHeader({
  title,
  description,
  id,
}: {
  title: string
  description: string
  id?: string
}) {
  return (
    <div className="max-w-3xl">
      <h2 className="text-2xl font-semibold tracking-normal" id={id}>{title}</h2>
      <p dir="auto" className="mt-1 text-sm leading-6 text-muted-foreground">
        {description}
      </p>
    </div>
  )
}

export function SummaryChip({
  label,
  value,
  tone = "default",
}: {
  label: string
  value: string
  tone?: "default" | "neutral" | "success"
}) {
  return (
    <span
      className={
        tone === "success"
          ? "inline-flex items-center gap-2 rounded-md border border-success/30 bg-success/10 px-2.5 py-1 text-xs font-medium text-success"
          : tone === "neutral"
            ? "inline-flex items-center gap-2 rounded-md border border-border bg-muted px-2.5 py-1 text-xs font-medium"
            : "inline-flex items-center gap-2 rounded-md border border-border bg-background px-2.5 py-1 text-xs font-medium"
      }
    >
      <span className="text-muted-foreground">{label}</span>
      <span>{value}</span>
    </span>
  )
}

export function PropertySection({
  title,
  children,
}: {
  title: string
  children: React.ReactNode
}) {
  return (
    <section className="grid gap-2 border-b border-border pb-4 last:border-b-0 last:pb-0">
      <h4 className="text-xs font-semibold uppercase tracking-normal text-muted-foreground">
        {title}
      </h4>
      <div className="grid gap-2">{children}</div>
    </section>
  )
}

export function PropertyRow({
  label,
  value,
  token,
}: {
  label: string
  value: string
  token?: string
}) {
  return (
    <div className="grid grid-cols-[5.5rem_minmax(0,1fr)] gap-3 text-xs">
      <span className="font-medium text-muted-foreground">{label}</span>
      <span className="min-w-0">
        <span className="block truncate font-medium text-foreground" title={value}>
          {value || "-"}
        </span>
        {token && (
          <span className="mt-0.5 block truncate text-muted-foreground" title={token}>
            {token}
          </span>
        )}
      </span>
    </div>
  )
}

export function ColorPropertyRow({
  label,
  name,
  token,
  value,
}: {
  label: string
  name: string
  token: string
  value: string
}) {
  const isEmptyPaint =
    token === "transparent" ||
    value === "transparent" ||
    token === "none" ||
    value === "none"
  const swatchStyle: React.CSSProperties = isEmptyPaint
    ? {
        backgroundColor: "transparent",
        backgroundImage:
          "linear-gradient(45deg, rgb(0 0 0 / 0.1) 25%, transparent 25%), linear-gradient(-45deg, rgb(0 0 0 / 0.1) 25%, transparent 25%), linear-gradient(45deg, transparent 75%, rgb(0 0 0 / 0.1) 75%), linear-gradient(-45deg, transparent 75%, rgb(0 0 0 / 0.1) 75%)",
        backgroundPosition: "0 0, 0 6px, 6px -6px, -6px 0",
        backgroundSize: "12px 12px",
      }
    : token.startsWith("--")
      ? { backgroundColor: `var(${token})` }
      : { backgroundColor: value }

  return (
    <div className="grid grid-cols-[5.5rem_minmax(0,1fr)] gap-3 text-xs">
      <span className="font-medium text-muted-foreground">{label}</span>
      <span className="flex min-w-0 items-start gap-2">
        <span
          className="mt-0.5 size-5 shrink-0 rounded-sm border border-border"
          style={swatchStyle}
        />
        <span className="min-w-0">
          <span className="block truncate font-medium text-foreground" title={name}>
            {name}
          </span>
          <span className="mt-0.5 block truncate text-muted-foreground" title={token}>
            {token}
          </span>
          <span className="mt-0.5 block truncate text-muted-foreground" title={value}>
            {value || "-"}
          </span>
        </span>
      </span>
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

export function resolveTokenValue(
  tokens: Record<string, string>,
  token: string,
  seen = new Set<string>()
): string {
  if (!token || token === "none" || token === "transparent") {
    return token || "-"
  }

  if (!token.startsWith("--")) {
    return token
  }

  if (seen.has(token)) {
    return tokens[token] || "-"
  }

  seen.add(token)

  const value = tokens[token]?.trim()

  if (!value) {
    return "-"
  }

  const varOnlyMatch = value.match(/^var\((--[^,\s)]+)(?:,\s*([^)]+))?\)$/)

  if (varOnlyMatch) {
    const resolved = resolveTokenValue(tokens, varOnlyMatch[1], seen)

    return resolved === "-" ? varOnlyMatch[2] || value : resolved
  }

  return value
}

export function getTokenAlias(tokens: Record<string, string>, token: string) {
  if (!token.startsWith("--")) {
    return token
  }

  return tokens[token] || "-"
}

export type ShadowLayerDetail = {
  raw: string
  kind: string
  x: string
  y: string
  blur: string
  spread: string
  color: string
  colorLabel: string
  swatchColor: string
  opacity: string
}

export function parseShadowLayers(value: string): ShadowLayerDetail[] {
  return splitShadowLayers(value).map(parseShadowLayer)
}

function parseShadowLayer(layer: string): ShadowLayerDetail {
  const raw = layer.trim()
  const kind = raw.startsWith("inset ") ? "Inner shadow" : "Drop shadow"
  const value = raw.replace(/^inset\s+/, "")
  const colorMatch = value.match(
    /(rgba?\([^)]+\)|var\([^)]+\)|#[0-9a-fA-F]{3,8}|[a-zA-Z]+)$/
  )
  const metricText =
    colorMatch && typeof colorMatch.index === "number"
      ? value.slice(0, colorMatch.index).trim()
      : value
  const metrics = metricText.split(/\s+/).filter(Boolean)
  const color = colorMatch?.[1] || "currentColor"
  const parsedColor = parseShadowColor(color)

  return {
    raw,
    kind,
    x: metrics[0] || "0px",
    y: metrics[1] || "0px",
    blur: metrics[2] || "0px",
    spread: metrics[3] || "0px",
    color,
    colorLabel: parsedColor.label,
    swatchColor: parsedColor.swatchColor,
    opacity: parsedColor.opacity,
  }
}

function parseShadowColor(color: string) {
  const rgbMatch = color.match(/^rgba?\((.*)\)$/)

  if (!rgbMatch) {
    return { label: color, opacity: "-", swatchColor: color }
  }

  const [channelPart, slashAlpha] = rgbMatch[1].split("/")
  const commaParts = channelPart.split(",").map((part) => part.trim())
  const channels =
    commaParts.length >= 3
      ? commaParts.slice(0, 3)
      : channelPart.trim().split(/\s+/).slice(0, 3)
  const commaAlpha = commaParts.length >= 4 ? commaParts[3] : undefined
  const alphaRaw = (slashAlpha || commaAlpha || "1").trim()
  const alphaValue = alphaRaw.endsWith("%")
    ? Number.parseFloat(alphaRaw)
    : Number.parseFloat(alphaRaw) * 100
  const opacity = Number.isFinite(alphaValue)
    ? `${Number(alphaValue.toFixed(1)).toString()}%`
    : "-"
  const hex = channelsToHex(channels)
  const label = hex || color

  return { label, opacity, swatchColor: label }
}

function channelsToHex(channels: string[]) {
  if (channels.length < 3) {
    return ""
  }

  return `#${channels
    .map((channel) =>
      Math.min(255, Math.max(0, Math.round(Number.parseFloat(channel))))
        .toString(16)
        .padStart(2, "0")
        .toUpperCase()
    )
    .join("")}`
}

function splitShadowLayers(value: string) {
  if (!value || value === "-" || value === "none") {
    return []
  }

  const layers: string[] = []
  let current = ""
  let depth = 0

  for (const character of value) {
    if (character === "(") {
      depth += 1
    } else if (character === ")") {
      depth = Math.max(0, depth - 1)
    }

    if (character === "," && depth === 0) {
      layers.push(current.trim())
      current = ""
    } else {
      current += character
    }
  }

  if (current.trim()) {
    layers.push(current.trim())
  }

  return layers
}

export function ShadowLayerList({ layers }: { layers: ShadowLayerDetail[] }) {
  if (layers.length === 0) {
    return <PropertyRow label="Layers" value="None" />
  }

  return (
    <div className="grid grid-cols-[5.5rem_minmax(0,1fr)] gap-3 text-xs">
      <span className="font-medium text-muted-foreground">Layers</span>
      <div className="grid gap-2">
        {layers.map((layer, index) => (
          <div
            key={`${layer.raw}-${index}`}
            className="rounded-md border border-border bg-background p-2"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="truncate font-medium text-foreground">
                {layer.kind}
              </span>
              <span className="shrink-0 text-[11px] text-muted-foreground">
                Layer {index + 1}
              </span>
            </div>

            <div className="mt-2 grid grid-cols-4 gap-1.5">
              <ShadowMetric label="X" value={layer.x} />
              <ShadowMetric label="Y" value={layer.y} />
              <ShadowMetric label="Blur" value={layer.blur} />
              <ShadowMetric label="Spread" value={layer.spread} />
            </div>

            <div className="mt-1.5 grid grid-cols-[minmax(0,1fr)_4.5rem] gap-1.5">
              <div className="flex min-w-0 items-center gap-1.5 rounded-sm border border-border bg-muted/40 px-1.5 py-1">
                <span
                  className="size-4 shrink-0 rounded-sm border border-border"
                  style={{ backgroundColor: layer.swatchColor }}
                />
                <span className="min-w-0">
                  <span className="block text-[9px] font-medium uppercase leading-3 text-muted-foreground">
                    Color
                  </span>
                  <span
                    className="block truncate text-[11px] font-medium leading-4 text-foreground"
                    title={layer.colorLabel}
                  >
                    {layer.colorLabel}
                  </span>
                </span>
              </div>
              <ShadowMetric label="Alpha" value={layer.opacity} />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function ShadowMetric({ label, value }: { label: string; value: string }) {
  return (
    <span className="min-w-0 rounded-sm border border-border bg-muted/40 px-1.5 py-1">
      <span className="block text-[9px] font-medium uppercase leading-3 text-muted-foreground">
        {label}
      </span>
      <span
        className="block truncate text-[11px] font-medium leading-4 text-foreground"
        title={value}
      >
        {value}
      </span>
    </span>
  )
}

export function ShadowRawDetails({
  alias,
  value,
}: {
  alias: string
  value: string
}) {
  if (value === "none") {
    return null
  }

  return (
    <details className="rounded-md border border-border bg-background px-2 py-1.5 text-xs">
      <summary className="cursor-pointer font-medium text-muted-foreground">
        Raw CSS
      </summary>
      <div className="mt-2 grid gap-2">
        <PropertyRow label="Alias" value={alias} />
        <PropertyRow label="Value" value={value} />
      </div>
    </details>
  )
}

export function ShadowAudit({ tokens }: { tokens: Record<string, string> }) {
  return (
    <div className="mt-5 overflow-hidden rounded-md border border-border bg-card">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[760px] text-sm">
          <thead className="bg-muted text-muted-foreground">
            <tr className="[&>th]:px-3 [&>th]:py-2 [&>th]:text-start [&>th]:font-medium">
              <th>Token</th>
              <th>Layers</th>
              <th>Usage</th>
              <th>Current value</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {shadowSpecs.map((shadow) => (
              <tr key={shadow.token} className="[&>td]:px-3 [&>td]:py-2">
                <td className="font-medium">{shadow.token}</td>
                <td>{shadow.layers}</td>
                <td>{shadow.usage}</td>
                <td className="max-w-[36rem] truncate text-muted-foreground">
                  {tokens[shadow.token]}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
