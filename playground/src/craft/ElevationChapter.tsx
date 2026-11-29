import * as React from "react"

import { AttributeItem, AttributeList } from "@/components/ui/attribute"
import { Badge } from "@/components/ui/badge"
import { CardActions, CardSurface } from "@/components/ui/card"
import { Item, ItemActions, ItemContent, ItemDescription, ItemGroup, ItemMedia, ItemTitle } from "@/components/ui/item"
import { SegmentedControl, SegmentedControlItem } from "@/components/ui/segmented-control"
import { ToggleField } from "@/components/ui/toggle"
import { cn } from "@/lib/utils"
import { castPortrait } from "../lib/portraits"
import { after, Chapter, Control, Readout, Scene, useAutoplay } from "./kit"

const photo = new URL("../assets/images/nature-04.jpg", import.meta.url).href

const surfaces = [
  { id: "light", label: "Light" },
  { id: "dark", label: "Dark" },
  { id: "brand", label: "Brand" },
  { id: "gradient", label: "Gradient" },
  { id: "photo", label: "Photo" },
] as const
type Surface = (typeof surfaces)[number]["id"]

export const elevationLevels = ["01", "02", "03", "04", "05", "06", "07"] as const
type Level = (typeof elevationLevels)[number]

const surfaceClass: Record<Surface, string> = {
  light: "bg-[var(--bh-bg-muted)]",
  dark: "bg-[var(--bh-bg-default)]",
  brand: "bg-[var(--bh-bg-brand-bold)]",
  gradient: "bg-[linear-gradient(135deg,var(--bh-bg-accent-purple-default),var(--bh-bg-accent-rose-default)_55%,var(--bh-bg-accent-amber-default))]",
  photo: "bg-cover bg-center",
}

/**
 * The comparison baseline: one blurred shadow with the same reach as the level's
 * largest layer, and no ring. It is deliberately not a token.
 */
const reach: Record<Level, number> = { "01": 0, "02": 1, "03": 3, "04": 6, "05": 12, "06": 24, "07": 48 }
function singleBlur(level: Level) {
  const y = reach[level]
  return y === 0 ? "none" : `0px ${y}px ${y * 2}px 0px rgb(0 0 0 / 0.16)`
}

/** Top-level comma split, so the commas inside rgb() don't count as layers. */
export function shadowLayers(value: string) {
  return value.split(/,(?![^(]*\))/).map((layer) => layer.trim()).filter(Boolean)
}

function SampleCard({ label, caption, style }: { label: string; caption?: string; style: React.CSSProperties }) {
  return (
    <div className="grid w-full max-w-[340px] justify-items-center gap-[var(--bh-space-xl-12)]">
    <CardSurface
      aria-label={label}
      className="w-full max-w-none flex-col gap-[var(--bh-space-3xl-16)] p-[var(--bh-space-4xl-20)] transition-shadow duration-300"
      style={style}
    >
      <ItemGroup variant="plain" size="md" className="-mx-[var(--bh-item-md-padding-x)]">
        <Item>
          <ItemMedia variant="avatar"><img src={castPortrait("Laila Mansour")} alt="" /></ItemMedia>
          <ItemContent>
            <ItemTitle>Laila Mansour</ItemTitle>
            <ItemDescription>Product designer</ItemDescription>
          </ItemContent>
          <ItemActions><Badge color="green" type="dot">Online</Badge></ItemActions>
        </Item>
      </ItemGroup>
      <AttributeList>
        <AttributeItem label="Office">Banha, 2nd floor</AttributeItem>
        <AttributeItem label="Joined">March 2024</AttributeItem>
      </AttributeList>
      <CardActions primaryLabel="Message" secondaryLabel="View profile" />
    </CardSurface>
    {caption ? <Badge color="neutral" badgeStyle="solid">{caption}</Badge> : null}
    </div>
  )
}

export function ElevationChapter() {
  const [surface, setSurface] = React.useState<Surface>("light")
  const [level, setLevel] = React.useState<Level>("04")
  const [compare, setCompare] = React.useState(false)
  const [recipe, setRecipe] = React.useState("")
  const scene = React.useRef<HTMLDivElement>(null)

  const autoplay = useAutoplay(() => {
    const next = after(elevationLevels, level)
    setLevel(next)
    if (next === "01") setSurface(after(surfaces.map((item) => item.id), surface))
  })

  // The value the browser resolved for this level on this surface, read live.
  React.useLayoutEffect(() => {
    if (scene.current) setRecipe(getComputedStyle(scene.current).getPropertyValue(`--elevation-${level}`).trim())
  }, [surface, level])

  const layers = shadowLayers(recipe)
  const ours: React.CSSProperties = {
    ["--bh-card-border" as string]: `var(--elevation-${level}-ring)`,
    boxShadow: `var(--elevation-${level}-shadow)`,
  }
  const plain: React.CSSProperties = { ["--bh-card-border" as string]: "transparent", boxShadow: singleBlur(level) }

  return (
    <Chapter
      id="elevation"
      number="01"
      title="Shadows that hold on any surface"
      claim="Seven elevation levels, each built from stacked soft layers and a hairline ring. Change what is underneath and the card keeps a clean edge."
      autoplay={autoplay}
      controls={
        <>
          <Control label="Surface">
            <SegmentedControl aria-label="Surface" density="compact" value={surface} onValueChange={(value) => { const next = surfaces.find((item) => item.id === value); if (next) setSurface(next.id) }}>
              {surfaces.map((item) => <SegmentedControlItem key={item.id} value={item.id}>{item.label}</SegmentedControlItem>)}
            </SegmentedControl>
          </Control>
          <Control label="Level">
            <SegmentedControl aria-label="Elevation level" density="compact" value={level} onValueChange={(value) => { const next = elevationLevels.find((item) => item === value); if (next) setLevel(next) }}>
              {elevationLevels.map((item) => <SegmentedControlItem key={item} value={item} className="tabular-nums">{item}</SegmentedControlItem>)}
            </SegmentedControl>
          </Control>
          <ToggleField size="sm" checked={compare} onCheckedChange={setCompare} label="Compare with one blur" />
        </>
      }
      note="The comparison card uses a single blurred shadow with the same reach and no ring, the way a quick shadow is usually written."
    >
      <Scene
        ref={scene}
        data-slot="craft-elevation-stage"
        data-surface={surface}
        brand={surface === "brand" ? "blue" : "gray"}
        mode={surface === "dark" ? "dark" : "light"}
        className={cn("grid gap-[var(--bh-space-7xl-40)] rounded-[var(--bh-radius-6xl-28)] px-[var(--bh-space-3xl-16)] py-[var(--bh-space-8xl-48)] transition-colors duration-300 md:px-[var(--bh-space-6xl-32)] md:py-[var(--bh-space-9xl-64)]", surfaceClass[surface])}
        style={surface === "photo" ? { backgroundImage: `url("${photo}")` } : undefined}
      >
        <div className="flex flex-wrap items-start justify-center gap-[var(--bh-space-7xl-40)]">
          <SampleCard label={`Card at elevation ${level}`} caption={compare ? `Banhaten elevation-${level}` : undefined} style={ours} />
          {compare ? <SampleCard label="Card with one blurred shadow" caption="One blur, no ring" style={plain} /> : null}
        </div>
        <ul aria-label="All seven levels" className="flex flex-wrap justify-center gap-[var(--bh-space-4xl-20)]">
          {elevationLevels.map((item) => (
            <li
              key={item}
              aria-current={item === level ? "true" : undefined}
              className="grid size-[var(--bh-space-9xl-64)] place-items-center rounded-[var(--bh-radius-3xl-16)] bg-[var(--bh-bg-raised)] bh-text-body-sm-medium tabular-nums text-[var(--bh-content-subtle)] outline-solid outline-[length:var(--bh-border-width-default)] outline-offset-[calc(var(--bh-border-width-default)*-1)] aria-[current=true]:text-[var(--bh-content-default)]"
              style={{ outlineColor: `var(--elevation-${item}-ring)`, boxShadow: `var(--elevation-${item}-shadow)` }}
            >
              {item}
            </li>
          ))}
        </ul>
      </Scene>
      <Readout className="items-baseline">
        <Badge color="neutral" badgeStyle="outline">{`elevation-${level}`}</Badge>
        <span>{layers.length} layers on this surface</span>
        <code dir="ltr" className="basis-full break-words font-[family-name:var(--bh-font-family-mono)] text-[length:var(--bh-text-body-xs-regular-font-size)] leading-[var(--bh-text-body-xs-regular-line-height)] text-[var(--bh-content-subtle)]">{recipe}</code>
      </Readout>
    </Chapter>
  )
}
