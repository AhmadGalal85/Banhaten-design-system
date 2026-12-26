import { useEffect, useRef, useState } from "react"
import {
  ArrowBackIcon,
  DownloadIcon,
  FullscreenExitIcon,
  FullscreenIcon,
  PauseIcon,
  PlayArrowIcon,
  ReplayIcon,
  VolumeOffIcon,
  VolumeUpIcon,
} from "@/components/ui/icons"

import { useDocumentMode } from "@/app/app-mode"
import { useAppearanceSettings } from "@/app/appearance"
import { AppHeader, AppHeaderEnd, AppHeaderStart } from "@/components/ui/app-header"
import { Button } from "@/components/ui/button"
import { Slider } from "@/components/ui/slider"
import cuts from "@/film/pulse/cuts.json"
import { useReducedMotion } from "@/hooks/use-reduced-motion"

const reel = `${import.meta.env.BASE_URL}showcase/pulse`
// The in-app browser can start playback before reporting a media duration.
const duration = Number(cuts[cuts.length - 1][0]) * 60 / 150
const stamp = (time: number) => "0:" + String(Math.floor(time)).padStart(2, "0")

export default function PulsePage() {
  const { settings } = useAppearanceSettings()
  const { theme, direction, brandTheme, radiusMode, englishFont, arabicFont } = settings
  const arabic = direction === "rtl"
  const title = arabic ? "نبض بنهاتن" : "Banhaten Pulse"
  const back = arabic ? "العودة إلى المعرض" : "Back to Showcase"
  const reduced = useReducedMotion()
  const player = useRef<HTMLDivElement>(null)
  const video = useRef<HTMLVideoElement>(null)
  const [time, setTime] = useState(0)
  const [playing, setPlaying] = useState(false)
  const [muted, setMuted] = useState(!reduced)
  const [full, setFull] = useState(false)
  const [failed, setFailed] = useState(false)
  useDocumentMode(theme, direction, brandTheme, radiusMode, englishFont, arabicFont, arabic ? "ar" : "en")

  useEffect(() => {
    const previous = document.title
    document.title = title
    const sync = () => setFull(document.fullscreenElement === player.current)
    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape" && !document.fullscreenElement) setFull(false)
    }
    document.addEventListener("fullscreenchange", sync)
    document.addEventListener("keydown", escape)
    return () => {
      document.title = previous
      document.removeEventListener("fullscreenchange", sync)
      document.removeEventListener("keydown", escape)
    }
  }, [title])

  async function toggleFullscreen() {
    if (full) {
      if (document.fullscreenElement) await document.exitFullscreen()
      else setFull(false)
      return
    }
    // Embedded browsers can advertise fullscreen and reject it. Fill the panel in that case.
    try {
      if (document.fullscreenEnabled && player.current) return await player.current.requestFullscreen()
    } catch {
      // The in-panel view keeps the same video, position and playback controls.
    }
    setFull(true)
  }

  function toggle(replay = false) {
    const media = video.current
    if (!media) return
    if (replay) media.currentTime = 0
    if (replay || media.paused) void media.play().catch(() => setPlaying(false))
    else media.pause()
  }

  const sound = muted ? (arabic ? "تشغيل الصوت" : "Unmute") : (arabic ? "كتم الصوت" : "Mute")
  return (
    <main className="fixed inset-0 flex flex-col bg-[var(--bh-bg-default)] text-[var(--bh-content-default)]">
      <AppHeader className={full ? "hidden" : undefined}>
        <AppHeaderStart className="min-w-0 gap-[var(--bh-space-md-8)]">
          <Button asChild size="icon-sm" variant="ghost">
            <a href="#showcase-all" aria-label={back} title={back}><ArrowBackIcon aria-hidden data-rtl-flip="true" /></a>
          </Button>
          <h1 className="bh-text-body-sm-semibold truncate">{title}</h1>
        </AppHeaderStart>
        <AppHeaderEnd>
          <Button asChild size="sm" variant="secondary">
            <a href={reel + ".mp4"} download="Banhaten Pulse.mp4" aria-label={arabic ? "تنزيل MP4" : "Download MP4"}>
              <DownloadIcon data-icon="inline-start" aria-hidden />
              <span className="hidden sm:inline">{arabic ? "تنزيل MP4" : "Download MP4"}</span>
            </a>
          </Button>
        </AppHeaderEnd>
      </AppHeader>
      <div ref={player} className="flex min-h-0 flex-1 flex-col" style={{ backgroundColor: "var(--bh-slate-dark-50)" }}>
        <video
          ref={video} src={reel + ".mp4"} poster={reel + ".jpg"} className="min-h-0 w-full flex-1 object-contain"
          autoPlay={!reduced} muted={muted} loop={!reduced} playsInline preload="metadata"
          aria-label={arabic
            ? "نبض بنهاتن. دعوة لليلة التصميم في بنها باستخدام مكوّنات بنهاتن بالعربية والإنجليزية. موسيقى فقط."
            : "Banhaten Pulse. An invitation to design night in Banha, built with English and Arabic components. Music only."}
          onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
          onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} onError={() => setFailed(true)}
        />
        <div className="flex items-center gap-[var(--bh-space-md-8)] bg-[var(--bh-bg-default)] p-[var(--bh-space-xl-12)] sm:gap-[var(--bh-space-3xl-16)] sm:px-[var(--bh-space-5xl-24)]">
          {failed ? (
            <span role="alert" className="bh-text-body-sm-regular">
              {arabic ? "تعذّر تشغيل الفيلم. يمكنك تنزيل ملف MP4." : "Playback failed. Download the MP4 to watch the film."}
            </span>
          ) : (
            <>
              <Button size="icon-sm" onClick={() => toggle()} aria-label={playing ? (arabic ? "إيقاف مؤقت" : "Pause") : (arabic ? "تشغيل" : "Play")}>
                {playing ? <PauseIcon aria-hidden /> : <PlayArrowIcon aria-hidden />}
              </Button>
              <Button variant="ghost" size="icon-sm" onClick={() => toggle(true)} aria-label={arabic ? "إعادة العرض" : "Replay"}>
                <ReplayIcon aria-hidden />
              </Button>
              <Slider
                className="min-w-0 flex-1" dir={direction} size="sm" min={0} max={duration} step={0.1}
                aria-label={arabic ? "موضع العرض" : "Film position"} ariaValueText={stamp(time)}
                value={[time]}
                onValueChange={([next]) => {
                  if (video.current) video.current.currentTime = next
                  setTime(next)
                }}
              />
              <span dir="ltr" className="bh-text-code-2xs-regular tabular-nums">{stamp(time)}<span className="hidden sm:inline"> / {stamp(Math.round(duration))}</span></span>
              <Button size="sm" variant="secondary" onClick={() => setMuted(!muted)} aria-label={sound}>
                {muted ? <VolumeOffIcon aria-hidden data-icon="inline-start" /> : <VolumeUpIcon aria-hidden data-icon="inline-start" />}
                <span className="hidden sm:inline">{sound}</span>
              </Button>
            </>
          )}
          <Button
            variant="ghost" size="icon-sm" onClick={toggleFullscreen}
            aria-label={full ? (arabic ? "الخروج من ملء الشاشة" : "Exit full screen") : (arabic ? "ملء الشاشة" : "Full screen")}
          >
            {full ? <FullscreenExitIcon aria-hidden /> : <FullscreenIcon aria-hidden />}
          </Button>
        </div>
      </div>
    </main>
  )
}
