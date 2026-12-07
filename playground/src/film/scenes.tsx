import * as React from "react"
import { Search as SearchIcon } from "@nine-thirty-five/material-symbols-react/rounded/500"

import { Alert } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/date-picker"
import { Input } from "@/components/ui/input"
import { MenuItemText, MenuItemTitle, MenuPreview, MenuRadioGroup, MenuRadioItem } from "@/components/ui/menu"
import { Progress } from "@/components/ui/progress"
import { Spinner } from "@/components/ui/spinner"
import { getExample, loadExampleScreen } from "../app/examples/catalog"
import { ExampleCanvas } from "../app/examples/example-frame"
import type { ExampleCategoryId } from "../app/examples/types"
import type { BrandTheme } from "../app/types"

const logo = new URL("../../../Logo/Banhaten logo.png", import.meta.url).href
const noop = () => {}

/** The film is laid out on a fixed canvas and scaled to the stage, like a video. */
export const FILM_CANVAS = { width: 1280, height: 720 } as const

/** 0 before `start`, 1 after `start + span`, eased out in between. `p` is the scene's own time in ms. */
export function ease(p: number, start: number, span: number) {
  const x = Math.min(1, Math.max(0, (p - start) / span))
  return 1 - (1 - x) ** 3
}

/** The item of `items` showing at time `p` when each one holds for `every` ms; the last one stays. */
export function at<T>(items: readonly T[], p: number, every: number): T {
  return items[Math.min(items.length - 1, Math.max(0, Math.floor(p / every)))]
}

const rise = (p: number, start: number, span = 420, distance = 18): React.CSSProperties => {
  const k = ease(p, start, span)
  return { opacity: k, transform: `translateY(${(1 - k) * distance}px)` }
}

type SceneProps = { p: number }

function Shot({ brand = "blue", caption, children, dark = false }: { brand?: BrandTheme; caption: string; children: React.ReactNode; dark?: boolean }) {
  return (
    <div className={dark ? "dark" : undefined} data-theme={brand}>
      <div className="absolute inset-0 overflow-hidden bg-[var(--bh-bg-default)] text-[var(--bh-content-default)]">
        {children}
        {caption ? <span className="absolute bottom-[20px] start-[28px] bh-text-code-xs-regular text-[var(--bh-content-subtle)]">{caption}</span> : null}
      </div>
    </div>
  )
}

const centre = "absolute inset-0 flex items-center justify-center"

const weights = [
  { label: "regular 400", weight: 400 },
  { label: "medium 500", weight: 500 },
  { label: "semibold 600", weight: 600 },
  { label: "bold 700", weight: 700 },
] as const

function WeightsScene({ p }: SceneProps) {
  return (
    <Shot caption="" dark>
      <div className="absolute start-[96px] top-[40px] flex flex-col gap-[20px]" style={{ transform: `translateY(${-ease(p, 0, 2400) * 96}px)` }}>
        {weights.map((item, index) => (
          <div key={item.weight} className="flex flex-col gap-[6px]" style={rise(p, 80 + index * 130, 520, 40)}>
            <span className="bh-text-code-xs-regular text-[var(--bh-content-subtle)]">{item.label}</span>
            <span className="text-[152px] leading-[1] tracking-[-0.03em]" style={{ fontWeight: item.weight }}>Banhaten</span>
          </div>
        ))}
      </div>
    </Shot>
  )
}

const scale = [
  "display-md",
  "heading-xl-bold",
  "heading-lg-semibold",
  "heading-md-semibold",
  "heading-sm-semibold",
  "body-xl-medium",
  "body-lg-regular",
  "body-md-regular",
  "body-sm-regular",
  "body-xs-regular",
  "body-2xs-regular",
] as const

/** One row of the type scale; the size and line height are read from the rendered text style. */
function TypeRow({ name }: { name: string }) {
  const ref = React.useRef<HTMLSpanElement>(null)
  const [size, setSize] = React.useState("")
  React.useLayoutEffect(() => {
    if (!ref.current) return
    const style = getComputedStyle(ref.current)
    const fontSize = Number.parseFloat(style.fontSize)
    const lineHeight = Number.parseFloat(style.lineHeight)
    if (fontSize > 0 && lineHeight > 0) setSize(`${fontSize} / ${lineHeight}`)
  }, [])
  return (
    <div className="flex items-baseline gap-[24px]">
      <span className="w-[150px] shrink-0 bh-text-code-xs-regular text-[var(--bh-content-subtle)]">{name}</span>
      <span className="w-[64px] shrink-0 bh-text-code-xs-regular tabular-nums text-[var(--bh-content-subtle)]">{size}</span>
      <span ref={ref} className={`bh-text-${name} whitespace-nowrap`}>Booked for Friday</span>
    </div>
  )
}

function ScaleScene({ p }: SceneProps) {
  return (
    <Shot caption="Typography · Scale">
      <div className="absolute start-[72px] top-[56px] flex origin-top-left flex-col gap-[14px]" style={{ transform: `translateY(${-ease(p, 0, 1800) * 70}px) scale(1.36)` }}>
        {scale.map((name, index) => (
          <div key={name} style={rise(p, index * 45, 320, 10)}><TypeRow name={name} /></div>
        ))}
      </div>
    </Shot>
  )
}

/** A dip to 96% and back, for a press at `start`. */
const press = (p: number, start: number) => 1 - 0.04 * (ease(p, start, 110) - ease(p, start + 150, 260))

function ButtonScene({ p }: SceneProps) {
  return (
    <Shot caption="Button">
      <div className={centre} style={{ transform: `scale(${(0.94 + ease(p, 0, 1400) * 0.06) * press(p, 620)})` }}>
        <div style={{ zoom: 6 }}><Button size="lg">Book the pitch</Button></div>
      </div>
    </Shot>
  )
}

function QuantityScene({ p }: SceneProps) {
  const players = at([4, 5, 6], p, 460)
  return (
    <Shot caption="Input · Quantity">
      <div className={centre} style={{ transform: `scale(${0.95 + ease(p, 0, 1400) * 0.05})` }}>
        <div className="w-[176px]" style={{ zoom: 4.6 }}>
          <Input aria-label="Players" className="w-full" kind="quantity" max={14} min={2} onChange={noop} quantityLabel="Players" step={1} value={String(players)} />
        </div>
      </div>
    </Shot>
  )
}

function SpinnerScene({ p }: SceneProps) {
  return (
    <Shot caption="Spinner">
      <div className={centre} style={{ transform: `scale(${0.9 + ease(p, 0, 1000) * 0.1})` }}>
        <div className="flex text-[var(--bh-content-brand-default)]" style={{ zoom: 15 }}><Spinner aria-label="Loading" /></div>
      </div>
    </Shot>
  )
}

const today = new Date(2026, 11, 7)
const picks = [new Date(2026, 11, 9), new Date(2026, 11, 16), new Date(2026, 11, 18)] as const

function CalendarScene({ p }: SceneProps) {
  return (
    <Shot caption="Calendar">
      <div className={centre} style={{ transform: `scale(${0.96 + ease(p, 0, 1600) * 0.04})` }}>
        <div style={{ zoom: 2.25 }}>
          <Calendar displayMonth={today} onSelect={noop} today={today} value={at(picks, p - 150, 520)} />
        </div>
      </div>
    </Shot>
  )
}

function ProgressScene({ p }: SceneProps) {
  const value = Math.round(ease(p, 150, 1000) * 64)
  return (
    <Shot caption="Progress">
      <div className={centre}>
        <div className="flex w-[250px] items-center gap-[var(--bh-space-xl-12)]" style={{ zoom: 3.6 }}>
          <Progress aria-label="Shares collected" className="min-w-0 flex-1" labelPosition="none" size="lg" value={value} />
          <span className="w-[36px] bh-text-body-sm-medium tabular-nums text-[var(--bh-content-default)]">{value}%</span>
        </div>
      </div>
    </Shot>
  )
}

const surfaces = [
  { inset: 0, token: "bg/default", fill: "var(--bh-bg-default)" },
  { inset: 48, token: "bg/subtle", fill: "var(--bh-bg-subtle)" },
  { inset: 96, token: "bg/muted", fill: "var(--bh-bg-muted)" },
  { inset: 144, token: "bg/raised", fill: "var(--bh-bg-raised)" },
] as const

function SurfacesScene({ p }: SceneProps) {
  return (
    <Shot caption="Color · Surfaces" dark>
      <div className="absolute inset-0" style={{ transform: `scale(${1.1 - ease(p, 0, 1800) * 0.1})` }}>
        {surfaces.map((surface, index) => (
          <div
            key={surface.token}
            className={index === surfaces.length - 1 ? "absolute rounded-[20px] shadow-[var(--elevation-05-shadow)]" : "absolute rounded-[20px] outline outline-1 -outline-offset-1 outline-[var(--bh-border-subtle,transparent)]"}
            style={{ background: surface.fill, bottom: surface.inset * 0.56, left: surface.inset, opacity: ease(p, index * 170, 360), right: surface.inset, top: surface.inset * 0.56 }}
          >
            <span className="absolute start-[20px] top-[14px] bh-text-code-xs-regular text-[var(--bh-content-subtle)]">{surface.token}</span>
          </div>
        ))}
        <div className={centre}>
          <div className="w-[380px]" style={{ ...rise(p, 760, 420, 24), zoom: 1.9 }}>
            <Alert description="The booking link is on your clipboard." status="success" title="Link copied" />
          </div>
        </div>
      </div>
    </Shot>
  )
}

const menus = [
  { label: "Density", items: ["Comfortable", "Compact"], picks: [0, 1] },
  { label: "Sort by", items: ["Newest first", "Oldest first", "Name"], picks: [0, 2] },
  { label: "Split by", items: ["Evenly", "By minutes played", "Losing side pays", "Custom"], picks: [0, 1] },
] as const

function MenusScene({ p }: SceneProps) {
  return (
    <Shot caption="Menu" dark>
      <div className={centre}>
        <div className="flex items-start gap-[24px]" style={{ zoom: 1.8 }}>
          {menus.map((menu, index) => (
            <div key={menu.label} className="flex w-[204px] flex-col gap-[var(--bh-space-md-8)]" style={rise(p, index * 140, 420, 14)}>
              <span className="bh-text-code-xs-regular text-[var(--bh-content-subtle)]">{menu.label}</span>
              <MenuPreview aria-label={menu.label} className="w-full">
                <MenuRadioGroup value={menu.items[at(menu.picks, p - 520 - index * 160, 400)]}>
                  {menu.items.map((item) => (
                    <MenuRadioItem key={item} value={item}>
                      <MenuItemText><MenuItemTitle>{item}</MenuItemTitle></MenuItemText>
                    </MenuRadioItem>
                  ))}
                </MenuRadioGroup>
              </MenuPreview>
            </div>
          ))}
        </div>
      </div>
    </Shot>
  )
}

const iconSizes = [12, 16, 20, 24, 32, 40] as const

function IconsScene({ p }: SceneProps) {
  return (
    <Shot caption="Icons · Sizes" dark>
      <div className={centre} style={{ transform: `scale(${0.95 + ease(p, 0, 1200) * 0.05})` }}>
        <div className="flex items-end gap-[30px]" style={{ zoom: 3 }}>
          {iconSizes.map((size, index) => (
            <div key={size} className="flex flex-col items-start gap-[10px]" style={rise(p, index * 70, 320, 8)}>
              <SearchIcon aria-hidden="true" style={{ height: size, width: size }} />
              <span className="bh-text-code-3xs-regular text-[var(--bh-content-subtle)]">{size}</span>
            </div>
          ))}
        </div>
      </div>
    </Shot>
  )
}

export const filmBrands: BrandTheme[] = ["blue", "gray", "brown", "orange", "green", "purple", "teal", "yellow", "pink", "olive"]
const brandSteps = ["subtle", "soft", "default", "strong", "bold"] as const

function BrandsScene({ p }: SceneProps) {
  return (
    <Shot caption="Color · Ten brand themes">
      <div className="absolute inset-x-[72px] top-[44px] flex flex-col gap-[8px]">
        <div className="flex gap-[8px] ps-[104px]">
          {brandSteps.map((step) => (
            <span key={step} className="flex-1 bh-text-code-xs-regular text-[var(--bh-content-subtle)]">bg/brand/{step}</span>
          ))}
        </div>
        {filmBrands.map((brand, index) => (
          <div key={brand} className="flex items-center gap-[8px]" data-theme={brand} style={rise(p, 60 + index * 70, 360, 12)}>
            <span className="w-[96px] shrink-0 bh-text-code-xs-regular text-[var(--bh-content-default)]">{brand}</span>
            {brandSteps.map((step) => (
              <span key={step} className="h-[50px] flex-1 rounded-[10px]" style={{ background: `var(--bh-bg-brand-${step})` }} />
            ))}
          </div>
        ))}
      </div>
    </Shot>
  )
}

function example(category: ExampleCategoryId, id: string) {
  const meta = getExample(category, id)
  if (!meta) throw new Error(`The film needs the example ${category}/${id}`)
  return meta
}

const themedCards = [example("elements", "plan-upgrade"), example("elements", "top-up-wallet")]
const themeOrder: BrandTheme[] = ["blue", "green", "purple", "orange", "teal", "pink", "blue"]

function ThemesScene({ p }: SceneProps) {
  const brand = at(themeOrder, p - 250, 250)
  return (
    <Shot brand={brand} caption={`Theme · ${brand}`}>
      <div className="absolute inset-0 bg-[var(--bh-bg-subtle)]" />
      <div className={centre} style={{ transform: `scale(${0.97 + ease(p, 0, 2000) * 0.03})` }}>
        <div className="flex items-center gap-[40px]" style={{ zoom: 1.1 }}>
          {themedCards.map((meta) => <ExampleCanvas key={meta.id} bare meta={meta} />)}
        </div>
      </div>
    </Shot>
  )
}

const screens = [
  { meta: example("dashboards", "store-overview"), dark: false },
  { meta: example("ai", "deal-copilot"), dark: true },
  { meta: example("dashboards", "orders-table"), dark: false },
  { meta: example("settings", "notification-settings"), dark: false },
] as const

const SCREEN_LENGTH = 1450

/** A whole product screen at its native size, fitted to the frame, with a slow push-in and drift down the page. */
function ScreenScene({ index, p }: SceneProps & { index: number }) {
  const { dark, meta } = screens[index]
  const fit = FILM_CANVAS.width / meta.figma.width
  const travel = Math.max(0, meta.figma.height * fit - FILM_CANVAS.height)
  const k = ease(p, 0, SCREEN_LENGTH * 1.6)
  return (
    <Shot caption="" dark={dark}>
      <div className="absolute inset-0" style={{ transform: `translateY(${-k * travel * 0.7}px) scale(${1 + k * 0.05})`, transformOrigin: "50% 0" }}>
        <div className="absolute start-0 top-0 origin-top-left" style={{ transform: `scale(${fit})`, width: meta.figma.width }}>
          <ExampleCanvas meta={meta} />
        </div>
      </div>
    </Shot>
  )
}

const closing = ["Every", "frame", "built", "with"] as const

function EndScene({ p }: SceneProps) {
  const out = 1 - ease(p, 1750, 260)
  return (
    <Shot caption="">
      <div className={centre} style={{ opacity: out }}>
        <p className="m-0 flex gap-[0.28em] text-[44px] font-[500] leading-[1.2] tracking-[-0.02em] text-[var(--bh-content-default)]">
          {closing.map((word, index) => <span key={word} style={rise(p, 120 + index * 90, 380, 14)}>{word}</span>)}
          <span className="font-[700] text-[var(--bh-content-brand-default)]" style={rise(p, 120 + closing.length * 90, 380, 14)}>Banhaten</span>
        </p>
      </div>
      <div className={centre}>
        <div className="flex items-center gap-[18px]" style={{ opacity: ease(p, 2100, 420), transform: `scale(${0.92 + ease(p, 2100, 600) * 0.08})` }}>
          <img alt="" className="size-[64px] rounded-[14px]" height={64} src={logo} width={64} />
          <span className="text-[52px] font-[600] leading-[1] tracking-[-0.02em]">Banhaten</span>
        </div>
      </div>
    </Shot>
  )
}

export type FilmScene = { id: string; label: string; length: number; render: (p: number) => React.ReactNode }

/** The film, shot by shot. To add a shot, add it here; the clock and the scene list follow. */
export const filmScenes: FilmScene[] = [
  { id: "weights", label: "Type weights", length: 2400, render: (p) => <WeightsScene p={p} /> },
  { id: "scale", label: "Type scale", length: 1800, render: (p) => <ScaleScene p={p} /> },
  { id: "button", label: "Button", length: 1400, render: (p) => <ButtonScene p={p} /> },
  { id: "quantity", label: "Quantity input", length: 1400, render: (p) => <QuantityScene p={p} /> },
  { id: "spinner", label: "Spinner", length: 1000, render: (p) => <SpinnerScene p={p} /> },
  { id: "calendar", label: "Calendar", length: 1600, render: (p) => <CalendarScene p={p} /> },
  { id: "progress", label: "Progress", length: 1400, render: (p) => <ProgressScene p={p} /> },
  { id: "surfaces", label: "Surfaces", length: 1800, render: (p) => <SurfacesScene p={p} /> },
  { id: "menus", label: "Menus", length: 1400, render: (p) => <MenusScene p={p} /> },
  { id: "icons", label: "Icon sizes", length: 1200, render: (p) => <IconsScene p={p} /> },
  { id: "brands", label: "Brand themes", length: 1800, render: (p) => <BrandsScene p={p} /> },
  { id: "themes", label: "Theme switch", length: 2000, render: (p) => <ThemesScene p={p} /> },
  ...screens.map((screen, index): FilmScene => ({
    id: `screen-${screen.meta.id}`,
    label: screen.meta.title,
    length: SCREEN_LENGTH,
    render: (p) => <ScreenScene index={index} p={p} />,
  })),
  { id: "end", label: "End card", length: 3600, render: (p) => <EndScene p={p} /> },
]

export const FILM_DURATION = filmScenes.reduce((sum, scene) => sum + scene.length, 0)

/** The scene playing at `time` and how far into it the film is. */
export function sceneAt(time: number) {
  let start = 0
  for (const [index, scene] of filmScenes.entries()) {
    if (time < start + scene.length || index === filmScenes.length - 1) return { index, p: Math.min(scene.length, time - start), scene, start }
    start += scene.length
  }
  throw new Error("The film has no scenes")
}

/**
 * The example screens the film cuts to, rendered once out of sight. A lazy screen
 * shows a placeholder the first time it mounts; after this, every cut opens on the real thing.
 */
export const FilmWarmUp = React.memo(function FilmWarmUp() {
  return (
    <div aria-hidden="true" className="hidden" data-slot="film-warm-up">
      {themedCards.map((meta) => <ExampleCanvas key={meta.id} bare meta={meta} />)}
      {screens.map((screen) => <ExampleCanvas key={screen.meta.id} meta={screen.meta} />)}
    </div>
  )
})

/** Loads the example screens the film cuts to, so no shot opens on a placeholder. */
export function preloadFilm() {
  return Promise.all([...themedCards, ...screens.map((screen) => screen.meta)].map((meta) => loadExampleScreen(meta)))
}
