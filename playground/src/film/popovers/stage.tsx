import { flushSync } from "react-dom"
import { createRoot } from "react-dom/client"
import "../../../showcase/index.css"
import { portraits } from "../../lib/portraits"
import { photos } from "./photos"
import { Schedule } from "./schedule"
import { Storage } from "./storage"
import "./stage.css"

const root = createRoot(document.getElementById("root")!)
const params = new URLSearchParams(location.search)
const dark = params.get("study") === "schedule"
const Film = dark ? Schedule : Storage
document.documentElement.classList.toggle("dark", dark)
document.documentElement.dataset.theme = dark ? "green" : "blue"

declare global {
  interface Window {
    seekPopover: (t: number) => Promise<void>
  }
}

async function prepare() {
  await Promise.all([
    ...[400, 500, 600, 700].flatMap((weight) => [
      document.fonts.load(`${weight} 14px Inter`, "Send later"),
      document.fonts.load(`${weight} 14px "Geist Mono"`, "label"),
    ]),
    ...(dark ? portraits : photos).map((src) => {
      const image = new Image()
      image.src = src
      return image.decode()
    }),
  ])
  window.seekPopover = async (t) => {
    flushSync(() => root.render(<Film t={t} />))
    await Promise.all(Array.from(document.images, (img) => (img.complete && img.naturalWidth ? null : img.decode())))
  }
  await window.seekPopover(Number(params.get("t") ?? 0))
}
void prepare()
