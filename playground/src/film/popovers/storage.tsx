import {
  CloudIcon,
  DescriptionIcon,
  ImageIcon,
  KeyboardArrowDownIcon,
  NotificationsIcon,
  StarIcon,
  VideocamIcon,
} from "@/components/ui/icons"
import { PopoverTitle } from "@/components/ui/popover"
import { Meter, palette, Scrub } from "./meter"
import { photos } from "./photos"
import { center, cobalt, divider, ease, fg, Layer, line, Panel, soft, subtle, useMotion, type Pose } from "./motion"

const poses: Pose[] = [
  [0, "label", "label + status", 183, 44, 1.08],
  [1.02, "usage", "capacity", 264, 99, 1.03, 0.67],
  [2.35, "types", "storage by type", 288, 218],
  [4, "dial", "radial gauge", 288, 248, 1.04, 0.89],
  [5.6, "alert", "drag to set an alert", 288, 248, 1.39, 0.75],
  [8.48, "alert", "drag to set an alert", 288, 248, 1.04, 0.56],
  [9.12, "bars", "history + cursor", 316, 240, 1.07, 0.88],
  [11.36, "trend", "trend + cursor", 316, 240, 1.07, 0.62],
  [13.32, "types", "storage by type", 288, 218, 1, 0.65],
  [14.55, "photos", "photo grid", 288, 216, 1.04, 0.6],
  [16.48, "preview", "file preview", 296, 259, 1.1, 0.61],
  [18, "photos", "photo grid", 288, 216, 1.04, 0.58],
  [19.06, "label", "label + status", 183, 44, 1.08, 0.65],
]

function Header() {
  const { a, b, u } = useMotion()
  const title = (name: string) =>
    name === "bars" || name === "trend" ? "Usage history" : name === "alert" ? "Alert threshold" : "Cloud storage"
  const move = title(a) !== title(b) ? ease(u, 0.02, 0.48) : 1
  return (
    <>
      <Layer
        boxes={{
          label: [13, 12, 20, 20],
          usage: [15, 13, 20, 20],
          types: [15, 13, 20, 20],
          dial: [15, 13, 20, 20],
          alert: [15, 13, 20, 20],
          bars: [15, 13, 20, 20],
          trend: [15, 13, 20, 20],
        }}
        style={center}
      >
        <CloudIcon width={20} height={20} style={{ color: cobalt }} />
      </Layer>
      <Layer
        boxes={{
          label: [41, 12, 100, 20],
          usage: [42, 13, 144, 20],
          types: [42, 13, 144, 20],
          dial: [42, 13, 144, 20],
          alert: [42, 13, 144, 20],
          bars: [42, 13, 144, 20],
          trend: [42, 13, 144, 20],
        }}
        style={{ overflow: "hidden" }}
      >
        <div style={{ transform: `translateY(${-move * 20}px)` }}>
          <PopoverTitle>{title(a)}</PopoverTitle>
          <PopoverTitle>{title(b)}</PopoverTitle>
        </div>
      </Layer>
      <Layer boxes={{ dial: [244, 12, 27, 22], alert: [244, 12, 27, 22] }} style={{ ...center, color: subtle }}>
        <NotificationsIcon width={18} height={18} />
      </Layer>
      <Layer
        boxes={{ bars: [215, 12, 86, 25], trend: [215, 12, 86, 25] }}
        style={{ ...center, ...line(12), background: soft, borderRadius: 7, gap: 3 }}
      >
        100 days <KeyboardArrowDownIcon width={16} height={16} />
      </Layer>
      <Layer boxes={{ dial: [0, 196, 288, 1], alert: [0, 196, 288, 1] }} style={divider}>
        {null}
      </Layer>
      <Layer boxes={{ dial: [17, 211] }} style={{ ...line(13, 400), color: subtle }}>
        Available space
      </Layer>
      <Layer boxes={{ dial: [218, 211, 53, 20] }} style={{ ...line(13), textAlign: "right", color: fg }}>
        28 GB
      </Layer>
      <Layer boxes={{ alert: [17, 211] }} style={{ ...line(13, 400), color: subtle }}>
        Currently used
      </Layer>
      <Layer boxes={{ alert: [218, 211, 53, 20] }} style={{ ...line(13), textAlign: "right", color: fg }}>
        72 GB
      </Layer>
    </>
  )
}

function Categories() {
  return (
    <>
      {["Photos", "Video", "Documents"].map((name, i) => {
        const Icon = [ImageIcon, VideocamIcon, DescriptionIcon][i]
        const y = 100 + i * 37
        return (
          <div key={name}>
            <Layer
              boxes={{ types: [16, y, 27, 27], photos: i === 0 ? [14, 12, 26, 26] : undefined }}
              delay={i * 0.03}
              style={{ ...center, background: palette[i] + "16", color: palette[i], borderRadius: 8 }}
            >
              <Icon width={17} height={17} />
            </Layer>
            <Layer boxes={{ types: [52, y + 3.5], photos: i === 0 ? [48, 15] : undefined }} style={line(13)}>
              {name}
            </Layer>
            <Layer
              boxes={{ types: [213, y + 3.5, 59, 20], photos: i === 0 ? [214, 15, 59, 20] : undefined }}
              style={{ ...line(13), textAlign: "right", color: subtle }}
            >
              {[36, 22, 14][i]} GB
            </Layer>
          </div>
        )
      })}
    </>
  )
}

function Gallery() {
  const { t, a, b, p } = useMotion()
  const single = (a === "preview" ? 1 - p : 0) + (b === "preview" ? p : 0)
  return (
    <>
      {photos.map((src, i) => {
        const x = 12 + (i % 4) * 67,
          y = 55 + Math.floor(i / 4) * 75
        const leading = i === 0
        return (
          <Layer
            key={src}
            boxes={{
              photos: [x, y, 62, 70],
              preview: leading ? [8, 8, 280, 187] : undefined,
            }}
            delay={leading ? 0 : i * 0.025}
            style={{ borderRadius: leading ? 8 + single * 4 : 8, overflow: "hidden", zIndex: leading ? 3 : 1 }}
          >
            <img
              src={src}
              style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center", maxWidth: "none" }}
            />
          </Layer>
        )
      })}
      <Layer boxes={{ preview: [16, 206] }}>
        <PopoverTitle>Spring light.jpg</PopoverTitle>
      </Layer>
      <Layer boxes={{ preview: [16, 225] }} style={{ ...line(12, 400), color: subtle }}>
        Photos · 4.2 MB
      </Layer>
      <Layer
        boxes={{ preview: [247, 209, 32, 32] }}
        style={{ ...center, borderRadius: 10, background: soft, color: subtle }}
      >
        <StarIcon width={18} height={18} style={{ scale: 1 + 0.17 * Math.sin(ease(t, 17.05, 0.49) * Math.PI) }} />
      </Layer>
    </>
  )
}

export function Storage({ t }: { t: number }) {
  return (
    <Panel t={t} poses={poses} dark={false} overlay={<Scrub />}>
      <Meter />
      <Header />
      <Categories />
      <Gallery />
    </Panel>
  )
}
