import { useEffect, useState, type CSSProperties } from "react"
import {
  ArrowBackIcon,
  ArrowForwardIcon,
  CheckIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  DarkModeIcon,
  DownloadIcon,
  FullscreenIcon,
  LightModeIcon,
  PauseIcon,
  PlayArrowIcon,
  RepeatIcon,
  ReplayIcon,
  RestartAltIcon,
  SkipPreviousIcon,
  VisibilityIcon,
  VisibilityOffIcon,
  VolumeOffIcon,
  VolumeUpIcon,
} from "@/components/ui/icons"
import { Mark } from "../../covers/parts"
import { lookBrands } from "../../landing/home-look"
import { defaultShots, fps, nameOf } from "./cut"
import { formats, type Aspect } from "./formats"
import { Stage } from "./stage"
import { usePlayback, type Frame } from "./usePlayback"
import "./studio.css"

const key = "banhaten-mark-studio-v1"
const two = (n: number) => String(n).padStart(2, "0")
const brandOptions = lookBrands.filter(b => ["blue", "purple", "green", "pink", "orange", "teal"].includes(b.id))

// The first editor saved the entire sequence, including untouched designs.
const originalHolds: Record<string, number> = {
  drawing: 3, avatars: 3, tabs: 4, swatches: 4, dock: 5, tools: 5, wave: 6, command: 6,
  arabic: 7, toast: 8, table: 9, workflow: 10, phone: 11, dial: 12, menu: 13,
  message: 14, type: 15, icons: 16, signature: 17, solo: 42,
}

function migrateOriginal(saved: Frame[]): Frame[] {
  const ids = Object.keys(originalHolds)
  if (saved.length !== ids.length || !ids.every(id => saved.some(s => s.id === id))) return defaultShots
  const reordered = saved.some((s, i) => s.id !== ids[i])
  const retained = saved.filter(s => defaultShots.some(d => d.id === s.id))
  const three = saved.every(s => s.frames === 10)
  const four = saved.every((s, i) => s.frames === 8 - i % 2)
  const ramp = saved.every((s, i) => s.frames === originalHolds[ids[i]])
  // New designs occupy their intended slots, keeping any custom order between them.
  return defaultShots.map((shot, i) => {
    const match = saved.find(s => s.id === shot.id)
    const prior = reordered && match ? retained.shift() : match
    const frames = three ? 10 : four ? 8 - i % 2
      : !ramp && prior && prior.frames !== originalHolds[prior.id] ? prior.frames : shot.frames
    return { ...(prior ?? shot), frames }
  })
}

function load(): Frame[] {
  try {
    const saved: Frame[] = JSON.parse(localStorage.getItem(key) || "null")
    if (saved?.length === defaultShots.length && defaultShots.every(s => saved.some(f => f.id === s.id))) return saved
    if (Array.isArray(saved)) return migrateOriginal(saved)
  } catch { /* Storage is optional in private windows. */ }
  return defaultShots
}

export function Studio() {
  const [shots, setShots] = useState(load)
  const [aspect, setAspect] = useState<Aspect>("landscape")
  const { width, height } = formats[aspect]
  const [sound, setSound] = useState(true)
  const [busy, setBusy] = useState("")
  const [error, setError] = useState("")
  const { selected, playing, loop, setLoop, go, play, progress } = usePlayback(shots, sound)
  const current = shots[selected]
  const active = shots.filter(s => !s.hidden)
  const total = active.reduce((n, s) => n + s.frames, 0)
  const position = shots.slice(0, selected).reduce((n, s) => n + (s.hidden ? 0 : s.frames), 0)
  const pace = shots.every((s, i) => s.frames === defaultShots[i].frames) ? "ramp"
    : shots.every(s => s.frames === 10) ? "three"
    : shots.every((s, i) => s.frames === 8 - i % 2) ? "four" : "custom"

  useEffect(() => {
    try { localStorage.setItem(key, JSON.stringify(shots)) } catch { /* Keep editing in memory. */ }
  }, [shots])

  function step(delta: number) {
    go((selected + delta + shots.length) % shots.length)
  }
  function patch(changes: Partial<Frame>) {
    go(selected)
    setShots(shots.map(s => s === current ? { ...s, ...changes } : s))
  }
  function move(delta: number) {
    const next = [...shots]
    next.splice(selected, 1)
    next.splice(selected + delta, 0, current)
    go(selected + delta)
    setShots(next)
  }
  function retime(value: string) {
    go(selected)
    setShots(shots.map((s, i) => ({
      ...s, frames: value === "ramp" ? defaultShots[i].frames : value === "three" ? 10 : 8 - i % 2,
    })))
  }
  function reset() {
    if (!confirm(`Restore all ${defaultShots.length} designs, order and timing?`)) return
    go(0)
    setShots(defaultShots)
    setSound(true)
  }

  useEffect(() => {
    function keydown(e: KeyboardEvent) {
      if (e.altKey || e.ctrlKey || e.metaKey || (e.target as Element)?.closest("input, select, textarea")) return
      if (e.code === "Space" && !(e.target instanceof HTMLButtonElement)) play()
      else if (e.key === "ArrowRight") step(1)
      else if (e.key === "ArrowLeft") step(-1)
      else return
      e.preventDefault()
    }
    window.addEventListener("keydown", keydown)
    return () => window.removeEventListener("keydown", keydown)
  })

  async function download(format: "png" | "mp4") {
    setBusy(format)
    setError("")
    try {
      const response = await fetch("/__mark/export", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ format, aspect, sound, shots: format === "png" ? [current] : active }),
      })
      if (!response.ok) throw new Error(await response.text())
      const link = document.createElement("a")
      link.href = URL.createObjectURL(await response.blob())
      const name = aspect === "landscape" ? "Banhaten" : `Banhaten-${aspect}`
      link.download = format === "png" ? `${name}-${current.id}.png` : `${name}.mp4`
      link.click()
      setTimeout(() => URL.revokeObjectURL(link.href), 30000)
    } catch (e) {
      setError(e instanceof Error ? e.message : "Export failed")
    } finally { setBusy("") }
  }
  return <main className="studio" style={{ "--studio-ratio": width / height, "--studio-columns": Math.ceil(shots.length / 2) } as CSSProperties}>
    <header>
      <Mark size={28} /><strong>Banhaten</strong><span className="studio-slash">/</span>Mark studio
      <div className="studio-spacer" />
      <button onClick={reset} className="studio-reset"><RestartAltIcon /> Reset</button>
      <button className="studio-primary" disabled={!!busy} onClick={() => download("mp4")}>
        <DownloadIcon />{busy === "mp4" ? "Exporting…" : "Export MP4"}
      </button>
    </header>

    {error && <div className="studio-error" role="alert">{error}</div>}
    <div className="studio-body">
      <div className="studio-work">
        <section className="studio-monitor" aria-label="Preview">
          <div className="studio-picture" onClick={() => play()}><Stage shot={current} aspect={aspect} /></div>
          <div className="studio-progress"><div ref={progress} style={playing ? undefined : { transform: `scaleX(${position / total})` }} /></div>
          <div className="studio-player">
            <button title="Return to start" aria-label="Return to start" onClick={() => go(0)}><SkipPreviousIcon /></button>
            <button title="Previous design" aria-label="Previous design" onClick={() => step(-1)}><ChevronLeftIcon /></button>
            <button className="studio-play" aria-label={playing ? "Pause" : "Play"} onClick={() => play()}>{playing ? <PauseIcon /> : <PlayArrowIcon />}</button>
            <button title="Next design" aria-label="Next design" onClick={() => step(1)}><ChevronRightIcon /></button>
            <span className="studio-time">{(position / fps).toFixed(2)} <span>/ {(total / fps).toFixed(2)} s</span></span>
            <div className="studio-spacer" />
            <button title="Loop" aria-label="Loop" aria-pressed={loop} onClick={() => setLoop(!loop)}><RepeatIcon /></button>
            <button title={sound ? "Mute preview and export" : "Enable sound"} aria-label="Sound" aria-pressed={sound}
              onClick={() => { go(selected); setSound(!sound) }}>{sound ? <VolumeUpIcon /> : <VolumeOffIcon />}</button>
            <button title="Full screen" aria-label="Full screen" onClick={() => document.querySelector(".studio-picture")?.requestFullscreen()}><FullscreenIcon /></button>
          </div>
        </section>
        <aside className="studio-panel" aria-label="Selected design">
          <div className="studio-row">
            <span className="studio-index">{two(selected + 1)}</span><h2>{nameOf(current)}</h2>
            <div className="studio-spacer" />
            <button title="Reset this design" aria-label="Reset this design" onClick={() => patch({ ...defaultShots.find(s => s.id === current.id)!, hidden: false })}><ReplayIcon /></button>
          </div>

          <label className="studio-field">Text
            <input type="text" dir="auto" maxLength={32} value={current.label} disabled={["icons","solo"].includes(current.id)}
              placeholder={["icons","solo"].includes(current.id) ? "No text in this design" : "Label"}
              onFocus={() => go(selected)} onChange={e => patch({ label: e.target.value })} />
          </label>
          <div className="studio-field">Brand
            <div className="studio-swatches">{brandOptions.map(brand =>
              <button key={brand.id} aria-label={brand.label} title={brand.label} aria-pressed={current.brand === brand.id}
                style={{ background: brand.id === "blue" ? "#2563eb" : brand.swatch }} onClick={() => patch({ brand: brand.id })}>
                {current.brand === brand.id && <CheckIcon />}
              </button>)}</div>
          </div>
          <div className="studio-mode">
            <button aria-pressed={!current.dark} onClick={() => patch({ dark: false })}><LightModeIcon /> Light</button>
            <button aria-pressed={current.dark} onClick={() => patch({ dark: true })}><DarkModeIcon /> Dark</button>
          </div>
          <label className="studio-field">
            <div className="studio-row">Hold <span className="studio-spacer" /><output>{current.frames} fr · {(current.frames / fps).toFixed(2)} s</output></div>
            <input type="range" min={2} max={60} step={1} aria-label="Hold in frames" value={current.frames}
              onChange={e => patch({ frames: Number(e.target.value) })} />
          </label>
          <div className="studio-row studio-edit">
            <button title="Move earlier" aria-label="Move earlier" disabled={selected === 0} onClick={() => move(-1)}><ArrowBackIcon /></button>
            <button title="Move later" aria-label="Move later" disabled={selected === shots.length - 1} onClick={() => move(1)}><ArrowForwardIcon /></button>
            <div className="studio-spacer" />
            <button disabled={!current.hidden && active.length === 1} onClick={() => patch({ hidden: !current.hidden })}>
              {current.hidden ? <><VisibilityOffIcon /> Skipped</> : <><VisibilityIcon /> Included</>}
            </button>
          </div>
          <button className="studio-png" disabled={!!busy} onClick={() => download("png")}><DownloadIcon /> {busy === "png" ? "Exporting…" : "Save still as PNG"}</button>
        </aside>
      </div>

      <div className="studio-strip">
        <h2>Sequence</h2><span>{active.length} designs</span>
        <div className="studio-spacer" />
        <span className="studio-specs">{width} × {height} · {fps} fps</span>
        <select aria-label="Aspect ratio" value={aspect} onChange={e => setAspect(e.target.value as Aspect)}>
          <option value="landscape">16:9 Landscape</option>
          <option value="vertical">9:16 Vertical</option>
          <option value="square">1:1 Square</option>
        </select>
        <select aria-label="Cut timing" value={pace} onChange={e => retime(e.target.value)}>
          <option value="ramp">Fast to slow</option>
          <option value="three">3 cuts / second</option>
          <option value="four">4 cuts / second</option>
          {pace === "custom" && <option value="custom" disabled>Custom timing</option>}
        </select>
      </div>
      <div className="studio-board">
        {shots.map((shot, index) =>
          <div key={shot.id} className="studio-thumb" data-hidden={!!shot.hidden}>
            <Stage shot={shot} aspect={aspect} />
            <button type="button" aria-pressed={index === selected}
              title={nameOf(shot)} aria-label={`${index + 1}. ${nameOf(shot)}`} onClick={() => go(index)}>
              <span>{shot.hidden ? <VisibilityOffIcon /> : two(index + 1)}</span>
            </button>
          </div>)}
      </div>
    </div>
  </main>
}
