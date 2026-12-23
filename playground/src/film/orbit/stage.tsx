import { flushSync } from "react-dom"
import { createRoot } from "react-dom/client"
import "../../../showcase/index.css"
import { portraits } from "../../lib/portraits"
import { artworks } from "./art"
import { Opening } from "./opening"
import { System } from "./system"
import { Story } from "./profile"
import { Encore } from "./encore"
import "./stage.css"

const root = createRoot(document.getElementById("root")!)

function Film({ t }: { t: number }) {
  if (t < 5) return <Opening t={t} />
  if (t < 13.5) return <System t={t} />
  if (t < 19.5) return <Story t={t} />
  return <Encore t={t} />
}

declare global {
  interface Window {
    seekOrbit: (time: number) => Promise<void>
  }
}

async function prepare() {
  await Promise.all([
    ...[400, 500, 600, 700].flatMap((weight) => [
      document.fonts.load(`${weight} 24px Inter`, "Banhaten"),
      document.fonts.load(`${weight} 24px "Noto Sans Arabic"`, "بنهاتن"),
      document.fonts.load(`${weight} 24px "Geist Mono"`, "24"),
    ]),
    ...[...portraits, ...artworks].map((src) => {
      const img = new Image()
      img.src = src
      return img.decode()
    }),
  ])
  window.seekOrbit = async (t) => {
    flushSync(() => root.render(<Film t={t} />))
    await Promise.all(Array.from(document.images, (img) => (img.complete && img.naturalWidth ? null : img.decode())))
  }
  await window.seekOrbit(Number(new URLSearchParams(location.search).get("t") ?? 0))
}

void prepare()
