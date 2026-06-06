import * as React from "react"
import { MinusIcon, PlusIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Select, SelectMenuItem } from "@/components/ui/select"
import { shadowSpecs } from "../button-spec"

export type Direction = "ltr" | "rtl"

export function ComponentPageHeader({
  title,
  description,
}: {
  title: string
  description: string
}) {
  return (
    <div className="mb-8 border-b border-border pb-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="min-w-0">
          <h2 className="text-2xl font-semibold tracking-normal">{title}</h2>
          <p dir="auto" className="mt-2 max-w-3xl text-sm leading-6 text-muted-foreground">
            {description}
          </p>
        </div>
      </div>
    </div>
  )
}

export function SectionHeader({
  title,
  description,
}: {
  title: string
  description: string
}) {
  return (
    <div className="max-w-3xl">
      <h2 className="text-lg font-semibold tracking-normal">{title}</h2>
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
          ? "inline-flex items-center gap-2 rounded-md border border-success/30 bg-success/10 px-3 py-1.5 text-xs font-medium text-success"
          : tone === "neutral"
            ? "inline-flex items-center gap-2 rounded-md border border-border bg-muted px-3 py-1.5 text-xs font-medium"
            : "inline-flex items-center gap-2 rounded-md border border-border bg-card px-3 py-1.5 text-xs font-medium"
      }
    >
      <span className="text-muted-foreground">{label}</span>
      <span>{value}</span>
    </span>
  )
}

export function InspectorSelect({
  label,
  value,
  options,
  open,
  onChange,
  onOpenChange,
}: {
  label: string
  value: string
  options: { value: string; label: string }[]
  open: boolean
  onChange: (value: string) => void
  onOpenChange: (open: boolean) => void
}) {
  const selectedOption =
    options.find((option) => option.value === value) || options[0]

  return (
    <Select
      className="[--bh-select-width:100%]"
      hasHelperText={false}
      hasLeadingIcon={false}
      hasTrailingIcon={false}
      label={label}
      onTriggerClick={() => onOpenChange(!open)}
      open={open}
      size="lg"
      state={open ? "focused" : "filled"}
      triggerClassName="min-h-12"
      value={selectedOption?.label || value}
    >
      {options.map((option) => (
        <SelectMenuItem
          key={option.value}
          label={option.label}
          onClick={() => {
            onChange(option.value)
            onOpenChange(false)
          }}
          onMouseDown={(event) => event.preventDefault()}
          selected={option.value === value}
        />
      ))}
    </Select>
  )
}

export function ComponentInspector({
  id,
  title = "Zoom Inspector",
  description,
  canvasTitle,
  canvasSummary,
  controls,
  selectedNode,
  children,
  properties,
}: {
  id: string
  title?: string
  description: string
  canvasTitle: string
  canvasSummary: string
  controls?: React.ReactNode
  selectedNode: string
  children: React.ReactNode
  properties: React.ReactNode
}) {
  return (
    <section id={id} className="border-b border-border pb-8">
      <SectionHeader title={title} description={description} />

      <div className="mt-5 grid gap-4 xl:grid-cols-[minmax(0,1fr)_minmax(20rem,0.36fr)]">
        <div className="min-w-0 overflow-hidden rounded-md border border-border bg-card">
          <div className="border-b border-border p-5">
            <div>
              <h3 className="text-lg font-semibold">{canvasTitle}</h3>
              <p className="mt-1 text-sm text-muted-foreground">
                {canvasSummary}
              </p>
            </div>

            {controls && (
              <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3 [&>div]:mt-0 [&_label]:mt-0">
                {controls}
              </div>
            )}
          </div>

          <div className="p-5">{children}</div>
        </div>

        <ComponentPropertiesPanel selectedNode={selectedNode}>
          {properties}
        </ComponentPropertiesPanel>
      </div>
    </section>
  )
}

export function ComponentPropertiesPanel({
  selectedNode,
  children,
}: {
  selectedNode: string
  children: React.ReactNode
}) {
  return (
    <aside className="min-w-0 rounded-md border border-border bg-card">
      <div className="border-b border-border p-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="text-sm font-semibold">Figma Properties</h3>
            <p className="mt-1 text-xs text-muted-foreground">
              Selected node: {selectedNode}
            </p>
          </div>
          <span className="rounded-sm bg-primary px-2 py-1 text-xs font-medium text-primary-foreground">
            Inspect
          </span>
        </div>
      </div>

      <div className="grid gap-4 p-4">{children}</div>
    </aside>
  )
}

export function InspectorPropertyRows({ rows }: { rows: [string, string][] }) {
  return (
    <>
      {rows.map(([label, value], index) => (
        <PropertyRow key={`${label}-${index}`} label={label} value={value} />
      ))}
    </>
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

export function ControlGroup({
  label,
  children,
}: {
  label: string
  children: React.ReactNode
}) {
  return (
    <div className="mt-4">
      <p className="text-xs font-medium text-muted-foreground">{label}</p>
      <div className="mt-2 flex flex-wrap gap-2">{children}</div>
    </div>
  )
}

export function ZoomControl({
  value,
  onChange,
  min = 1,
  max = 4,
}: {
  value: number
  onChange: React.Dispatch<React.SetStateAction<number>>
  min?: number
  max?: number
}) {
  const updateZoom = (nextValue: number) => {
    onChange(Math.min(max, Math.max(min, Number(nextValue.toFixed(2)))))
  }

  return (
    <label className="grid gap-2 text-xs font-medium text-muted-foreground">
      <span>Zoom {value.toFixed(2)}x</span>
      <div className="flex items-center gap-2">
        <Button
          aria-label="Decrease zoom"
          disabled={value <= min}
          onClick={() => updateZoom(value - 0.25)}
          size="icon-sm"
          type="button"
          variant="outline"
        >
          <MinusIcon />
        </Button>
        <input
          aria-label="Preview zoom"
          className="min-w-0 flex-1 accent-primary"
          max={max}
          min={min}
          onChange={(event) => updateZoom(Number(event.currentTarget.value))}
          onInput={(event) => updateZoom(Number(event.currentTarget.value))}
          step="0.25"
          type="range"
          value={value}
        />
        <Button
          aria-label="Increase zoom"
          disabled={value >= max}
          onClick={() => updateZoom(value + 0.25)}
          size="icon-sm"
          type="button"
          variant="outline"
        >
          <PlusIcon />
        </Button>
      </div>
    </label>
  )
}

export function ZoomStage({
  zoom,
  children,
  direction = "ltr",
  baseWidth,
  baseHeight,
}: {
  zoom: number
  children: React.ReactNode
  direction?: Direction
  baseWidth: number
  baseHeight: number
}) {
  return (
    <div className="min-w-0 overflow-auto rounded-md border border-border bg-background p-8">
      <div
        className="relative"
        style={{
          height: `${baseHeight * zoom}px`,
          width: `${baseWidth * zoom}px`,
        }}
      >
        <div
          className="inline-flex"
          dir={direction}
          style={{
            transform: `scale(${zoom})`,
            transformOrigin: "top left",
          }}
        >
          {children}
        </div>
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
