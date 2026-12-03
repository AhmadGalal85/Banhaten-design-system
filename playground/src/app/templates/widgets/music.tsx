import * as React from "react"
import {
  Headphones as HeadphonesIcon,
  Pause as PauseIcon,
  PlayArrow as PlayArrowIcon,
  RotateLeft as RotateLeftIcon,
  RotateRight as RotateRightIcon,
  Upload as UploadIcon,
} from "@nine-thirty-five/material-symbols-react/rounded/500"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Slider } from "@/components/ui/slider"
import cover from "../../../../../registry/assets/images/art-04.jpg"
import { WidgetCard } from "./shared"
import "./everyday.css"

const clock = (seconds: number) => `${Math.floor(seconds / 60)}:${Math.floor(seconds % 60).toString().padStart(2, "0")}`

export function MusicWidget() {
  const [track, setTrack] = React.useState<{ url: string; name: string } | null>(null)
  const [playing, setPlaying] = React.useState(false)
  const [position, setPosition] = React.useState(0)
  const [duration, setDuration] = React.useState(0)
  const [error, setError] = React.useState("")
  const audio = React.useRef<HTMLAudioElement>(null)
  const input = React.useRef<HTMLInputElement>(null)
  React.useEffect(() => () => { if (track) URL.revokeObjectURL(track.url) }, [track])

  function chooseFile(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0]
    if (!file) return
    audio.current?.pause()
    setPlaying(false)
    setDuration(0)
    setPosition(0)
    setError("")
    setTrack({ url: URL.createObjectURL(file), name: file.name.replace(/\.[^.]+$/, "") })
    event.target.value = ""
  }
  function seek(seconds: number) {
    if (!audio.current || !duration) return
    const next = Math.max(0, Math.min(duration, seconds))
    audio.current.currentTime = next
    setPosition(next)
  }
  async function togglePlayback() {
    if (!audio.current) return
    if (playing) audio.current.pause()
    else {
      try { await audio.current.play(); setError("") }
      catch { setError("This file could not play. Try another audio file.") }
    }
  }

  return <WidgetCard label="Music player" tone="neutral" className="bh-music">
    <header className="bh-everyday__header"><h2>Music</h2><HeadphonesIcon className="bh-everyday__small-icon" aria-hidden="true" /></header>
    <div className="bh-widget__body">
      <div className="bh-music__track"><img className="bh-music__cover" src={cover} alt="Warm architectural artwork from the Banhaten library" /><div className="bh-music__track-copy"><strong>{track?.name ?? "Commute to Cairo"}</strong><span className="bh-widget__muted">{track ? "From your device" : "Your personal soundtrack"}</span></div></div>
      <div className="bh-music__controls"><Button variant="ghost" size="icon" disabled={!duration} aria-label="Back 10 seconds" onClick={() => seek(position - 10)}><RotateLeftIcon aria-hidden="true" /></Button><Button size="icon-xl" disabled={!duration || !!error} aria-label={playing ? "Pause audio" : "Play audio"} onClick={togglePlayback}>{playing ? <PauseIcon aria-hidden="true" /> : <PlayArrowIcon aria-hidden="true" />}</Button><Button variant="ghost" size="icon" disabled={!duration} aria-label="Forward 10 seconds" onClick={() => seek(position + 10)}><RotateRightIcon aria-hidden="true" /></Button></div>
      <div className="bh-music__seek"><Slider aria-label="Playback position" ariaValueText={clock(position)} tone="neutral" size="sm" min={0} max={duration || 1} value={[position]} disabled={!duration} onValueChange={([next]) => seek(next)} /><div className="bh-everyday__bottom"><span className="bh-widget__muted">{clock(position)}</span><span className="bh-widget__muted">{duration ? `−${clock(duration - position)}` : "—:—"}</span></div></div>
      <div className="bh-everyday__bottom bh-music__footer"><span className="bh-widget__muted">Audio stays on your device</span><Button size="md" variant="outline" onClick={() => input.current?.click()}><UploadIcon aria-hidden="true" />{track ? "Change audio" : "Choose audio"}</Button></div>
      <div className="bh-music__file"><Input ref={input} hasLabel={false} aria-label="Choose an audio file" type="file" accept="audio/*" onChange={chooseFile} /></div>
      <audio ref={audio} src={track?.url} preload="metadata" onLoadedMetadata={(event) => { const value = event.currentTarget.duration; setDuration(Number.isFinite(value) ? value : 0) }} onTimeUpdate={(event) => setPosition(event.currentTarget.currentTime)} onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} onEnded={() => setPlaying(false)} onError={() => { setError("This file could not play. Try another audio file."); setDuration(0); setPlaying(false) }} />
      {error && <p className="bh-widget__muted" role="alert">{error}</p>}
    </div>
  </WidgetCard>
}
