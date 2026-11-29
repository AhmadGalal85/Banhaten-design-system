import * as React from "react"
import type { Icon as MaterialIcon } from "@nine-thirty-five/material-symbols-react"

import { CardSurface } from "@/components/ui/card"
import { Divider } from "@/components/ui/divider"
import { cn } from "@/lib/utils"

/** Language of the examples. The page chrome stays English; each widget follows this. */
const LanguageContext = React.createContext(false)

export function LanguageProvider({ arabic, children }: { arabic: boolean; children: React.ReactNode }) {
  return <LanguageContext.Provider value={arabic}>{children}</LanguageContext.Provider>
}

export function useLanguage() {
  const arabic = React.useContext(LanguageContext)
  return React.useMemo(() => {
    const locale = arabic ? "ar-EG" : "en-US"
    const number = new Intl.NumberFormat(locale)
    const pounds = new Intl.NumberFormat(locale, { maximumFractionDigits: 0 })
    return {
      arabic,
      dir: (arabic ? "rtl" : "ltr") as "rtl" | "ltr",
      locale,
      t: (english: string, arabicText: string) => (arabic ? arabicText : english),
      n: (value: number) => number.format(value),
      // Egyptian pounds: "EGP 2,400" in English, "2,400 ج.م" in Arabic.
      egp: (value: number) => (arabic ? `${pounds.format(value)} ج.م` : `EGP ${pounds.format(value)}`),
    }
  }, [arabic])
}

export type Hue = "purple" | "blue" | "green" | "amber" | "rose" | "sky" | "aqua" | "fuchsia" | "golden" | "lime"

/** Accent tile colors. Sky has no default background, so it uses base. */
export const hueTile: Record<Hue, string> = {
  purple: "bg-[var(--bh-bg-accent-purple-subtle)] text-[var(--bh-content-accent-purple-default)]",
  blue: "bg-[var(--bh-bg-accent-blue-subtle)] text-[var(--bh-content-accent-blue-default)]",
  green: "bg-[var(--bh-bg-accent-green-subtle)] text-[var(--bh-content-accent-green-default)]",
  amber: "bg-[var(--bh-bg-accent-amber-subtle)] text-[var(--bh-content-accent-amber-default)]",
  rose: "bg-[var(--bh-bg-accent-rose-subtle)] text-[var(--bh-content-accent-rose-default)]",
  sky: "bg-[var(--bh-bg-accent-sky-subtle)] text-[var(--bh-content-accent-sky-default)]",
  aqua: "bg-[var(--bh-bg-accent-aqua-subtle)] text-[var(--bh-content-accent-aqua-default)]",
  fuchsia: "bg-[var(--bh-bg-accent-fuchsia-subtle)] text-[var(--bh-content-accent-fuchsia-default)]",
  golden: "bg-[var(--bh-bg-accent-golden-subtle)] text-[var(--bh-content-accent-golden-default)]",
  lime: "bg-[var(--bh-bg-accent-lime-subtle)] text-[var(--bh-content-accent-lime-default)]",
}

export function IconTile({ icon: Icon, hue, className }: { icon: MaterialIcon; hue: Hue; className?: string }) {
  return (
    <span aria-hidden="true" className={cn("grid size-[var(--bh-space-7xl-40)] shrink-0 place-items-center rounded-[var(--bh-radius-2xl-12)]", hueTile[hue], className)}>
      <Icon className="size-[var(--bh-space-4xl-20)]" />
    </span>
  )
}

type WidgetProps = Omit<React.ComponentPropsWithoutRef<"article">, "title"> & {
  icon?: MaterialIcon
  hue?: Hue
  title: React.ReactNode
  description?: React.ReactNode
  aside?: React.ReactNode
  /** Hide the standard header when the widget draws its own title. The title still names the card. */
  customHeader?: boolean
}

/** One widget: a library Card surface with a 24px inset, a 20px rhythm and an accent icon header. */
export function Widget({ icon, hue = "purple", title, description, aside, customHeader, className, children, ...props }: WidgetProps) {
  const { dir } = useLanguage()
  const titleId = React.useId()

  return (
    <CardSurface
      aria-labelledby={titleId}
      dir={dir}
      className={cn("h-full w-full max-w-none gap-[var(--bh-space-4xl-20)] p-[var(--bh-space-5xl-24)]", className)}
      {...props}
    >
      {customHeader ? (
        <h3 id={titleId} className="sr-only">{title}</h3>
      ) : (
        <div className="flex items-start gap-[var(--bh-space-xl-12)]">
          {icon && <IconTile icon={icon} hue={hue} />}
          <div className="min-w-0 flex-1">
            <h3 id={titleId} className="bh-text-body-md-semibold text-[var(--bh-content-default)]">{title}</h3>
            {description && <p className="bh-text-body-sm-regular text-[var(--bh-content-muted)]">{description}</p>}
          </div>
          {aside && <div className="shrink-0">{aside}</div>}
        </div>
      )}
      {children}
    </CardSurface>
  )
}

/** Quiet footer pinned to the bottom of a widget, above a hairline divider. */
export function WidgetFooter({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div className="mt-auto grid gap-[var(--bh-space-3xl-16)]">
      <Divider decorative className="w-full" />
      <div className={cn("flex min-h-[var(--bh-space-6xl-32)] flex-wrap items-center justify-between gap-[var(--bh-space-md-8)] bh-text-body-xs-regular text-[var(--bh-content-muted)]", className)}>
        {children}
      </div>
    </div>
  )
}

/** Live status line for the result of a demo action. */
export function DemoStatus({ children, className }: { children: React.ReactNode; className?: string }) {
  return <p role="status" className={cn("bh-text-body-xs-regular text-[var(--bh-content-muted)]", className)}>{children}</p>
}

/** A large figure with its label underneath. */
export function Metric({ value, label, className }: { value: React.ReactNode; label: React.ReactNode; className?: string }) {
  return (
    <div className={cn("grid gap-[var(--bh-space-xxs-2)]", className)}>
      <strong className="bh-text-heading-lg-semibold tabular-nums text-[var(--bh-content-default)]">{value}</strong>
      <span className="bh-text-body-sm-regular text-[var(--bh-content-muted)]">{label}</span>
    </div>
  )
}

export function Section({ id, title, description, children }: { id: string; title: string; description: string; children: React.ReactNode }) {
  const { dir } = useLanguage()
  const headingId = `${id}-heading`
  return (
    <section id={id} aria-labelledby={headingId} className="grid scroll-mt-[var(--bh-space-11xl-96)] gap-[var(--bh-space-5xl-24)]">
      <div dir={dir} className="grid gap-[var(--bh-space-xs-4)]">
        <h2 id={headingId} className="bh-text-heading-sm-semibold text-[var(--bh-content-default)]">{title}</h2>
        <p className="bh-text-body-md-regular text-[var(--bh-content-muted)]">{description}</p>
      </div>
      <div className="grid grid-cols-1 gap-[var(--bh-space-5xl-24)] md:grid-cols-2 xl:grid-cols-4">{children}</div>
    </section>
  )
}
