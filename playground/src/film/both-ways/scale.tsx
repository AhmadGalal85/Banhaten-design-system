import * as React from "react"
import { Scene } from "../../craft/kit"
import { coverFacts } from "../../covers/parts"
import {
  BadgesTile, ButtonsTile, CheckboxTile, SlidersTile, SwitchesTile, TabsTile, TagsTile, UploadTile,
} from "../../landing/CompactTiles"
import { BalanceCard, CodeCard, ContactCard, FocusCard, SearchCard } from "../../landing/SmallCards"
import { CourseCard, DeliveryCard, InvoiceCard, LeaveRequestCard, PodcastCard, RoomCard, TripCard } from "../../landing/ShowcaseCards"
import { lookBrands } from "../../landing/home-look"
import { BlueprintFilm } from "../../reveal/BlueprintFilm"
import { Screen as Store } from "../../app/examples/screens/dashboards/store-overview"
import { Screen as Orders } from "../../app/examples/screens/dashboards/orders-table"
import { Screen as Copilot } from "../../app/examples/screens/ai/agent-run-approval"
import { Screen as Wallet } from "../../app/examples/screens/mobile/virtual-travel-card"
import { Screen as Tracker } from "../../app/examples/screens/mobile/pharmacy-delivery-tracker"
import { Screen as Plans } from "../../app/examples/screens/mobile/gym-membership-picker"
import { Screen as Card } from "../../app/examples/screens/mobile/card-wallet"
import { Screen as Settings } from "../../app/examples/screens/settings/notification-settings"
import { Screen as Patient } from "../../app/examples/screens/forms/clinic-patient-sign-in"
import { Screen as Audit } from "../../app/examples/screens/dashboards/settings-audit-log"
import { Arabic, blue, Center, enter, ink, Layer, move, out, Pair, paper, Rosette, sides } from "./motion"

const columns = [
  [RoomCard, SwitchesTile, BalanceCard, InvoiceCard],
  [ContactCard, CourseCard, BadgesTile, FocusCard],
  [LeaveRequestCard, ButtonsTile, DeliveryCard, TabsTile, SlidersTile],
  [CodeCard, TripCard, ContactCard, CheckboxTile],
  [SearchCard, InvoiceCard, SlidersTile, LeaveRequestCard, BadgesTile],
  [TagsTile, PodcastCard, SwitchesTile, BalanceCard],
  [DeliveryCard, UploadTile, RoomCard, SearchCard],
]

/** The two scripts share the wall, the original landing-page widgets and the brand. */
function Wall({ t }: { t: number }) {
  const zoom = out(t, -.12, 2.87)
  const label = move(t, 1.02, .98)
  return (
    <Layer style={{ background: paper, perspective: 2200 }}>
      <Center style={{
        gap: 22, alignItems: "flex-start", top: -86,
        transform: `rotateX(${(1 - zoom) * 37}deg) rotateZ(${-13 + 8 * zoom + .65 * t}deg) scale(${1.9 - 1.02 * zoom - .022 * t})`,
      }}>
        {columns.map((column, i) => (
          <Scene key={i} direction={i >= 3 ? "rtl" : "ltr"} brand="blue" className="flex shrink-0 flex-col"
            style={{ gap: 22, width: 366, transform: `translateY(${(i % 2 ? 1 : -1) * (88 - t * 39) - 46}px)` }}>
            {column.map((Tile, j) => <Tile key={j} />)}
          </Scene>
        ))}
      </Center>
      <Center style={{ opacity: label, background: "radial-gradient(ellipse 48% 62%,#eff4ffed, transparent)", transform: `scale(${.86 + .14 * label})` }}>
        <div style={{ background: blue, color: "white", padding: "48px 96px 62px", borderRadius: 48, textAlign: "center", boxShadow: "0 30px 75px #12328d4a" }}>
          <div style={{ fontSize: 164, fontWeight: 600, letterSpacing: "-.062em", lineHeight: 1.09 }}>{coverFacts.components}</div>
          <div style={{ fontSize: 48, display: "flex", alignItems: "center", gap: 32, letterSpacing: "-.04em" }}>
            <span>Components</span><Rosette size={44} /><Arabic>مكوّنًا</Arabic>
          </div>
        </div>
      </Center>
    </Layer>
  )
}

export function Assembly({ t }: { t: number }) {
  return (
    <Layer>
      {t < 4.68 && <Layer className="bw-blueprint"><BlueprintFilm /></Layer>}
      {t >= 4 && <Layer style={{ clipPath: `inset(${100 * (1 - move(t, 4, .66))}% 0 0)` }}>
        <Wall t={t - 4.2} />
      </Layer>}
    </Layer>
  )
}

function Palette({ t }: { t: number }) {
  return (
    <Layer style={{ background: paper }}>
      <Pair en={`${coverFacts.brands} brand themes`} ar="١٠ سمات لعلامتك التجارية" style={{ fontSize: 76, ...enter(t, 0) }} />
      <div style={{ position: "absolute", left: 112, top: 300, width: 1696, display: "flex", gap: 12 }}>
        {lookBrands.map(({ id, label }, i) => {
          const reveal = out(t, i * .2, .62)
          return <Scene key={id} brand={id} className="flex-1" style={{ opacity: reveal, transform: `translateY(${(1 - reveal) * 490}px)` }}>
            <div style={{ borderRadius: 28, overflow: "hidden" }}>
              {["subtle", "soft", "default", "strong", "bold"].map((tone, j) => <div key={tone} style={{
                display: "grid", placeItems: "center", background: `var(--bh-bg-brand-${tone})`, height: j === 2 ? 224 : 94,
              }}>{j === 2 && <Rosette size={92} color="var(--bh-content-on-brand)" progress={reveal} />}</div>)}
            </div>
            <div style={{ textAlign: "center", paddingTop: 20, fontSize: 30, fontWeight: 500, letterSpacing: "-.04em" }}>{label}</div>
          </Scene>
        })}
      </div>
    </Layer>
  )
}

function ThemeLayer({ t, dark }: { t: number; dark: boolean }) {
  const brand = t < 3.5 ? "blue" : t < 4 ? "purple" : t < 4.5 ? "green" : t < 6 ? "blue" : t < 6.5 ? "pink" : t < 7 ? "teal" : "blue"
  const radius = t < 3.5 || t >= 7 ? "default" : t < 4 || t >= 6.5 ? "sharp" : "rounded"
  return (
    <Scene brand={brand} mode={dark ? "dark" : "light"} data-radius={radius} className="absolute inset-0"
      style={{ background: dark ? "var(--bh-bg-muted)" : "var(--bh-bg-brand-subtle)" }}>
      <Pair en={dark ? "Dark mode" : "Light mode"} ar={dark ? "الوضع الداكن" : "الوضع الفاتح"} style={{ top: 72, ...enter(t, 2.78) }} />
      <Center style={{ top: 145, gap: 28, transform: `scale(${1.36 + (t - 2.5) * .011})` }}>
        <div style={{ width: 360, ...enter(t, 2.8, 72) }}><CourseCard /></div>
        <div style={{ width: 360, display: "grid", gap: 26, ...enter(t, 2.92, 72) }}>
          <BalanceCard /><SwitchesTile /><ButtonsTile />
        </div>
        <Scene brand={brand} mode={dark ? "dark" : "light"} direction="rtl" style={{ width: 360, ...enter(t, 3, 72) }}>
          <CourseCard />
        </Scene>
      </Center>
    </Scene>
  )
}

export function Themes({ t }: { t: number }) {
  return (
    <Layer>
      {t < 3.16 && <Palette t={t} />}
      {t >= 2.52 && <Layer style={{ clipPath: `inset(${100 * (1 - move(t, 2.52, .63))}% 0 0)` }}>
        {t < 5.66 && <ThemeLayer t={t} dark={false} />}
        {t >= 4.58 && <Layer style={{ clipPath: `inset(0 0 0 ${100 * (1 - move(t, 4.58, 1.06))}%)` }}>
          <ThemeLayer t={t} dark />
        </Layer>}
      </Layer>}
    </Layer>
  )
}

const phones = [Plans, Wallet, Tracker, Card]
const desktops = [Patient, Store, Copilot, Audit, Orders, Settings]

const Desktop = React.memo(function Desktop({ index }: { index: number }) {
  const Screen = desktops[index]
  return <Scene brand="blue" mode={index === 2 || index === 3 ? "dark" : "light"} className="flex shrink-0 flex-col overflow-hidden bg-[var(--bh-bg-default)]"
    style={{ width: 1440, height: 920, borderRadius: 26, boxShadow: "var(--elevation-07)" }}>
    <Screen />
  </Scene>
})

export function Products({ t }: { t: number }) {
  const pull = move(t, 4.55, 1.8)
  const index = t < 3.65 ? 1 : t < 4.6 ? 2 : 4
  const zoom = 1.16 + .046 * (t - 2.28) - .69 * pull
  return (
    <Layer style={{ background: t < 2.28 ? ink : paper, perspective: 3000 }}>
      {t < 2.28 ? (
        <Center style={{ gap: 34, transform: `rotateZ(${-8 + out(t, -.1, 2.4) * 8}deg) scale(${1.35 - .38 * out(t, 0, 2.6)})` }}>
          {phones.map((Phone, i) => <Scene key={i} brand="blue" style={{
            width: 402, height: 874, background: "white", borderRadius: 28, overflow: "hidden",
            transform: `translateY(${(i % 2 ? 1 : -1) * (870 * (1 - out(t, -.23 + i * .07, 1.3)) + 68 - t * 44)}px)`,
          }}>
            <Phone />
          </Scene>)}
        </Center>
      ) : (
        <Center style={{ flexWrap: "wrap", gap: 68, width: 4456, height: 1908, left: -1268, top: -414,
          transform: `rotateZ(${-6 * pull}deg) scale(${zoom}) translate(${(1 - pull) * (index === 2 ? -1508 : 0)}px,${(1 - pull) * (index === 4 ? -445 : 507)}px)`,
        }}>
          {desktops.map((_, i) => <Desktop index={i} key={i} />)}
        </Center>
      )}
      {t >= 5.42 && <Center style={{ color: "white", background: `rgba(6,19,51,${out(t, 5.5, .9) * .74})` }}>
        <div style={{ textAlign: "center", ...enter(t, 5.52, 100, .8) }}>
          <div style={{ fontSize: 222, fontWeight: 600, lineHeight: 1, letterSpacing: "-.08em" }}>{coverFacts.screens}</div>
          <div style={{ fontSize: 57, display: "flex", alignItems: "center", gap: 42, letterSpacing: "-.04em" }}>
            <span>Product examples</span><Rosette size={68} /><Arabic>مثالًا تطبيقيًا</Arabic>
          </div>
        </div>
      </Center>}
      <Layer style={{ background: blue, clipPath: `circle(${move(t, 7.46, .6) * 61}% at center)` }} />
    </Layer>
  )
}

export function Poster() {
  return (
    <Layer style={{ background: blue, color: "white" }}>
      <Pair en="Banhaten" ar="بنهاتن" style={{ top: 70, fontSize: 46 }} />
      <Center style={{ height: 178 }}><Rosette size={94} /></Center>
      <Pair en="One system." ar="نظام واحد" style={{ top: 175, fontSize: 115, letterSpacing: "-.06em" }} />
      <Pair en="Both ways." ar="في الاتجاهين" style={{ top: 312, fontSize: 115, color: "#c8deff", letterSpacing: "-.06em" }} />
      {sides.map(ar => <Scene key={String(ar)} brand="blue" direction={ar ? "rtl" : "ltr"} style={{
        position: "absolute", width: 380, top: 590, left: ar ? 1170 : 370, transformOrigin: "50% 0",
        transform: `rotate(${ar ? 6 : -6}deg) scale(1.76)`,
      }}><CourseCard /></Scene>)}
    </Layer>
  )
}
