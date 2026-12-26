import {
  AddIcon,
  ArrowForwardIcon,
  ChatIcon,
  CheckIcon,
  CloudIcon,
  CodeIcon,
  FavoriteIcon,
  FolderIcon,
  GridViewIcon,
  ImageIcon,
  MailIcon,
  NotificationsIcon,
  PaletteIcon,
  SearchIcon,
  SettingsIcon,
  StarIcon,
} from "@/components/ui/icons"
import { Kbd } from "@/components/ui/kbd"
import { Button } from "@/components/ui/button"
import { Mark } from "../../covers/parts"
import { portrait } from "../../lib/portraits"
import { center, fill, mono, out, Placed, pos, row } from "../ping/motion"
import { blue, cyan, ember, ink, list, milk, photo, type, type Moment } from "./kit"

function Swatch({ reprise, t }: Moment) {
  const dark = t > 3
  return (
    <>
      <Placed x={960} y={540} style={{ width: 218, height: 218, borderRadius: 50, background: reprise ? milk : blue }}>
        {null}
      </Placed>
      <Placed x={475} y={540} style={{ ...type, fontSize: 31, color: dark ? milk : ink }}>
        App icon
      </Placed>
      <Placed x={1445} y={540} style={{ ...type, fontSize: 31, color: dark ? milk : ink }}>
        {reprise ? "Porcelain" : "Cobalt"}{" "}
        <span style={{ fontFamily: mono, opacity: 0.65, marginLeft: 9 }}>{reprise ? "#F6F6F4" : "#245DED"}</span>
      </Placed>
    </>
  )
}

function People({ p, reprise }: Moment) {
  return (
    <>
      {list(91).map((i) => {
        const x = (i % 13) - 6,
          y = Math.floor(i / 13) - 3
        const distance = Math.hypot(x, y)
        const colour = Math.abs(distance - (p * 3.8 + 1)) < 1.05
        return (
          <Placed x={960 + x * 164} y={540 + y * 164} z={colour ? 1 : 0.93} key={i}>
            {distance === 0 ? (
              <div style={{ width: 160, height: 160, borderRadius: "50%", background: blue }} />
            ) : (
              <img
                src={portrait(i * 3 + Math.floor((i * i) / 7) + (reprise ? 4 : 0))}
                width="141"
                height="141"
                style={{ borderRadius: "50%", filter: colour ? "none" : "grayscale(1)", opacity: colour ? 1 : 0.6 }}
              />
            )}
          </Placed>
        )
      })}
    </>
  )
}

function Toolbar({ id, p, reprise }: Moment) {
  if (id === "keys")
    return (
      <Placed x={960} y={540} z={11} style={{ ...row, gap: 3 }}>
        <Kbd style={{ width: 20, fontFamily: "Segoe UI Symbol" }}>⌘</Kbd>
        <Kbd style={{ width: 20, background: reprise ? ink : blue, boxShadow: `0 ${1 - out(p, 0, 0.6)}px 0 #152587` }}>
          &nbsp;
        </Kbd>
        <Kbd style={{ width: 20 }}>{reprise ? "K" : "B"}</Kbd>
      </Placed>
    )
  const reply = id === "reply",
    dark = id === "nav"
  const icons = reply
    ? [ChatIcon, FavoriteIcon, null, NotificationsIcon, AddIcon]
    : dark
      ? [GridViewIcon, SearchIcon, null, FolderIcon, SettingsIcon]
      : [MailIcon, CloudIcon, ImageIcon, null, PaletteIcon, CodeIcon, StarIcon]
  const spacing = reply ? 254 : 222
  return (
    <Placed
      x={960}
      y={540}
      style={{
        ...row,
        background: dark ? "#27282b" : "white",
        borderRadius: reply ? 200 : 56,
        padding: "32px 46px",
        boxShadow: "0 3px 11px #0000000d, 0 20px 72px #10112112, 0 0 0 2px #81848f20",
      }}
    >
      {icons.map((Icon, i) => (
        <div key={i} style={{ ...center, width: spacing, height: 190 }}>
          {Icon ? (
            <div
              style={{
                color: reply && i === 1 ? "#f43357" : dark ? "#afafb5" : ink,
                transform: `scale(${0.9 + 0.16 * Math.exp(-((p * 6 - i) ** 2 * 0.85))})`,
                position: "relative",
              }}
            >
              <Icon style={{ width: 99, height: 99 }} />
              {reply && i === 3 && (
                <div
                  style={{ ...pos(66, -4, 35, 35), borderRadius: "50%", background: ember, border: "5px solid white" }}
                />
              )}
            </div>
          ) : (
            <div
              style={{ width: 183, height: 183, borderRadius: reply ? "50%" : 42, background: dark ? milk : blue }}
            />
          )}
        </div>
      ))}
    </Placed>
  )
}

function Phone({ p, reprise }: Moment) {
  const bg = reprise ? "#15161a" : "white",
    fg = reprise ? milk : ink
  return (
    <Placed
      x={960}
      y={819}
      style={{
        width: 801,
        height: 1436,
        borderRadius: 127,
        background: "black",
        padding: 21,
        boxShadow:
          "0 0 0 3px #8e8f8a, 0 0 0 6px #141414,0 0 0 11px #cbccc9,0 0 0 14px #898c90,0 0 0 16px #494a4f,0 50px 120px 50px #00105450",
      }}
    >
      <div
        style={{
          ...fill,
          borderRadius: 127,
          background: "linear-gradient(105deg,#ffffff90,transparent 21% 78%,#ffffff32)",
        }}
      />
      <div style={{ ...fill, inset: 18, borderRadius: 110, background: bg, overflow: "hidden", color: fg }}>
        <div style={{ ...pos(0, 0, 765, 421), overflow: "hidden", background: reprise ? ember : blue }}>
          {list(38).map((i) => (
            <div
              key={i}
              style={{
                ...pos(-370 + i * 51, -250, 28, 1080),
                transform: `rotate(${i * 1.8 - 30 + p * 8}deg)`,
                borderRadius: "50%",
                background: reprise ? "#fead37" : "#39bbff",
              }}
            />
          ))}
        </div>
        <div style={{ ...pos(75, 34), ...type, fontWeight: 600, fontSize: 31, color: "white" }}>9:41</div>
        <Placed x={382.5} y={52} style={{ width: 214, height: 62, borderRadius: 48, background: "#010103" }}>
          <div
            style={{
              ...pos(167, 16, 29, 29),
              borderRadius: "50%",
              background: "radial-gradient(circle at 40% 60%,#2d3559, #0e1022 29%,#13141a 53%,#030305)",
            }}
          />
        </Placed>
        <div style={{ ...row, ...pos(574, 37), gap: 5, alignItems: "end" }}>
          {list(4).map((i) => (
            <div key={i} style={{ background: milk, width: 7, height: 8 + i * 5, borderRadius: 2 }} />
          ))}
          <div
            style={{ border: "2px solid #fff9", width: 47, height: 23, padding: 2, borderRadius: 7, marginLeft: 10 }}
          >
            <div style={{ ...fill, position: "static", height: "100%", background: milk, borderRadius: 3 }} />
          </div>
        </div>
        <Placed x={382.5} y={421}>
          <div
            style={{
              width: 210,
              height: 210,
              borderRadius: 65,
              background: reprise ? milk : ink,
              outline: `13px solid ${bg}`,
            }}
          />
        </Placed>
        <Placed x={382.5} y={612} style={{ ...type, fontSize: 63, fontWeight: 600, ...row, gap: 16 }}>
          Banhaten
          <span style={{ ...center, color: milk, background: blue, borderRadius: "50%", width: 38, height: 38 }}>
            <CheckIcon style={{ width: 30, height: 30 }} />
          </span>
        </Placed>
        <Placed x={382.5} y={683} style={{ ...type, fontSize: 34, opacity: 0.6 }}>
          @banhaten
        </Placed>
        <Placed x={382.5} y={815} z={2.5} style={{ ...row, gap: 10 }}>
          <Button style={{ width: 136, background: blue, color: "white" }}>
            <AddIcon data-icon="inline-start" />
            Follow
          </Button>
          <Button variant="secondary">Message</Button>
        </Placed>
      </div>
    </Placed>
  )
}

function Cards({ p, reprise }: Moment) {
  const sources = [photo.sign, photo.key, photo.cloth, photo.station]
  const names = ["Outdoors", "Hardware", "Textiles", "Wayfinding"]
  return (
    <>
      {list(4).map((i) => {
        const n = (i + (reprise ? 2 : 0)) % 4
        const x = i % 2 === 0 ? -1 : 1,
          y = i < 2 ? -1 : 1
        const drift = (1 - out(p, -0.14, 0.94)) * 91
        return (
          <Placed key={i} x={960 + x * (377 + drift)} y={540 + y * (235 + drift * 0.53)} angle={x * y * drift * 0.045}>
            <div
              style={{
                width: 540,
                background: milk,
                padding: 12,
                borderRadius: 33,
                boxShadow: "0 12px 34px #06102e26, 0 0 0 1px #06102e13",
              }}
            >
              <div style={{ position: "relative", overflow: "hidden", borderRadius: 23, width: 516, height: 272 }}>
                <img src={sources[n]} style={{ width: 516, height: 272, objectFit: "cover" }} />
                <Placed x={[255, 257, 256, 258][n]} y={[128, 136, 132, 130][n]} style={{ color: n === 3 ? ink : milk }}>
                  <Mark size={47} className="sg-symbol" />
                </Placed>
              </div>
              <div
                style={{
                  ...row,
                  justifyContent: "space-between",
                  ...type,
                  fontSize: 31,
                  padding: "21px 14px 11px",
                  color: ink,
                }}
              >
                {names[n]}
                <ArrowForwardIcon style={{ width: 36, height: 36 }} />
              </div>
            </div>
          </Placed>
        )
      })}
    </>
  )
}

function Grid({ id, p }: Moment) {
  const fg = id === "blueprint" ? "white" : blue
  return (
    <>
      <div
        style={{
          ...fill,
          opacity: 0.15,
          background: `linear-gradient(${fg} 1px,transparent 1px),linear-gradient(90deg,${fg} 1px,transparent 1px)`,
          backgroundSize: "54px 54px",
          backgroundPosition: "960px 540px",
        }}
      />
      <svg
        width="1920"
        height="1080"
        viewBox="-960 -540 1920 1080"
        style={{ ...fill, fill: "none", stroke: fg, strokeWidth: 1.6 }}
      >
        {[83, 146, 263, 380].map((r) => (
          <circle key={r} r={r} strokeDasharray={r === 263 ? "6 10" : undefined} strokeDashoffset={p * 54} />
        ))}
        {list(8).map((i) => (
          <g key={i} transform={`rotate(${i * 45})`}>
            <path d="M0 -930V-83 M-146 -930V-146H146V-930" strokeOpacity=".45" />
            <rect x="-6" y="-386" width="12" height="12" fill={fg} />
          </g>
        ))}
        <rect x="-380" y="-380" width="760" height="760" rx={165 + p * 89} />
      </svg>
      {["01", "08"].map((value, i) => (
        <Placed key={i} x={i ? 1550 : 370} y={540} style={{ fontFamily: mono, color: fg, fontSize: 24 }}>
          {i ? "8 PETALS" : "FIG. " + value}
        </Placed>
      ))}
    </>
  )
}

function Specimen({ id, p, reprise }: Moment) {
  if (id === "sheet" || id === "sheets")
    return (
      <Placed x={960} y={540} angle={id === "sheet" ? 0 : -8 + p * 6}>
        <div style={{ ...row, boxShadow: "0 25px 50px #0f122340", color: ink }}>
          {[0, 1].map((i) => (
            <div
              key={i}
              style={{ position: "relative", width: 635, height: 837, padding: 44, background: i ? milk : "#fcfcf9" }}
            >
              <div
                style={{
                  ...type,
                  ...row,
                  fontSize: 24,
                  justifyContent: "space-between",
                  borderTop: "3px solid",
                  paddingTop: 16,
                }}
              >
                <span>Banhaten</span>0{i + 1}
              </div>
              {i === 0 ? (
                <>
                  <div style={{ ...type, fontSize: 286, marginTop: 24 }}>Aa</div>
                  <div style={{ fontSize: 196, fontWeight: 500, marginTop: 116 }} lang="ar">
                    أب
                  </div>
                </>
              ) : (
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", margin: "81px 30px 0 85px", gap: 10 }}>
                  {[blue, cyan, "#caee86", ember, ink, "#e2e1d9"].map((color, j) => (
                    <div key={j} style={{ height: 149, background: color, borderRadius: j < 2 ? 80 : 6 }} />
                  ))}
                </div>
              )}
              <div
                style={{ ...pos(44, 745, 546), borderTop: "1px solid", fontSize: 22, paddingTop: 12, fontFamily: mono }}
              >
                {i ? "02 / Colour" : "01 / Typography"}
              </div>
              <div
                style={{
                  ...fill,
                  background: i
                    ? "linear-gradient(90deg,#11112429,transparent 12%)"
                    : "linear-gradient(270deg,#11112438,transparent 8%)",
                }}
              />
            </div>
          ))}
        </div>
      </Placed>
    )
  if (id === "language")
    return (
      <>
        <Placed x={557 + out(p, 0, 0.72) * 37} y={536} style={{ ...type, fontSize: 119, color: milk }}>
          English
        </Placed>
        <Placed x={1363 - out(p, 0, 0.72) * 37} y={527} style={{ fontSize: 119, color: milk, fontWeight: 500 }}>
          <span lang="ar" dir="rtl">
            العربية
          </span>
        </Placed>
      </>
    )
  if (id === "word")
    return (
      <>
        {["Typography", "Components", "Banhaten", "المكوّنات", "الخطوط"].map((name, i) => (
          <Placed
            key={i}
            x={960}
            y={540 + (i - 2) * 239 + 33 * (1 - out(p, 0, 0.86))}
            style={{
              ...type,
              fontSize: 132,
              color: ink,
              opacity: i === 2 ? 0 : i === 1 || i === 3 ? 0.96 : 0.19,
              letterSpacing: i < 2 ? "-.055em" : 0,
            }}
          >
            {name}
          </Placed>
        ))}
      </>
    )
  const fg = id === "type" ? ink : reprise ? "#ffe46c" : milk
  return (
    <>
      {[-1, 1].map((i) => (
        <Placed
          key={i}
          x={960 + i * 270 * (0.45 - p)}
          y={540 + i * 390}
          style={{ ...type, fontSize: 601, fontWeight: 600, letterSpacing: "-.086em", color: fg }}
        >
          {i === 1 ? "Design System" : "Banhaten"}
        </Placed>
      ))}
      <Placed x={278} y={540} style={{ ...type, fontSize: 31, color: fg }}>
        Banhaten
      </Placed>
      <Placed x={1642} y={540} style={{ fontSize: 36, fontWeight: 500, color: fg }}>
        بنهاتن
      </Placed>
    </>
  )
}

export function Interface(props: Moment) {
  const { id } = props
  if (id in photo) {
    const transform =
      id === "sign"
        ? "translate(14px, 33px) scale(1.07)"
        : id === "cloth"
          ? "translate(6px, 36px) scale(1.07)"
          : id === "station"
            ? "translateY(21px) scale(1.05)"
            : undefined
    return (
      <img
        src={photo[id as keyof typeof photo]}
        style={{ ...fill, width: 1920, height: 1080, objectFit: "cover", transform }}
      />
    )
  }
  switch (id) {
    case "swatch":
      return <Swatch {...props} />
    case "people":
      return <People {...props} />
    case "phone":
      return <Phone {...props} />
    case "cards":
      return <Cards {...props} />
    case "reply":
    case "tools":
    case "nav":
    case "keys":
      return <Toolbar {...props} />
    case "blueprint":
    case "grid":
      return <Grid {...props} />
    case "sheet":
    case "sheets":
    case "language":
    case "word":
    case "type":
    case "print":
      return <Specimen {...props} />
    default:
      return null
  }
}
