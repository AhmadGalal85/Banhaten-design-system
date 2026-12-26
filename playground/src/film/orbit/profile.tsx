import {
  BatteryFullAltIcon,
  CheckIcon,
  GridViewIcon,
  ImageIcon,
  SignalCellularAltIcon,
  VerifiedIcon,
  WifiIcon,
} from "@/components/ui/icons"
import { Button } from "@/components/ui/button"
import { portraits } from "../../lib/portraits"
import { center, ease, fill, mix, out, Placed, Pointer, pos, press, row } from "../ping/motion"
import { artworks, blue, Emblem, Field, ice, ink, milk, type } from "./art"
import { River } from "./river"

function Phone({ t }: { t: number }) {
  const ar = t >= 16.5
  const follow = t >= 16.25
  const shrink = ease(t, 15.5, 0.48)
  const r = ar ? -1 : 1
  const x = 960 + r * 262
  const bg = ar ? "#10121b" : "white"
  const fg = ar ? milk : ink
  const at = t - 15.5
  return (
    <Field bg={ar ? "#26355c" : ice}>
      <div
        style={{
          ...fill,
          background: `radial-gradient(ellipse at ${ar ? 25 : 70}% 90%, ${ar ? blue : "#c6bfef"},transparent 78%)`,
        }}
      />
      <div
        style={{
          ...pos(x - 452, 76, 904, 1680),
          borderRadius: 140,
          border: "19px solid #090912",
          background: bg,
          color: fg,
          overflow: "hidden",
          boxShadow: "0 0 0 3px #9d9da4,0 0 0 8px #3b3c46, 0 0 0 10px #151620, 0 55px 135px -8px #0a113e61",
          opacity: ease(shrink, 0.65, 0.35),
          translate: `0 ${(1 - shrink) * 180}px`,
        }}
      >
        <div style={{ ...pos(0, 0, 866, 451), overflow: "hidden" }}>
          {ar ? (
            <img
              src={artworks[2]}
              alt=""
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                objectPosition: "center 40%",
                scale: String(1 + 0.08 * (t - 16.5)),
              }}
            />
          ) : (
            shrink === 1 && <River t={t} />
          )}
        </div>
        <div
          style={{
            ...row,
            ...pos(0, 0, 866, 121),
            padding: "0 70px",
            justifyContent: "space-between",
            background: "linear-gradient(#08072088,transparent)",
            color: "white",
            fontSize: 36,
            fontWeight: 600,
          }}
        >
          9:41
          <span style={{ ...pos(316, 28, 234, 64), borderRadius: 50, background: "#050509" }} />
          <span style={{ ...row, gap: 7 }}>
            <SignalCellularAltIcon />
            <WifiIcon />
            <BatteryFullAltIcon style={{ rotate: "90deg" }} />
          </span>
        </div>
        <div dir={ar ? "rtl" : "ltr"} lang={ar ? "ar" : "en"} style={{ ...pos(0, 0, 866, 1350), paddingInline: 60 }}>
          <div
            style={{
              ...pos(ar ? 575 : 51, 325, 240, 240),
              borderRadius: 120,
              background: blue,
              outline: `14px solid ${bg}`,
            }}
          />
          <div
            style={{
              position: "absolute",
              insetInlineEnd: 70,
              top: 510,
              transform: `scale(${2.76 - 0.18 * press(at, 0.72)})`,
              transformOrigin: ar ? "left center" : "right center",
            }}
          >
            <Button shape="pill" variant={follow ? "secondary" : "default"} size="sm" dir={ar ? "rtl" : "ltr"}>
              {follow && <CheckIcon data-icon="inline-start" />}
              {follow ? (ar ? "متابَع" : "Following") : "Follow"}
            </Button>
          </div>
          <div style={{ ...row, ...type, gap: 16, fontSize: 76, marginTop: 600, letterSpacing: ar ? 0 : "-.06em" }}>
            {ar ? "بنهاتن" : "Banhaten"}
            <VerifiedIcon style={{ color: "#3583ff", width: 58, height: 58 }} />
          </div>
          <div style={{ fontSize: 44, marginTop: 17, letterSpacing: ar ? 0 : "-.035em" }}>
            {ar ? "نظام تصميم بالعربية والإنجليزية" : "Design system for Arabic & English"}
          </div>
          <div style={{ ...row, marginTop: 28, gap: 10, color: ar ? "#b2b8c9" : "#5b6171" }}>
            {portraits.slice(0, 4).map((src) => (
              <img
                key={src}
                alt=""
                src={src}
                style={{ width: 72, height: 72, borderRadius: 50, marginInlineEnd: -24, outline: `5px solid ${bg}` }}
              />
            ))}
            <span style={{ fontSize: 35, marginInlineStart: 42 }}>{ar ? "فريق التصميم" : "Design team"}</span>
          </div>
          <div
            style={{
              ...row,
              justifyContent: "space-around",
              marginTop: 54,
              borderBottom: "2px solid #8883",
              paddingBottom: 24,
              fontSize: 55,
            }}
          >
            <GridViewIcon />
            <ImageIcon />
          </div>
        </div>
      </div>
      {shrink > 0.84 && <Pointer t={at} x={1510} y={652} at={0.75} />}
      {shrink < 1 && (
        <div
          style={{
            ...fill,
            clipPath: `inset(${95 * shrink}px ${(1920 - x - 433) * shrink}px ${534 * shrink}px ${(x - 433) * shrink}px round ${125 * shrink}px ${125 * shrink}px 0 0)`,
          }}
        >
          <div
            style={{
              ...pos((x - 433) * shrink, 95 * shrink, mix(1920, 866, shrink), mix(1080, 451, shrink)),
              overflow: "hidden",
            }}
          >
            <River t={t} />
          </div>
        </div>
      )}
      <Emblem tile={shrink < 0.14 ? undefined : blue} color={shrink < 0.14 ? ink : "white"} />
    </Field>
  )
}

function Prints({ t }: { t: number }) {
  const spread = out(t, 17.5, 0.65)
  const index = Math.floor((t - 17.5) * 2)
  const entries = [2, 0, 4, 6]
  const local = t - 17.5 - index * 0.5
  return (
    <Field bg={ink}>
      {[-2, -1, 0, 1, 2].map((i) => {
        const dx = i * 658 * spread
        const tilt = i * 6 * Math.sin((t - 17.5) * 2.4)
        const offset = (i % 2 === 0 ? 1 : -1) * 54 * (1 - out(local, 0, 0.45))
        const src = artworks[entries[(i + index + 4) % 4]]
        return (
          <Placed
            key={i}
            x={960 + dx}
            y={540 + offset + Math.abs(i) * 58}
            angle={tilt}
            z={i === 0 ? mix(3.5, 1, spread) : spread - 0.09}
          >
            <div
              style={{ width: 610, height: 813, borderRadius: 54, overflow: "hidden", boxShadow: "0 30px 60px #0006" }}
            >
              <img
                alt=""
                src={src}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  transform: `scale(${1.07 + local * 0.14})`,
                }}
              />
            </div>
          </Placed>
        )
      })}
      <Placed x={960} y={540} z={1 + 0.05 * Math.sin(spread * Math.PI)}>
        <div
          style={{
            ...center,
            width: 234,
            height: 234,
            borderRadius: 58,
            background: "white",
            boxShadow: "0 30px 70px #0005",
          }}
        />
      </Placed>
      <Emblem color={blue} />
    </Field>
  )
}

export function Story({ t }: { t: number }) {
  if (t < 15.5)
    return (
      <Field bg={ink}>
        <River t={t} />
        <Emblem color={ink} />
      </Field>
    )
  if (t < 17.5) return <Phone t={t} />
  return <Prints t={t} />
}
