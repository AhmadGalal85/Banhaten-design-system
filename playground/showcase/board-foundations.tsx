import * as React from "react"
import { Check, ContentCopy } from "@nine-thirty-five/material-symbols-react/rounded/500"

import { useCopy } from "@/app/foundation-kit"
import { CardSurface } from "@/components/ui/card"
import { cn } from "@/lib/utils"
import { typographyStyles } from "@/typography-spec"
import { elevationLevels, spaceScale, type BoardTheme } from "./board-theme"

// --- Shared ------------------------------------------------------------------

/** The library Card with its elevation as the only edge, so the shadow control shows. */
export function BoardCard({ className, ...props }: React.ComponentProps<typeof CardSurface>) {
  return (
    <CardSurface
      className={cn(
        "w-full max-w-none flex-col shadow-[var(--elevation-03-shadow)] [--bh-card-border:var(--elevation-03-ring)]",
        className
      )}
      {...props}
    />
  )
}

export function BoardSection({ id, title, description, children }: {
  id: string; title: string; description: string; children: React.ReactNode
}) {
  return (
    <section id={`board-${id}`} data-board-section={id} aria-labelledby={`board-${id}-title`} className="grid min-w-0 scroll-mt-20 grid-cols-1 gap-[var(--bh-space-5xl-24)]">
      <header className="grid gap-[var(--bh-space-xs-4)]">
        <h2 id={`board-${id}-title`} className="bh-text-heading-md-semibold text-[var(--bh-content-default)]">{title}</h2>
        <p className="bh-text-body-md-regular max-w-2xl text-[var(--bh-content-subtle)]">{description}</p>
      </header>
      {children}
    </section>
  )
}

function Panel({ title, note, children, className }: {
  title: string; note?: string; children: React.ReactNode; className?: string
}) {
  return (
    <BoardCard aria-label={title} className={cn("gap-[var(--bh-space-4xl-20)] p-[var(--bh-space-5xl-24)]", className)}>
      <div className="flex flex-wrap items-baseline justify-between gap-x-4">
        <h3 className="bh-text-heading-xs-semibold text-[var(--bh-content-default)]">{title}</h3>
        {note && <p className="bh-text-body-xs-regular text-[var(--bh-content-muted)]">{note}</p>}
      </div>
      {children}
    </BoardCard>
  )
}

// --- Color ---------------------------------------------------------------------

type Swatch = [label: string, token: string]
const named = (prefix: string, names: string[]): Swatch[] => names.map((name) => [name, `--bh-${prefix}-${name}`])

const semantic: { title: string; prefix: string; swatches: Swatch[]; text?: boolean }[] = [
  {
    title: "Background", prefix: "--bh-bg-",
    swatches: named("bg", ["default", "subtle", "muted", "dim", "raised", "inverse"]),
  },
  {
    title: "Brand", prefix: "--bh-bg-brand-",
    swatches: (["subtle", "soft", "default", "bold", "strong"] as const).map((name) => [name, `--bh-bg-brand-${name}`]),
  },
  {
    title: "Content", prefix: "--bh-content-", text: true,
    swatches: [
      ...named("content", ["default", "subtle", "muted", "disabled"]),
      ["brand", "--bh-content-brand-default"], ["link", "--bh-content-link"],
    ],
  },
  {
    title: "Border", prefix: "--bh-border-",
    swatches: named("border", ["subtle", "default", "strong", "brand-subtle", "brand-strong", "focus"]),
  },
]

const statuses = ["success", "warning", "danger", "info"]
const accents = ["blue", "sky", "aqua", "green", "lime", "golden", "amber", "red", "rose", "fuchsia", "purple"]
// The steps every hue has.
const steps = [50, 100, 400, 500, 600, 700, 800, 900]
const neutralSteps = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950]

type CopyState = ReturnType<typeof useCopy>

const copyName = (token: string) => `var(${token})`
const focusRing = "outline-none focus-visible:shadow-[var(--elevation-component-focus-ring)]"

function shortValue(value: string) {
  const alpha = value.match(/\/\s*([\d.]+)\s*\)$/)
  return alpha ? `${Math.round(Number(alpha[1]) * 100)}% alpha` : value
}

function SwatchButton({ label, token, value, text, copy }: {
  label: string; token: string; value: string; text?: boolean; copy: CopyState
}) {
  const copied = copy.copied === copyName(token)
  return (
    <button
      type="button" aria-label={`Copy ${token}`} title={token} onClick={() => copy.copy(copyName(token))}
      className={cn("group/swatch grid min-w-0 gap-2 rounded-[var(--bh-radius-lg-8)] text-start", focusRing)}
    >
      <span
        className="relative grid h-14 place-items-center rounded-[var(--bh-radius-lg-8)] ring-1 ring-[var(--bh-border-subtle)] ring-inset"
        style={text ? { color: `var(${token})` } : { backgroundColor: `var(${token})` }}
      >
        {text && <span aria-hidden className="bh-text-heading-sm-semibold">Aa</span>}
        <span aria-hidden className={cn(
          "absolute end-1.5 top-1.5 grid size-6 place-items-center rounded-[var(--bh-radius-md-6)] bg-[var(--bh-bg-raised)] text-[var(--bh-content-default)] opacity-0 shadow-[var(--elevation-02)] transition-opacity group-hover/swatch:opacity-100 group-focus-visible/swatch:opacity-100 [&>svg]:size-4",
          copied && "opacity-100"
        )}>
          {copied ? <Check /> : <ContentCopy />}
        </span>
      </span>
      <span className="grid min-w-0">
        <span className="bh-text-body-xs-medium truncate text-[var(--bh-content-default)]">{label}</span>
        <span className="bh-text-code-3xs-regular truncate text-[var(--bh-content-muted)]">{copied ? "Copied" : shortValue(value)}</span>
      </span>
    </button>
  )
}

function Ramp({ name, tokens, copy }: { name: string; tokens: Swatch[]; copy: CopyState }) {
  return (
    <div className="grid items-center gap-x-4 gap-y-1.5 sm:grid-cols-[88px_minmax(0,1fr)]">
      <span className="bh-text-body-xs-medium text-[var(--bh-content-default)] capitalize">{name}</span>
      <div className="flex min-w-0">
        {tokens.map(([step, token]) => (
          <button
            key={token} type="button" aria-label={`Copy ${token}`} title={`${token} · ${step}`} onClick={() => copy.copy(copyName(token))}
            className={cn("grid h-9 min-w-0 flex-1 place-items-center first:rounded-s-[var(--bh-radius-lg-8)] last:rounded-e-[var(--bh-radius-lg-8)] focus-visible:z-10", focusRing)}
            style={{ backgroundColor: `var(${token})` }}
          >
            {copy.copied === copyName(token) && (
              <span className="grid size-5 place-items-center rounded-full bg-[var(--bh-bg-raised)] text-[var(--bh-content-default)] [&>svg]:size-3.5"><Check aria-hidden /></span>
            )}
          </button>
        ))}
      </div>
    </div>
  )
}

export const ColorSection = React.memo(function ColorSection({ theme, dark }: { theme: BoardTheme; dark: boolean }) {
  const copy = useCopy()
  const neutral = dark ? "colors-neutral-dark" : "colors-neutral"
  return (
    <BoardSection id="color" title="Color" description="Semantic tokens carry the look. They follow the brand, the neutrals and the color mode.">
      <p role="status" className="sr-only">{copy.copied ? `Copied ${copy.copied}` : ""}</p>
      <Panel title="Semantic tokens" note="Click a swatch to copy its token">
        <div className="grid gap-6">
          {semantic.map((group) => (
            <div key={group.title} className="grid gap-x-4 gap-y-3 md:grid-cols-[128px_minmax(0,1fr)]">
              <div className="min-w-0">
                <h4 className="bh-text-body-sm-medium text-[var(--bh-content-default)]">{group.title}</h4>
                <code className="bh-text-code-3xs-regular text-[var(--bh-content-muted)]">{group.prefix}*</code>
              </div>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-6">
                {group.swatches.map(([label, token]) => (
                  <SwatchButton key={token} label={label} token={token} text={group.text} value={theme.value(token)} copy={copy} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </Panel>
      <div className="grid gap-[var(--bh-space-5xl-24)] xl:grid-cols-2">
        <Panel title="Status and neutrals" note="Meaning first">
          <div className="grid gap-3">
            {statuses.map((status) => (
              <Ramp
                key={status} name={status} copy={copy}
                tokens={["subtle", "soft", "default"].map((step): Swatch => [step, `--bh-bg-${status}-${step}`]).concat(
                  [["content", `--bh-content-${status === "info" ? "information" : status}-default`], ["content strong", `--bh-content-${status === "info" ? "information" : status}-strong`]]
                )}
              />
            ))}
            <Ramp name="Neutral" copy={copy} tokens={neutralSteps.map((step): Swatch => [String(step), `--bh-${neutral}-${step}`])} />
          </div>
        </Panel>
        <Panel title="Chart colors" note="In series order">
          <div className="grid gap-3">
            <Ramp name="Series" copy={copy} tokens={[1, 2, 3, 4, 5, 6, 7, 8].map((step): Swatch => [String(step), `--bh-chart-categorical-${step}`])} />
            <Ramp name="Meaning" copy={copy} tokens={["brand", "success", "warning", "danger", "information"].map((name): Swatch => [name, `--bh-chart-categorical-${name}`])} />
            <Ramp name="Heat" copy={copy} tokens={["empty", 1, 2, 3, 4].map((step): Swatch => [String(step), `--bh-chart-sequential-${step}`])} />
          </div>
        </Panel>
      </div>
      <Panel title="Accent palettes" note="50 to 900, for tags, charts and illustrations">
        <div className="grid gap-x-8 gap-y-3 xl:grid-cols-2">
          {accents.map((hue) => (
            <Ramp key={hue} name={hue} copy={copy} tokens={steps.map((step): Swatch => [String(step), `--bh-${hue}-${step}`])} />
          ))}
        </div>
      </Panel>
    </BoardSection>
  )
})

// --- Typography ------------------------------------------------------------------

const typeRows: [id: string, use: string][] = [
  ["display-sm", "Landing page headline"],
  ["heading-3xl-medium", "Page opener"],
  ["heading-2xl-medium", "Large section title"],
  ["heading-xl-medium", "Big number"],
  ["heading-lg-semibold", "Report title"],
  ["heading-md-semibold", "Page title in an app"],
  ["heading-sm-semibold", "Dialog and card title"],
  ["heading-xs-semibold", "Section title"],
  ["body-lg-regular", "Lead paragraph"],
  ["body-md-regular", "Reading text"],
  ["body-sm-medium", "Buttons, labels and menus"],
  ["body-sm-regular", "Descriptions and table cells"],
  ["body-xs-regular", "Hints and captions"],
  ["code-xs-regular", "Codes and tokens"],
]

const sample = {
  Display: ["Banha, by the Nile", "بنها على النيل"],
  Heading: ["A slow Friday in Banha", "جمعة هادئة في بنها"],
  Body: ["The bakery on Farid Nada Street opens at six and the first tray goes in minutes.", "يفتح الفرن في شارع فريد ندا في السادسة وتنفد أول صينية في دقائق."],
  Code: ["BNH-2048 · 06:15", "BNH-2048 · 06:15"],
}

export const TypographySection = React.memo(function TypographySection({ theme, arabic }: { theme: BoardTheme; arabic: boolean }) {
  return (
    <BoardSection id="typography" title="Typography" description="One scale for English and Arabic. Change the fonts, the heading weight or the size and every style follows.">
      <BoardCard aria-label="Type scale">
        {typeRows.map(([id, use]) => {
          const style = typographyStyles.find((item) => item.id === id)!
          const size = parseFloat(theme.value(`${style.token}-font-size`)) || style.fontSize
          const line = parseFloat(theme.value(`${style.token}-line-height`)) || style.lineHeight
          return (
            <div key={id} className="grid items-center gap-x-6 gap-y-2 border-t border-[var(--bh-border-subtle)] px-6 py-4 first:border-t-0 md:grid-cols-[168px_minmax(0,1fr)_200px]">
              <div>
                <code className="bh-text-code-2xs-regular text-[var(--bh-content-default)]">{id}</code>
                <p className="bh-text-code-3xs-regular text-[var(--bh-content-muted)]">{Number(size.toFixed(1))}/{line}</p>
              </div>
              <p
                dir={arabic ? "rtl" : "ltr"} lang={arabic ? "ar" : "en"}
                className={cn("min-w-0 text-start text-[var(--bh-content-default)]", style.group === "Body" ? "" : "truncate", style.group === "Code" && "font-mono")}
                style={{
                  fontSize: `var(${style.token}-font-size)`, lineHeight: `var(${style.token}-line-height)`,
                  fontWeight: `var(${style.token}-font-weight)`, letterSpacing: arabic ? undefined : `var(${style.token}-letter-spacing)`,
                }}
              >
                {sample[style.group][arabic ? 1 : 0]}
              </p>
              <p className="bh-text-body-xs-regular text-[var(--bh-content-muted)] md:text-end">{use}</p>
            </div>
          )
        })}
      </BoardCard>
    </BoardSection>
  )
})

// --- Spacing ---------------------------------------------------------------------

const spacingUses: [tokens: string[], use: string][] = [
  [["xs-4", "sm-6"], "Icon and its label, title and its description"],
  [["md-8", "xl-12"], "Items in a row, a field and its hint"],
  [["3xl-16", "4xl-20"], "Between fields, inside a compact card"],
  [["5xl-24", "6xl-32"], "Inside a card, between cards"],
  [["8xl-48", "9xl-64"], "Between page sections"],
]

export const SpacingSection = React.memo(function SpacingSection({ theme }: { theme: BoardTheme }) {
  const px = (name: string) => theme.value(`--bh-space-${name}`) || "0px"
  return (
    <BoardSection id="spacing" title="Spacing" description="Related things sit closer together. The same scale also sizes icons, avatars and small controls.">
      <div className="grid gap-[var(--bh-space-5xl-24)] xl:grid-cols-[minmax(0,5fr)_minmax(0,4fr)]">
        <Panel title="Scale">
          <dl className="grid gap-2">
            {spaceScale.map(([name]) => (
              <div key={name} className="grid grid-cols-[72px_44px_minmax(0,1fr)] items-center gap-2">
                <dt><code className="bh-text-code-2xs-regular text-[var(--bh-content-default)]">{name}</code></dt>
                <dd className="bh-text-code-2xs-regular text-[var(--bh-content-muted)]">{px(name)}</dd>
                <dd aria-hidden className="h-4 rounded-[var(--bh-radius-xs-2)] bg-[var(--bh-bg-brand-default)]" style={{ width: `calc(var(--bh-space-${name}) * 4)`, maxWidth: "100%" }} />
              </div>
            ))}
          </dl>
        </Panel>
        <Panel title="Where each step goes">
          <ul className="grid">
            {spacingUses.map(([names, use]) => (
              <li key={use} className="grid gap-1 border-t border-[var(--bh-border-subtle)] py-3 first:border-t-0 first:pt-0 last:pb-0">
                <span className="bh-text-body-sm-medium text-[var(--bh-content-default)]">{names.map(px).join(" to ")}</span>
                <span className="bh-text-body-sm-regular text-[var(--bh-content-muted)]">{use}</span>
              </li>
            ))}
          </ul>
        </Panel>
      </div>
    </BoardSection>
  )
})

// --- Corners and elevation ---------------------------------------------------------

const radii = ["xs-2", "sm-4", "md-6", "lg-8", "xl-10", "2xl-12", "3xl-16", "4xl-20"]
const elevationUses = ["Flat surface", "Inner card", "Card", "Menu and popover", "Floating panel", "Dialog", "Top layer"]

export const ShapeSection = React.memo(function ShapeSection({ theme }: { theme: BoardTheme }) {
  return (
    <BoardSection id="shape" title="Corners and elevation" description="Corners grow with the surface. Every raised layer draws its own fine ring, so it never needs a border too.">
      <Panel title="Corners">
        <ul className="grid grid-cols-2 gap-4 sm:grid-cols-4 xl:grid-cols-8">
          {radii.map((name) => (
            <li key={name} className="grid gap-2">
              <span aria-hidden className="h-20 border-s-2 border-t-2 border-[var(--bh-border-brand-strong)] bg-[var(--bh-bg-brand-subtle)]" style={{ borderStartStartRadius: `var(--bh-radius-${name})` }} />
              <span className="grid">
                <code className="bh-text-code-2xs-regular text-[var(--bh-content-default)]">{name}</code>
                <span className="bh-text-code-3xs-regular text-[var(--bh-content-muted)]">{theme.value(`--bh-radius-${name}`)}</span>
              </span>
            </li>
          ))}
        </ul>
      </Panel>
      <ul aria-label="Elevation levels" className="grid grid-cols-2 gap-[var(--bh-space-5xl-24)] sm:grid-cols-4 xl:grid-cols-7">
        {elevationLevels.map((level, index) => (
          <li key={level} className="grid content-between gap-6 rounded-[var(--bh-radius-2xl-12)] bg-[var(--bh-bg-raised)] p-4" style={{ boxShadow: `var(--elevation-${level})` }}>
            <code className="bh-text-code-2xs-regular text-[var(--bh-content-default)]">{level}</code>
            <span className="bh-text-body-xs-regular text-[var(--bh-content-muted)]">{elevationUses[index]}</span>
          </li>
        ))}
      </ul>
    </BoardSection>
  )
})
