import { Search } from "@nine-thirty-five/material-symbols-react/rounded/500"

import { Alert } from "@/components/ui/alert"
import { Divider } from "@/components/ui/divider"
import { MenuItemText, MenuItemTitle, MenuPreview, MenuRadioGroup, MenuRadioItem } from "@/components/ui/menu"
import { Toggle } from "@/components/ui/toggle"
import { typographyStyles } from "@/typography-spec"
import { ease, out, pop, unit } from "../ping/motion"

const weights = ["regular", "medium", "semibold", "bold"]
const code = "bh-text-code-xs-regular text-[var(--bh-content-muted)]"
const center = "absolute inset-0 flex items-center justify-center"

// Tokens are read after the showcase stylesheet loads, before any shots are captured.
const css = getComputedStyle(document.documentElement)
const token = (name: string) => css.getPropertyValue("--bh-" + name).trim()

export function Weights({ p }: { p: number }) {
  return (
    <div className="absolute inset-y-[var(--bh-space-11xl-96)] inset-x-[var(--bh-space-14xl-192)] grid grid-cols-[1fr_auto_1fr] gap-[var(--bh-space-11xl-96)]">
      {["Inter", "Noto Sans Arabic"].map((font, side) => (
        <div key={font} className="flex flex-col justify-between" style={{ gridColumn: side ? 3 : 1, gridRow: 1 }}>
          {weights.map((name, i) => {
            const weight = weights[Math.min(i, Math.floor(p * 6))]
            const hit = ease(p, i / 5 - 0.12, 0.14) - ease(p, i / 5 + 0.09, 0.22)
            return (
              <div key={name} className={side ? "self-end text-end" : ""} style={{ transform: "scale(1.6)", transformOrigin: side ? "right" : "left" }}>
                <div className={code}>{font} &nbsp; / &nbsp; {weight} {token("font-weight-" + weight)}</div>
                <div
                  className="bh-text-display-xl"
                  lang={side ? "ar" : "en"}
                  dir={side ? "rtl" : "ltr"}
                  style={{
                    fontWeight: "var(--bh-font-weight-" + weight + ")",
                    letterSpacing: side ? "var(--bh-text-body-md-regular-letter-spacing)" : undefined,
                    color: Math.min(3, Math.floor(p * 5)) === i ? "var(--bh-content-brand-default)" : undefined,
                    transform: `translateX(${(side ? -1 : 1) * hit * 3}%)`,
                  }}
                >
                  {side ? "بنهاتن" : "Banhaten"}
                </div>
              </div>
            )
          })}
        </div>
      ))}
      <Divider direction="vertical" type="dotted" className="col-start-2 row-start-1 h-full" decorative />
    </div>
  )
}

const scale = [
  "display-sm", "heading-3xl-medium", "heading-2xl-medium", "heading-xl-medium", "heading-lg-medium",
  "heading-md-medium", "heading-sm-medium", "body-lg-regular", "body-md-regular", "body-sm-regular", "body-xs-regular",
].map((name) => typographyStyles.find((style) => style.id === name)!)

export function TypeScale({ p }: { p: number }) {
  return (
    <div className={center}>
      <div className="grid w-[calc(var(--bh-width-md-448)*2)] gap-[var(--bh-space-md-8)]" style={{ transform: "scale(1.82)" }}>
        {scale.map(({ id, fontSize, lineHeight }, i) => (
          <div key={id} className="flex items-center gap-[var(--bh-space-5xl-24)] whitespace-nowrap">
            <span className={code + " w-[var(--bh-space-13xl-160)]"}>{id}</span>
            <span className={code + " w-[var(--bh-space-10xl-80)]"}>{fontSize} / {lineHeight}</span>
            <span className={"bh-text-" + id} style={{ clipPath: `inset(0 ${100 * (1 - out(p + 0.08, i * 0.033, 0.72))}% 0 0)` }}>
              Design night in Banha
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

const layers = ["default", "subtle", "muted", "muted-hover", "raised"]
const surfaces = ["Canvas", "Section", "Selection", "Hover", "Alert"]
export function Surfaces({ p }: { p: number }) {
  return (
    <>
      {layers.map((name, i) => (
        <div
          key={name}
          className="absolute flex flex-col justify-between p-[var(--bh-space-5xl-24)]"
          style={{
            inset: `calc(var(--bh-space-10xl-80) * ${i}) calc(var(--bh-space-12xl-128) * ${i})`,
            background: `var(--bh-bg-${name})`,
            opacity: i ? out(p, (i - 1) * 0.08, 0.3) : 1,
            transform: `scale(${1 + (i ? 0.1 * (1 - out(p, (i - 1) * 0.08, 0.4)) : 0)})`,
            borderRadius: i ? "var(--bh-radius-3xl-16)" : undefined,
            boxShadow: i ? "var(--elevation-0" + i + ")" : undefined,
          }}
        >
          <div className={code} style={{ zoom: 1.6 }}>bg/{name}</div>
          <div className={code + " text-end"} style={{ zoom: 1.6 }}>{surfaces[i]}</div>
        </div>
      ))}
      <div className={center}>
        <div style={{ opacity: out(p, 0.32, 0.25), transform: `scale(${1.5 * pop(p, 0.32, 0.5)})` }}>
          <Alert isExpandable status="success" title="Link copied" description="Anyone with the link can join the guest list." />
        </div>
      </div>
    </>
  )
}

const menus = [
  ["Visibility", "Private", "Anyone with the link", "Public"],
  ["Sort by", "Name", "Date added", "Arrival time", "Status"],
  ["Remind me", "At the start", "10 minutes before", "30 minutes before", "1 hour before", "1 day before"],
]

export function Menus({ p }: { p: number }) {
  return (
    <div className={center}>
      <div className="flex items-start gap-[var(--bh-space-5xl-24)]" style={{ transform: "scale(2.28)" }}>
        {menus.map(([label, ...items], i) => (
          <div key={label} className="grid gap-[var(--bh-space-xl-12)]" style={{ opacity: out(p + 0.05, i * 0.09, 0.25) }}>
            <span className={code}>{label}</span>
            <MenuPreview aria-label={label} className="w-[var(--bh-menu-width)]">
              <MenuRadioGroup value={items[p > 0.26 + i * 0.16 ? i + 1 : 0]}>
                {items.map((item) => (
                  <MenuRadioItem value={item} key={item}><MenuItemText><MenuItemTitle>{item}</MenuItemTitle></MenuItemText></MenuRadioItem>
                ))}
              </MenuRadioGroup>
            </MenuPreview>
          </div>
        ))}
      </div>
    </div>
  )
}

const sizes = ["xl-12", "3xl-16", "4xl-20", "5xl-24", "6xl-32", "7xl-40"]
export function IconScale({ p }: { p: number }) {
  return (
    <div className={center}>
      <div className="flex items-end gap-[var(--bh-space-5xl-24)]" style={{ transform: "scale(3.5)" }}>
        {sizes.map((name, i) => {
          const size = `var(--bh-space-${name})`
          const selected = i === Math.min(5, Math.floor(p * 7))
          return (
            <div key={name} className="grid gap-[var(--bh-space-md-8)]" style={{ opacity: out(p + 0.08, i * 0.09, 0.26) }}>
              <Search
                className="outline-dashed outline-[length:var(--bh-border-width-default)] outline-[color:var(--bh-border-default)]"
                style={{ width: size, height: size, color: selected ? "var(--bh-content-brand-default)" : undefined }}
              />
              <span className="bh-text-heading-xs-semibold">{name.split("-")[1]}</span>
              <span className="bh-text-code-3xs-regular text-[var(--bh-content-muted)]">space/{name.split("-")[0]}</span>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export function SwitchStudy({ p }: { p: number }) {
  const on = p >= 0.42
  return (
    <div className={center}>
      <div className="grid justify-items-center gap-[var(--bh-space-5xl-24)]" style={{ transform: "scale(2)" }}>
        <div className="grid w-[var(--bh-space-19xl-384)] gap-[var(--bh-space-md-8)]">
          <div className={code + " text-center"}>40 × 24</div>
          <Divider decorative type="dotted" className="w-full" />
        </div>
        <div className="flex items-center gap-[var(--bh-space-5xl-24)]">
          <span className={code + " w-[var(--bh-space-13xl-160)] text-end"}>padding · 3</span>
          <div className="flex h-[var(--bh-space-16xl-256)] w-[var(--bh-space-19xl-384)] items-center justify-center">
            <div className="flex" style={{ transform: `scale(${9.6 - 0.4 * Math.sin(Math.PI * unit(p, 0.32, 0.2))})` }}>
              <Toggle aria-label="Guest reminders" checked={on} />
            </div>
          </div>
          <span className={code + " w-[var(--bh-space-13xl-160)]"}>handle · 18</span>
        </div>
        <Divider decorative type="dotted" className="w-[var(--bh-space-19xl-384)]" />
        <span className={code}>interactive/switch/{on ? "active" : "default"}</span>
        <div className="flex items-center gap-[var(--bh-space-5xl-24)]">
          <Toggle size="sm" checked={on} /><Toggle checked={on} /><Toggle checked={on} disabled />
        </div>
      </div>
    </div>
  )
}

const blues = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900]
export function Palette({ p }: { p: number }) {
  return (
    <div className="absolute inset-0 flex flex-col gap-[var(--bh-space-5xl-24)] bg-[var(--bh-bg-brand-default)] p-[var(--bh-space-11xl-96)] text-[var(--bh-content-on-brand)]">
      <div className="grid flex-1 grid-cols-5 grid-rows-2 gap-[var(--bh-space-5xl-24)]">
        {blues.map((step, i) => (
          <div
            key={step}
            className="flex flex-col justify-between p-[var(--bh-space-5xl-24)]"
            style={{
              background: `var(--bh-blue-${step})`,
              color: step < 500 ? "var(--bh-content-default)" : "var(--bh-content-on-color)",
              transform: `scaleY(${out(p + 0.06, i * 0.04, 0.4)})`,
              transformOrigin: "bottom",
            }}
          >
            <span className="bh-text-code-xs-regular" style={{ zoom: 1.8 }}>blue-{step}</span>
            <span className="bh-text-heading-lg-medium">{token("blue-" + step)}</span>
          </div>
        ))}
      </div>
      <div className="flex items-center justify-between pt-[var(--bh-space-5xl-24)]">
        <span className="bh-text-heading-lg-medium">bg/brand/default</span>
        <span className="bh-text-display-lg">{token("bg-brand-default")}</span>
      </div>
    </div>
  )
}
