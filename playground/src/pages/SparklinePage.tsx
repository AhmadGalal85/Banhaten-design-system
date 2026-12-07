import { Sparkline, type SparklineColor } from "@/components/ui/sparkline"

import { ComponentDocPage, type DocAlternative } from "./shared/component-doc-page"

const trend = [12, 18, 15, 22, 19, 27, 31, 29, 36]

const colors: SparklineColor[] = [
  "brand",
  "success",
  "warning",
  "danger",
  "information",
  "purple",
  "aqua",
  "fuchsia",
  "neutral",
]

const changeText: Partial<Record<SparklineColor, string>> = {
  danger: "text-[var(--bh-content-danger-default)]",
  success: "text-[var(--bh-content-success-default)]",
}

const themes: { color: SparklineColor; change: string; data: number[]; mentions: string; name: string }[] = [
  { name: "Delivery speed", mentions: "1,284", change: "+18%", color: "success", data: [12, 18, 15, 22, 19, 27, 31, 29, 36] },
  { name: "App crashes", mentions: "642", change: "+9%", color: "danger", data: [8, 9, 14, 12, 18, 16, 21, 24, 23] },
  { name: "Pricing", mentions: "418", change: "-6%", color: "neutral", data: [30, 28, 31, 26, 27, 24, 25, 22, 21] },
]

export function SparklinePage() {
  return (
    <ComponentDocPage
      componentId="sparkline"
      title="Sparkline"
      description="A small trend line with a fade underneath, beside a number in a table row or stat card."
      base={{
        children: <Sparkline data={trend} label="Weekly signups, rising" />,
        code: `<Sparkline data={[12, 18, 15, 22, 19, 27, 31, 29, 36]} label="Weekly signups, rising" />`,
      }}
      alternatives={alternatives}
    />
  )
}

const alternatives: DocAlternative[] = [
  {
    id: "colors",
    title: "Colors",
    code: `const data = [12, 18, 15, 22, 19, 27, 31, 29, 36]

<div className="flex flex-wrap items-center gap-[var(--bh-space-xl-12)]">
${colors.map((color) => `  <Sparkline color="${color}" data={data} />`).join("\n")}
</div>`,
    children: (
      <div className="flex flex-wrap items-center gap-[var(--bh-space-xl-12)]">
        {colors.map((color) => (
          <Sparkline color={color} data={trend} key={color} />
        ))}
      </div>
    ),
  },
  {
    id: "without-area",
    title: "Without area",
    code: `<Sparkline area={false} data={[12, 18, 15, 22, 19, 27, 31, 29, 36]} />`,
    children: <Sparkline area={false} data={trend} />,
  },
  {
    id: "sizes",
    title: "Sizes",
    code: `const data = [12, 18, 15, 22, 19, 27, 31, 29, 36]

<div className="flex items-end gap-[var(--bh-space-3xl-16)]">
  <Sparkline data={data} height={20} width={64} />
  <Sparkline data={data} />
  <Sparkline data={data} height={40} width={160} />
</div>`,
    children: (
      <div className="flex items-end gap-[var(--bh-space-3xl-16)]">
        <Sparkline data={trend} height={20} width={64} />
        <Sparkline data={trend} />
        <Sparkline data={trend} height={40} width={160} />
      </div>
    ),
  },
  {
    id: "table-row",
    title: "In a table row",
    description: "The change in text says the trend; the sparkline only shows its shape, so it stays decorative.",
    code: `<ul className="flex w-full max-w-[var(--bh-space-19xl-384)] flex-col divide-y divide-[var(--bh-border-subtle)] text-sm">
  <li className="flex items-center gap-[var(--bh-space-xl-12)] py-[var(--bh-space-md-8)]">
    <span className="flex-1 text-[var(--bh-content-default)]">Delivery speed</span>
    <span className="tabular-nums text-[var(--bh-content-muted)]">1,284</span>
    <span className="tabular-nums text-[var(--bh-content-success-default)]">+18%</span>
    <Sparkline color="success" data={[12, 18, 15, 22, 19, 27, 31, 29, 36]} height={20} width={64} />
  </li>
</ul>`,
    children: (
      <ul className="flex w-full max-w-[var(--bh-space-19xl-384)] flex-col divide-y divide-[var(--bh-border-subtle)] text-sm">
        {themes.map((theme) => (
          <li className="flex items-center gap-[var(--bh-space-xl-12)] py-[var(--bh-space-md-8)]" key={theme.name}>
            <span className="flex-1 text-[var(--bh-content-default)]">{theme.name}</span>
            <span className="tabular-nums text-[var(--bh-content-muted)]">{theme.mentions}</span>
            <span className={`tabular-nums ${changeText[theme.color] ?? "text-[var(--bh-content-muted)]"}`}>
              {theme.change}
            </span>
            <Sparkline color={theme.color} data={theme.data} height={20} width={64} />
          </li>
        ))}
      </ul>
    ),
  },
]
