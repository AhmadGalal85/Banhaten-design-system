import { memo, type ComponentType } from "react"
import { Scene } from "../../craft/kit"
import { TeamWidget, ProfileWidget } from "../../landing/PeopleWidgets"
import { MeetingWidget, ChecklistWidget } from "../../landing/WorkWidgets"
import { NotificationsWidget, StorageWidget } from "../../landing/SettingsWidgets"
import { ContactCard, BalanceCard, FocusCard, SearchCard, LunchPollCard } from "../../landing/SmallCards"
import { CourseCard, TripCard, LeaveRequestCard, DeliveryCard, RoomCard, InvoiceCard } from "../../landing/ShowcaseCards"
import { TagsTile, SwitchesTile, SlidersTile, TabsTile, BadgesTile } from "../../landing/CompactTiles"
import { Screen as Travel } from "../../app/examples/screens/mobile/virtual-travel-card"
import { Screen as Delivery } from "../../app/examples/screens/mobile/pharmacy-delivery-tracker"
import { Screen as Membership } from "../../app/examples/screens/mobile/gym-membership-picker"
import { Screen as Plans } from "../../app/examples/screens/mobile/plan-options"
import { Screen as Store } from "../../app/examples/screens/dashboards/store-overview"
import { Screen as Clinic } from "../../app/examples/screens/dashboards/clinic-dashboard"
import { Screen as Orders } from "../../app/examples/screens/dashboards/orders-table"
import { Screen as Schedule } from "../../app/examples/screens/dashboards/schedule"
import { Screen as Audit } from "../../app/examples/screens/dashboards/settings-audit-log"
import { Screen as Projects } from "../../app/examples/screens/dashboards/project-list-task-panel"
import { Screen as Agent } from "../../app/examples/screens/ai/agent-run-approval"
import { Screen as Credits } from "../../app/examples/screens/settings/credits-settings"
import { Screen as Notifications } from "../../app/examples/screens/settings/notification-settings"
import { cobalt, ease, fill, lime, Logo, mix, night, out, pearl, Placed, pop, pos, raised, row, Sonar } from "./motion"
import { MusicPlayer, playerHeight, playerWidth, playerX, playerY, playerZ, Record } from "./record"

// Lists on each side of the player are anchored to its top and bottom, so no
// knowledge of the height of a translated card is needed to position the wall.
const stacks = [
  [[LeaveRequestCard, BadgesTile, StorageWidget], [SearchCard, RoomCard]],
  [[ChecklistWidget, SlidersTile, ContactCard], [ProfileWidget, LunchPollCard, TagsTile]],
  [[TripCard, FocusCard], [TeamWidget, SwitchesTile, InvoiceCard]],
  [[MeetingWidget, TabsTile, NotificationsWidget], [CourseCard, BalanceCard]],
  [[RoomCard, ContactCard], [DeliveryCard, BadgesTile, SearchCard]],
]

const brands = ["teal", "purple", "blue", "blue", "pink"] as const
const Stack = memo(function Stack({ i, light }: { i: number; light: boolean }) {
  return <Scene brand={brands[i]}
    mode={light ? "light" : "dark"} direction={i % 2 ? "ltr" : "rtl"} style={{ position: "relative", width: playerWidth }}>
    {stacks[i].map((list, j) => <div key={j} style={{
      position: "absolute", width: "100%", display: "flex", flexDirection: "column", gap: 20,
      [j ? "top" : "bottom"]: (i === 2 ? playerHeight / 2 + 10 : 0) + 10,
    }}>
      {list.map((Tile, n) => <div key={n}><Tile /></div>)}
    </div>)}
  </Scene>
})

function Wall({ t }: { t: number }) {
  const open = ease(t, 26.29, 1.2)
  const second = ease(t, 27.7, 1.41)
  const exit = ease(t, 29.36, 1.12)
  const z = mix(playerZ, 1.45, open) - .48 * second - .24 * exit
  const x = mix(playerX, 960, open)
  const y = mix(playerY, 540, open)
  const rot = -6 * open + 9 * second - 3 * exit
  const scroll = (t - 26.29) * 28
  const bright = ease(t, 27.53, 1.29)
  return <div style={{ ...fill, background: night }}>
    <div style={{ ...fill, background: pearl, opacity: bright }} />
    <div style={{ ...fill, background: cobalt, opacity: exit }} />
    <div style={{ ...pos(x, y, 0, 0), transform: `rotate(${rot}deg) scale(${z})` }}>
      {stacks.map((_, i) => {
        const d = i - 2
        const away = ease(t, 29.42 + Math.abs(d) * .07, .98)
        const drift = [132, -221, 0, 210, -122][i] + (i % 2 ? 1 : -1) * scroll
        const edge = ease(t, 27.58 + .156 * i, .54)
        return <div key={i} style={{
          ...pos((396 + 305 * (1 - open)) * d - playerWidth / 2, open * drift + (i % 2 ? 1 : -1) * 2430 * away),
          opacity: 1 - away,
        }}>
          <div style={{ opacity: i === 2 ? out(t, 26.29, .36) : 1 }}><Stack i={i} light={edge > .5}/></div>
          {i === 2 && <Placed x={playerWidth / 2} y={0}>
            <Scene mode={edge > .5 ? "light" : "dark"} brand="blue"><MusicPlayer t={t}/></Scene>
          </Placed>}
        </div>
      })}
    </div>
  </div>
}

const phones = [Delivery, Membership, Travel, Plans]

function RouteMap() {
  return <svg style={{ ...pos(0, 0, 402, 180) }} viewBox="0 0 402 156" preserveAspectRatio="none" fill="none">
    <rect width="402" height="156" fill="#e2e7ee"/>
    <path d="M-50 124L98 81L126 170H-50ZM298 -20L412 -8V86L320 50Z" fill="#b1e2c6"/>
    <g stroke="white" strokeWidth="5" transform="rotate(-21 201 80)">
      {Array.from({ length: 11 }, (_, i) => <path key={i} d={`M${i * 47 - 30} -115v390`}/>)}
      {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M-34 ${i * 42 - 80}h500`}/>)}
      <path d="M-25 79H410" strokeWidth="12" />
    </g>
    <path d="M-5 157L149 98L128 45L215 11L238 66L305 40" stroke="#3276ff" strokeWidth="6" strokeLinejoin="round"/>
    <circle cx="305" cy="40" r="22" fill="#3276ff" opacity=".22"/>
    <circle cx="305" cy="40" r="11" fill="#3276ff" stroke="white" strokeWidth="4"/>
  </svg>
}
const Phone = memo(function Phone({ index }: { index: number }) {
  const Screen = phones[index]
  return <Scene brand={index === 1 ? "purple" : "blue"} style={{
    position: "relative", width: 402, height: 874, borderRadius: 30, overflow: "hidden", display: "flex", flexDirection: "column",
    background: "var(--bh-bg-default)", ...raised(7),
  }}><Screen />{index === 0 && <RouteMap/>}</Scene>
})

function Mobile({ t }: { t: number }) {
  return <div style={fill}>
    {phones.map((_, i) => {
      const sign = i % 2 ? -1 : 1
      const up = ease(t, 29.37 + (i === 0 || i === 3 ? .14 : 0), .94)
      const exit = ease(t, 31.49 + (i === 0 || i === 3 ? 0 : .08), .91)
      const x = 960 + (i - 1.5) * (443 + 32 * (1 - up)) + (i > 1 ? 1 : -1) * 1180 * exit
      const y = 540 + sign * ((1 - up) * 1250 + 36 + 27 * Math.cos((t - 30.4) * 2))
      return <Placed key={i} x={x} y={y} z={.96 + .03 * up} angle={sign * (1 - up) * 11}><Phone index={i}/></Placed>
    })}
  </div>
}

// In clockwise order. Each of the eight windows takes one specific position
// in Mark's 28-unit viewBox before handing off to the library SVG.
const screens = [Projects, Schedule, Clinic, Agent, Orders, Credits, Notifications, Audit]
const points = [[0,-1], [1,-1], [1,0], [1,1], [0,1], [-1,1], [-1,0], [-1,-1]]
const width = 1440, height = 920

const Desktop = memo(function Desktop({ Screen, dark }: { Screen: ComponentType; dark: boolean }) {
  return <Scene brand="blue" mode={dark ? "dark" : "light"} style={{
    display: "flex", flexDirection: "column", width, height, overflow: "hidden", borderRadius: 26, background: "var(--bh-bg-default)",
  }}><Screen/></Scene>
})

function Screens({ t }: { t: number }) {
  const open = ease(t, 31.56, .98)
  const pull = ease(t, 33.26, 1.69)
  const z = mix(1.058, .342, pull) + .014 * (t - 33) * (1 - pull)
  const close = ease(t, 35.31, .86)
  const aperture = mix(0, width, open) * (1 - close)
  const seal = ease(t, 35.46, 1.26)
  return <div style={fill}>
    {t >= 33.08 && <div style={{ ...fill, opacity: .54 * seal }}><Sonar t={t - 35.04} /></div>}
    <Placed x={960} y={540} z={z} style={{
      clipPath: `inset(${(1 - open + close) * 140}px ${(width - aperture) / 2}px round ${30 + 160 * close}px)`,
      opacity: 1 - close,
    }}><Desktop Screen={Store} dark={false}/></Placed>
    {t >= 33.08 && <div style={{ ...fill, transform: `rotate(${-60 * Math.sin(seal * Math.PI) * seal}deg)` }}>
      {screens.map((Screen, i) => {
        const [dx, dy] = points[i]
        const diagonal = i % 2 === 1
        const p = ease(t, 35.32 + i * .014, 1.18)
        const reveal = ease(t, 33.39 + .045 * i, .59)
        const side = (diagonal ? 3.3056 : 4.6747) * 12
        const distance = (diagonal ? 4.9583 : 6.6111) * 12
        const x = 960 + dx * mix((width + 75) * z + 678 * (1 - reveal), distance, p)
        const y = 540 + dy * mix((height + 75) * z + 678 * (1 - reveal), distance, p)
        const bleach = ease(t, 35.51 + .032 * i, .48)
        return <Placed key={i} x={x} y={y} angle={(diagonal ? 0 : 45) * p}>
          <div style={{
            width: mix(width * z, side, p), height: mix(height * z, side, p),
            background: "white", overflow: "hidden", position: "relative", borderRadius: (1 - p) * 26 * z,
          }}>
            {bleach < 1 && <div style={{ ...pos(0, 0), transformOrigin: "top left", transform: `scale(${z})`, opacity: 1 - bleach }}>
              <Desktop Screen={Screen} dark={i === 1 || i === 3 || i === 6} />
            </div>}
          </div>
        </Placed>
      })}
    </div>}
  </div>
}

function Signoff({ t }: { t: number }) {
  const lock = ease(t, 36.86, .89)
  const lettering = out(t, 37.25, .82)
  const line = out(t, 37.58, .68)
  return <div style={{ ...fill, color: "white" }}>
    <Sonar t={1.65 + t - 36.7} alpha={.54 * (1 - lock)} />
    <Placed x={960} y={540} z={1 - .048 * (39.95 - t) * lock}>
      <div style={{ width: 1280, height: 600 }}>
        <Placed x={mix(640, 207, lock)} y={mix(300, 251, lock)} z={mix(1, .58, lock)} angle={90 * lock}>
          <Logo size={336} disc="transparent" petals="white" />
        </Placed>
        <div style={{ ...pos(mix(776, 310, lock), 130), whiteSpace: "nowrap", fontSize: 196, lineHeight: 1.18, fontWeight: 600,
          letterSpacing: "-.065em", clipPath: `inset(0 ${100 * (1 - lettering)}% 0 0)`,
        }}>Banhaten</div>
        <Placed x={640} y={463 + 50 * (1 - line)} style={{ opacity: line }}>
          <div style={{ ...row, gap: 37, fontSize: 54, fontWeight: 500 }}>
            <span style={{ letterSpacing: "-.04em" }}>Design System</span>
            <div style={{ width: 17, height: 17, background: lime, borderRadius: 20, transform: `scale(${pop(t, 37.61, .54)})` }}/>
            <span dir="rtl" lang="ar">نظام التصميم</span>
          </div>
        </Placed>
      </div>
    </Placed>
  </div>
}

export function Finale({ t }: { t: number }) {
  if (t < 26.29) return <Record t={t} retreat={ease(t, 25.76, .53)}/>
  return <div style={{ ...fill, background: cobalt }}>
    {t < 30.5 && <Wall t={t}/>}
    {t >= 29.37 && t < 32.5 && <Mobile t={t}/>}
    {t >= 31.56 && t < 36.72 && <Screens t={t}/>}
    {t >= 36.72 && <Signoff t={t}/>}
  </div>
}
