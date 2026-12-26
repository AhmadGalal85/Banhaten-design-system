import {
  AddIcon,
  ArrowForwardIcon,
  CalendarMonthIcon,
  ChatIcon,
  CheckIcon,
  CloudIcon,
  CodeIcon,
  FavoriteIcon,
  FolderIcon,
  GridViewIcon,
  ImageIcon,
  MailIcon,
  MusicNoteIcon,
  NotificationsIcon,
  PaletteIcon,
  SearchIcon,
  SettingsIcon,
  ShoppingBagIcon,
  StarIcon,
} from "@/components/ui/icons"
import { Kbd } from "@/components/ui/kbd"
import { portraits } from "../../lib/portraits"
import { center, ease, fill, mix, mono, out, Placed, pop, pos, row, unit } from "../ping/motion"
import { blue, count, Emblem, Field, ice, ink, milk, rad, type } from "./art"

const icons = [
  MailIcon,
  MusicNoteIcon,
  CalendarMonthIcon,
  FavoriteIcon,
  CloudIcon,
  CodeIcon,
  ChatIcon,
  ImageIcon,
  ShoppingBagIcon,
  StarIcon,
  SettingsIcon,
  NotificationsIcon,
]
const tints = [
  "#228bff",
  "#ff3f6a",
  "#fb6b27",
  "#ec3373",
  "#54a2fc",
  "#333857",
  "#09b974",
  "#7250ed",
  "#fb5239",
  "#f99509",
  "#717998",
  "#874bea",
]
const angles = icons.map((_, i) => (-75 + i * 30) * rad)

function Satellites({ t }: { t: number }) {
  const faces = t >= 6.5
  const dark = t < 5.75
  const expand = out(t, 5, 0.68)
  const gather = ease(t, 7.04, 0.72)
  const bg = faces ? ice : dark ? ink : blue
  const width = 700 * expand
  const height = 382 * expand
  return (
    <Field bg={bg}>
      <svg width={1920} height={1080} style={{ ...fill, opacity: (1 - gather) * expand }}>
        {[-1, 0, 1].map((i) => (
          <ellipse
            key={i}
            cx={960}
            cy={540}
            rx={width * (1 + 0.18 * i)}
            ry={height * (1 + 0.18 * i)}
            fill="none"
            stroke={faces ? blue : "white"}
            strokeOpacity={i ? 0.1 : 0.3}
            strokeWidth={i ? 1.4 : 2}
            strokeDasharray={i ? "5 14" : undefined}
            strokeDashoffset={t * 70}
          />
        ))}
      </svg>
      {icons.map((Icon, i) => {
        const a = angles[i] - 2.45 * (1 - ease(t, 4.7, 2.83))
        const slot = i < 6 ? 1 + i : i - 12
        const x = mix(Math.cos(a) * width, slot * 148, gather)
        const y = (1 - gather) * Math.sin(a) * height
        const zoom = (1 + 0.13 * Math.sin(a)) * (1 - gather) + gather * 1.23
        return (
          <Placed key={i} x={960 + x} y={540 + y} z={pop(t, 5 + i * 0.013, 0.4) * zoom}>
            <div
              style={{
                ...center,
                width: 150,
                height: 150,
                borderRadius: dark ? 39 : 100,
                background: dark ? "#202432" : "white",
                color: dark && i === 5 ? "#bdc5f4" : tints[i],
                boxShadow: faces
                  ? `0 0 0 9px ${ice}`
                  : "inset 0 2px 3px #ffffff35,0 10px 15px -6px #01041438,0 20px 52px -12px #030d4e5e",
              }}
            >
              {faces && (i === 6 || i === 5) ? (
                <span style={{ ...type, fontSize: 50, color: blue }}>{i === 5 ? "+8" : "+"}</span>
              ) : faces ? (
                <img
                  alt=""
                  style={{ width: "100%", height: "100%", borderRadius: 100 }}
                  src={portraits[i > 6 ? i - 2 : i]}
                />
              ) : (
                <Icon style={{ width: 85, height: 85 }} />
              )}
            </div>
          </Placed>
        )
      })}
      <Placed x={960} y={540} z={1 + gather * 0.06}>
        <div
          style={{
            height: 212,
            width: 212,
            background: faces ? blue : dark ? blue : "white",
            borderRadius: faces ? 160 : 58,
            boxShadow: faces ? `0 0 0 10px ${ice}` : "0 18px 64px #020b4a42",
          }}
        />
      </Placed>
      <Emblem color={faces || dark ? "white" : blue} />
      <Placed x={1034} y={619} z={pop(t, 7.56, 0.32)}>
        <div style={{ width: 54, height: 54, borderRadius: 40, background: "#11b872", outline: `10px solid ${ice}` }} />
      </Placed>
    </Field>
  )
}

const words = [
  ["Icons", "الأيقونات"],
  ["Cards", "البطاقات"],
  ["Forms", "النماذج"],
  ["Avatars", "الصور"],
  ["Tabs", "التبويبات"],
  ["Buttons", "الأزرار"],
  ["Tags", "الوسوم"],
  ["Menus", "القوائم"],
  ["Search", "البحث"],
  ["Charts", "المخططات"],
  ["Tables", "الجداول"],
  ["Chat", "المحادثات"],
]
function Roller({ t }: { t: number }) {
  const selected = 3 + 5 * ease(t, 8.04, 1.34)
  return (
    <Field bg={ink}>
      {words.map(([en, ar], i) => {
        const dist = i - selected
        const u = Math.exp(-dist * dist * 1.3)
        return (
          <div
            key={en}
            style={{ ...type, ...pos(0, 540 + dist * 172, 1920), opacity: 0.18 + 0.82 * u, color: milk, fontSize: 108 }}
          >
            <span style={{ ...pos(794, 0), translate: "-100% -50%" }}>{en}</span>
            <span
              dir="rtl"
              lang="ar"
              style={{ ...pos(1126, -9), translate: "0 -50%", letterSpacing: 0, fontSize: 100 }}
            >
              {ar}
            </span>
          </div>
        )
      })}
      <Emblem color="#72a6ff" />
    </Field>
  )
}

function Find({ t }: { t: number }) {
  const a = out(t, 9.5, 0.51)
  const ar = t >= 10.5
  const k = ease(t, 10.32, 0.37)
  const list = ar ? ["المكتبة", "بنهاتن", "المكوّنات", "الألوان"] : ["Library", "Banhaten", "Components", "Colors"]
  const query = (ar ? "بنهاتن" : "Banhaten").slice(0, Math.floor(12 * unit(t, ar ? 10.51 : 9.51, 0.86)))
  return (
    <Field bg={ar ? "#092862" : "#d8e3ff"}>
      <div
        style={{
          ...fill,
          background: `radial-gradient(120% 115% at ${110 - k * 128}% 124%, ${ar ? "#5084ff" : "#8d9aff"} 10%,transparent 90%)`,
        }}
      />
      <Placed x={ar ? 600 : 1320} y={540} z={1 - 0.06 * (1 - a)}>
        <div
          lang={ar ? "ar" : "en"}
          dir={ar ? "rtl" : "ltr"}
          style={{
            width: 1020,
            height: 876,
            background: ar ? "#161b2c" : "#fff",
            padding: 26,
            borderRadius: 70,
            color: ar ? "white" : ink,
            fontSize: 52,
            fontWeight: 500,
            letterSpacing: ar ? 0 : "-.045em",
            boxShadow: "inset 0 1px 0 #ffffff60,0 40px 84px -27px #020a3e46,0 6px 10px #0d154915",
            clipPath: `inset(${(1 - a) * 37}% 0 round 65px)`,
          }}
        >
          <div style={{ ...row, height: 170, paddingInline: 44, gap: 36, borderBottom: "2px solid #80829544" }}>
            <SearchIcon style={{ width: 74, height: 74, opacity: 0.64 }} />
            <span style={{ borderInlineEnd: "5px solid #4887ff", paddingInlineEnd: 6 }}>{query}</span>
            <span style={{ marginInlineStart: "auto", marginInlineEnd: 40, scale: 3 }}>
              <Kbd>esc</Kbd>
            </span>
          </div>
          {list.map((word, i) => {
            const Icon = [FolderIcon, CheckIcon, GridViewIcon, PaletteIcon][i]
            return (
              <div
                key={i}
                style={{
                  ...row,
                  height: i === 1 ? 242 : i === 0 ? 121 : 142,
                  gap: 42,
                  paddingInline: i === 1 ? 18 : 51,
                  background: i === 1 ? (ar ? "#273861" : "#ecf2ff") : undefined,
                  borderRadius: 46,
                  fontSize: i === 0 ? 35 : 54,
                  opacity: i === 0 ? 0.65 : 1,
                }}
              >
                {i === 1 ? <span style={{ width: 210 }} /> : i !== 0 && <Icon style={{ width: 70, height: 70 }} />}
                {word}
                {i === 1 && (
                  <ArrowForwardIcon
                    style={{
                      width: 68,
                      height: 68,
                      marginInlineStart: "auto",
                      marginInlineEnd: 27,
                      scale: ar ? "-1 1" : "1",
                    }}
                  />
                )}
                {i === 3 && <AddIcon style={{ width: 56, height: 56, marginInlineStart: "auto" }} />}
              </div>
            )
          })}
        </div>
      </Placed>
      <Emblem tile={blue} radius={51} />
    </Field>
  )
}

const scales = ["blue", "violet", "rose", "orange"] as const
function Colors({ t }: { t: number }) {
  const shade = scales[Math.floor((t - 11.5) * 2)]
  const enter = ease(t, 11.5, 0.48)
  const exit = ease(t, 13.05, 0.45)
  const size = 216 + 1706 * exit
  return (
    <Field bg={ink}>
      {count(9).map((i) => {
        const drift = (1 - enter) * Math.abs(i - 4)
        const tone = [50, 100, 300, 400, 500, 600, 700, 800, 900][i]
        const y = drift * 410 * Math.sign(i - 4)
        const token = `var(--bh-${shade}-${tone})`
        return (
          <div
            key={i}
            style={{
              ...pos(960 + (i - 4) * size - size / 2, y, size + 1, 1080),
              background: token,
              color: i < 3 ? ink : "white",
              font: `500 32px ${mono}`,
              textAlign: "center",
            }}
          >
            <div
              style={{
                ...pos(0, 957, size),
                opacity: 1 - exit,
                translate: `0 ${60 * (1 - out(t, 11.76 + i * 0.024, 0.32))}px`,
              }}
            >
              {i === 4 ? shade[0].toUpperCase() + shade.slice(1) : tone}
            </div>
          </div>
        )
      })}
      <Emblem />
    </Field>
  )
}

export function System({ t }: { t: number }) {
  if (t < 8) return <Satellites t={t} />
  if (t < 9.5) return <Roller t={t} />
  if (t < 11.5) return <Find t={t} />
  return <Colors t={t} />
}
