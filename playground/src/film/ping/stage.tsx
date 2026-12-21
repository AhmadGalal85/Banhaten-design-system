import { flushSync } from "react-dom"
import { createRoot } from "react-dom/client"
import "../../../showcase/index.css"
import "./stage.css"
import { Invite } from "./invite"
import { Pass } from "./pass"
import { Record, Poster } from "./record"
import { Finale } from "./finale"
import { cover, photo } from "./motion"
import { portraits } from "../../lib/portraits"

const root = createRoot(document.getElementById("root")!)

function Film({ t }: { t: number }) {
  if (t < 0) return <Poster />
  if (t < 12.28) return <Invite t={t} />
  if (t < 19) return <Pass t={t} />
  if (t < 25.76) return <Record t={t} />
  return <Finale t={t} />
}

declare global {
  interface Window { seekPing: (time: number) => Promise<void> }
}

async function prepare() {
  await Promise.all([
    ...[400, 500, 600, 700].flatMap(weight => [
      document.fonts.load(`${weight} 24px Inter`, "Banhaten"),
      document.fonts.load(`${weight} 24px "Noto Sans Arabic"`, "بنهاتن"),
      document.fonts.load(`${weight} 24px "Geist Mono"`, "12"),
    ]),
    ...[cover, photo, ...portraits].map(src => {
      const image = new Image()
      image.src = src
      return image.decode()
    }),
  ])
  let previousShot = -1
  window.seekPing = async t => {
    flushSync(() => root.render(<Film t={t} />))
    const shot = [26.29, 29.37, 31.56, 33.08].filter(start => t >= start).length
    if (shot && previousShot !== shot) {
      // Allow mounted avatar groups, ResizeObservers and the lazy chart chunk to settle.
      await new Promise(resolve => setTimeout(resolve, shot >= 3 ? 780 : 95))
    }
    previousShot = shot
    await Promise.all(Array.from(document.images, img => img.complete && img.naturalWidth ? null : img.decode()))
  }
  await window.seekPing(Number(new URLSearchParams(location.search).get("t") ?? 0))
}

void prepare()
