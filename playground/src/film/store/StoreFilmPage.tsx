import * as React from "react"
import { flushSync } from "react-dom"
import { ArrowBack, OpenInNew, Pause, PlayArrow, Replay } from "@nine-thirty-five/material-symbols-react/rounded/500"
import { Button } from "@/components/ui/button"
import { Slider } from "@/components/ui/slider"
import { useReducedMotion } from "@/hooks/use-reduced-motion"
import { useDocumentMode } from "../../app/app-mode"
import { duration } from "./motion"
import { Stage } from "./Stage"
import "./store.css"

const end = duration * 1000
const stamp = (ms: number) => `0:${String(Math.floor(ms / 1000)).padStart(2, "0")}`

export default function StoreFilmPage() {
  useDocumentMode("light", "ltr", "blue", "default", "inter", "noto-sans-arabic")
  const reduced = useReducedMotion()
  const [playing, setPlaying] = React.useState(!reduced)
  const [time, setTime] = React.useState(reduced ? end : 0)
  const [ready, setReady] = React.useState(false)
  const [active, setActive] = React.useState(true)
  const lastTime = React.useRef(time)
  const timeout = React.useRef<number | undefined>(undefined)
  const showControls = React.useCallback(() => {
    setActive(true)
    window.clearTimeout(timeout.current)
    timeout.current = window.setTimeout(() => setActive(false), 1800)
  }, [])

  React.useEffect(() => {
    let mounted = true
    const previous = document.title
    document.title = "Store in motion · Banhaten"
    void document.fonts.ready.then(() => { if (mounted) setReady(true) })
    showControls()
    return () => {
      mounted = false
      document.title = previous
      window.clearTimeout(timeout.current)
    }
  }, [showControls])

  const seek = React.useCallback((ms: number) => {
    setPlaying(false)
    lastTime.current = Math.max(0, Math.min(ms, end))
    setTime(lastTime.current)
  }, [])
  const replay = React.useCallback(() => {
    lastTime.current = 0
    setTime(0)
    setPlaying(true)
  }, [])
  const toggle = React.useCallback(() => {
    if (lastTime.current === end) replay()
    else setPlaying(value => !value)
  }, [replay])

  React.useEffect(() => {
    if (reduced) seek(end)
  }, [reduced, seek])

  React.useEffect(() => {
    window.__bhFilm = { duration: end, seek: ms => flushSync(() => seek(ms)) }
    const key = (event: KeyboardEvent) => {
      if (event.code !== "Space" || event.target !== document.body) return
      event.preventDefault()
      if (!event.repeat) toggle()
    }
    window.addEventListener("keydown", key)
    return () => {
      delete window.__bhFilm
      window.removeEventListener("keydown", key)
    }
  }, [seek, toggle])

  React.useEffect(() => {
    if (!ready || !playing) return
    const origin = performance.now() - lastTime.current
    let frame = requestAnimationFrame(function tick(now) {
      lastTime.current = Math.max(0, now - origin) % end
      setTime(lastTime.current)
      frame = requestAnimationFrame(tick)
    })
    return () => cancelAnimationFrame(frame)
  }, [playing, ready])

  const label = playing ? "Pause" : "Play"
  return (
    <div className="fixed inset-0" onPointerMove={showControls} onPointerDown={showControls}>
      <h1 className="sr-only">Store in motion</h1>
      <div onClick={toggle}>
        <Stage t={time / 1000} ready={ready} />
      </div>
      <div
        className="store-controls dark"
        role="group"
        aria-label="Film controls"
        data-store-controls=""
        data-visible={active || !playing}
        data-theme="gray"
      >
        <Button asChild size="icon-sm" variant="ghost">
          <a aria-label="Back to Showcase" title="Back to Showcase" href="#showcase-motion"><ArrowBack /></a>
        </Button>
        <Button aria-label={label} title={label} size="icon-sm" variant="ghost" onClick={toggle}>
          {playing ? <Pause /> : <PlayArrow />}
        </Button>
        <Button aria-label="Replay" title="Replay" size="icon-sm" variant="ghost" onClick={replay}><Replay /></Button>
        <Slider
          ariaLabels={["Film position"]}
          ariaValueText={`${stamp(time)} of ${stamp(end)}`}
          className="min-w-0 flex-1 [--bh-slider-width:100%]"
          max={end}
          step={50}
          value={[Math.round(time / 50) * 50]}
          onValueChange={([ms]) => seek(ms)}
        />
        <span className="mx-2 whitespace-nowrap bh-text-body-xs-regular tabular-nums">{stamp(time)} / {stamp(end)}</span>
        <Button asChild size="icon-sm" variant="ghost">
          <a aria-label="Open interactive dashboard" title="Open interactive dashboard" href="#example-view/dashboards/online-store-dashboard"><OpenInNew /></a>
        </Button>
      </div>
    </div>
  )
}
