import { useEffect, useLayoutEffect, useRef, useState } from "react"
import {
  ArrowDownwardFilledIcon,
  ArrowUpwardFilledIcon,
  DarkModeIcon,
  LightModeIcon,
  PauseFilledIcon,
  PlayArrowFilledIcon,
} from "@/components/ui/icons"

import { Button } from "@/components/ui/button"
import { ButtonGroup, ButtonGroupItem } from "@/components/ui/button-group"
import { SegmentedControl, SegmentedControlItem } from "@/components/ui/segmented-control"
import { DirectionProvider } from "@/hooks/use-direction"
import { brandThemes } from "@/app/navigation"
import { getInitialBrandTheme, useDocumentMode } from "@/app/app-mode"
import { gallery, GalleryIndex, GalleryTile } from "./focus-gallery"
import "./focus.css"

const logo = new URL("../../Logo/Banhaten logo.png", import.meta.url).href

export default function FocusPage() {
  const [theme, setTheme] = useState<"dark" | "light">(() =>
    new URLSearchParams(window.location.search).get("theme") === "light" ? "light" : "dark"
  )
  const [brand, setBrand] = useState(() => getInitialBrandTheme("blue"))
  useDocumentMode(theme, "ltr", brand, "default", "inter", "noto-sans-arabic")
  const wall = useRef<HTMLElement>(null)
  const bar = useRef<HTMLElement>(null)
  const [playing, setPlaying] = useState(false)
  const [position, setPosition] = useState<"start" | "middle" | "end">("start")

  useLayoutEffect(() => {
    document.title = "In focus — Banhaten"
    window.scrollTo({ top: 0, behavior: "instant" })
    const grid = wall.current!
    const header = bar.current!
    const tiles = Array.from(grid.children) as HTMLElement[]
    // Media queries cannot read custom properties. Use the registry breakpoints.
    const tokens = getComputedStyle(header)
    const compact = matchMedia(`(max-width: ${tokens.getPropertyValue("--bh-breakpoint-lg-1024")})`)
    const narrow = matchMedia(`(max-width: ${tokens.getPropertyValue("--bh-breakpoint-sm-640")})`)
    function layout() {
      header.toggleAttribute("data-compact", compact.matches)
      header.toggleAttribute("data-narrow", narrow.matches)
    }
    layout()
    compact.addEventListener("change", layout)
    narrow.addEventListener("change", layout)
    let frame = 0
    function update() {
      frame = 0
      const viewport = window.innerHeight
      const inset = header.offsetHeight
      const atEnd = window.scrollY + viewport >= document.documentElement.scrollHeight - 2
      setPosition(atEnd ? "end" : window.scrollY < 24 ? "start" : "middle")
      if (atEnd) setPlaying(false)

      // Read the stable cells, never the contents that scale inside them.
      const width = grid.clientWidth
      const bounds = tiles.map(tile => tile.getBoundingClientRect())
      bounds.forEach(({ top, bottom, height, left }, i) => {
        const visible = Math.min(bottom - inset, viewport - top) / Math.min(height, viewport - inset)
        const stagger = left / width
        const progress = Math.min(1, Math.max(0, (visible - .42 - stagger * .15) / .34))
        const value = progress.toFixed(3)
        const style = tiles[i].style
        if (style.getPropertyValue("--focus-level") !== value) style.setProperty("--focus-level", value)
      })
    }
    function requestUpdate() {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    const observer = new ResizeObserver(requestUpdate)
    observer.observe(grid)
    observer.observe(header)
    window.addEventListener("resize", requestUpdate)
    window.addEventListener("scroll", requestUpdate, { passive: true })
    return () => {
      observer.disconnect()
      compact.removeEventListener("change", layout)
      narrow.removeEventListener("change", layout)
      window.removeEventListener("resize", requestUpdate)
      window.removeEventListener("scroll", requestUpdate)
      cancelAnimationFrame(frame)
    }
  }, [])

  useEffect(() => {
    if (!playing) return
    let frame = 0
    let last = performance.now()
    let y = window.scrollY
    function advance(now: number) {
      y += Math.min(50, now - last) * Math.min(0.14, window.innerHeight / 6800)
      last = now
      window.scrollTo({ top: y, behavior: "instant" })
      frame = requestAnimationFrame(advance)
    }
    function stop(event: Event) {
      if (event.target instanceof Element && event.target.closest(".focus-dock") &&
          event instanceof KeyboardEvent && ["Enter", " "].includes(event.key)) return
      setPlaying(false)
    }
    frame = requestAnimationFrame(advance)
    window.addEventListener("wheel", stop, { passive: true })
    window.addEventListener("touchmove", stop, { passive: true })
    window.addEventListener("keydown", stop)
    window.addEventListener("pointerdown", stop)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener("wheel", stop)
      window.removeEventListener("touchmove", stop)
      window.removeEventListener("keydown", stop)
      window.removeEventListener("pointerdown", stop)
    }
  }, [playing])

  return (
    <DirectionProvider dir="ltr">
      <header className="focus-bar" ref={bar}>
        <div className="focus-title">
          <img src={logo} alt="Banhaten" />
          <h1>In focus</h1>
          <GalleryIndex />
        </div>
        <div className="focus-accents" role="group" aria-label="Brand theme">
          {brandThemes.map(({ id, label }) => (
            <Button key={id} variant="ghost" size="icon-sm" shape="pill" aria-label={label} title={label} aria-pressed={id === brand}
              onClick={() => setBrand(id)}>
              <span data-theme={id} />
            </Button>
          ))}
        </div>
        <SegmentedControl className="focus-modes" aria-label="Appearance" density="compact" value={theme}
          onValueChange={next => { if (next) setTheme(next as typeof theme) }}>
          <SegmentedControlItem value="light" aria-label="Light"><LightModeIcon aria-hidden /><span data-slot="button-group-item-label">Light</span></SegmentedControlItem>
          <SegmentedControlItem value="dark" aria-label="Dark"><DarkModeIcon aria-hidden /><span data-slot="button-group-item-label">Dark</span></SegmentedControlItem>
        </SegmentedControl>
      </header>
      <main className="focus-wall" aria-label="In focus — components" ref={wall}>
        {gallery.map((item, index) => <GalleryTile key={item.id} item={item} index={index} />)}
      </main>
      <ButtonGroup className="focus-dock" aria-label="Scroll the page" size="lg" tabIndex={-1} data-position={position} onPointerDown={e => e.stopPropagation()}>
        {position !== "middle" && !playing && (
          <ButtonGroupItem className="focus-jump" onClick={() => window.scrollTo({
            top: position === "end" ? 0 : wall.current!.firstElementChild!.clientHeight,
            behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
          })}>
            {position === "end" ? <ArrowUpwardFilledIcon aria-hidden /> : <ArrowDownwardFilledIcon aria-hidden />}
            {position === "end" ? "Back to top" : "Scroll to reveal"}
          </ButtonGroupItem>
        )}
        {position !== "end" && (
          <ButtonGroupItem mode="iconOnly" aria-label={playing ? "Pause scroll" : "Play scroll"} onClick={() => setPlaying(!playing)}>
            {playing ? <PauseFilledIcon aria-hidden /> : <PlayArrowFilledIcon aria-hidden />}
          </ButtonGroupItem>
        )}
      </ButtonGroup>
    </DirectionProvider>
  )
}
