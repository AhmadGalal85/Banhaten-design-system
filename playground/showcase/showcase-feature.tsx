import * as React from "react"
import {
  Download as DownloadIcon,
  Fullscreen as FullscreenIcon,
  PlayArrow as PlayIcon,
  VolumeUp as VolumeIcon,
} from "@nine-thirty-five/material-symbols-react/rounded/500"

import { Button } from "@/components/ui/button"
import { CardSurface } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Progress } from "@/components/ui/progress"
import { SegmentedControl, SegmentedControlItem } from "@/components/ui/segmented-control"
import { Select, SelectMenuItem } from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"
import { TabsContent, TabsList, TabsRoot, TabsTrigger } from "@/components/ui/tabs"

import { arabicBrandNames as brandNames, brandThemes, radiusModes } from "@/app/navigation"
import type { RadiusMode } from "@/app/types"

const film = `${import.meta.env.BASE_URL}showcase/both-ways`
const chapters = [
  [0, "Opening", "المقدمة"],
  [6, "Typography", "الخطوط"],
  [14, "Sizing", "المقاسات"],
  [22, "Direction", "اتجاه القراءة"],
  [32, "Assembly", "بناء المكوّنات"],
  [40, "Themes", "السمات"],
  [48, "Products", "المنتجات"],
] as const

type Language = { arabic: boolean }

export function ShowcaseFeature({ arabic, movie = `${film}.mp4`, poster = `${film}.webp` }: Language & {
  movie?: string
  poster?: string
}) {
  const [view, setView] = React.useState("film")
  const [chapter, setChapter] = React.useState(0)
  const [message, setMessage] = React.useState("")
  const video = React.useRef<HTMLVideoElement>(null)
  const theater = React.useRef<HTMLDialogElement>(null)
  const title = arabic ? "نظام تصميم بنهاتن بالعربية والإنجليزية مع موسيقى فقط" : "Banhaten design system in Arabic and English. Music only."

  function startPlayer(player: HTMLVideoElement) {
    void player.play().catch((error) => {
      if (error.name !== "AbortError") {
        setMessage(arabic ? "تعذّر تشغيل الفيلم. يمكنك تنزيله بصيغة MP4." : "Playback unavailable. Try downloading the MP4.")
      }
    })
  }

  function play(start?: number) {
    const player = video.current
    if (!player) return
    setMessage("")
    if (start !== undefined) player.currentTime = start
    startPlayer(player)
  }

  async function present() {
    const player = video.current
    if (!player) return
    if (player.requestFullscreen && document.fullscreenEnabled) {
      try {
        await player.requestFullscreen()
        play()
        return
      } catch {
        // Embedded browsers can report fullscreen support but reject the request.
      }
    }
    const dialog = theater.current
    const expanded = dialog?.querySelector("video")
    if (!dialog || !expanded) return
    player.pause()
    dialog.showModal()
    expanded.currentTime = player.ended ? 0 : player.currentTime
    startPlayer(expanded)
  }

  return (
    <section aria-labelledby="both-ways-title" className="@container mb-10 min-w-0" dir={arabic ? "rtl" : "ltr"} lang={arabic ? "ar" : "en"}>
      <h2 id="both-ways-title" className="sr-only">
        {arabic ? "نظام واحد في الاتجاهين" : "One system. Both ways."}
      </h2>

      <TabsRoot
        dir={arabic ? "rtl" : "ltr"}
        value={view}
        onValueChange={(next) => {
          if (view === "film" && video.current && !video.current.paused) video.current.pause()
          setView(next)
        }}
      >
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <TabsList aria-label={arabic ? "الفيلم والتجارب التفاعلية" : "Film and live demonstrations"} size="md" variant="rounded">
            <TabsTrigger value="film"><PlayIcon aria-hidden="true" />{arabic ? "الفيلم" : "Film"}</TabsTrigger>
            <TabsTrigger value="direction">{arabic ? "الاتجاه" : "Direction"}</TabsTrigger>
            <TabsTrigger value="sizing">{arabic ? "المقاسات" : "Sizing"}</TabsTrigger>
            <TabsTrigger value="themes">{arabic ? "السمات" : "Themes"}</TabsTrigger>
          </TabsList>
          {view === "film" && (
            <div className="flex items-center gap-2">
              <Button asChild size="sm" variant="ghost">
                <a href={movie} download="Banhaten - Both Ways.mp4">
                  <DownloadIcon aria-hidden="true" data-icon="inline-start" />{arabic ? "تنزيل MP4" : "Download MP4"}
                </a>
              </Button>
              <Button size="sm" onClick={present}>
                <FullscreenIcon aria-hidden="true" data-icon="inline-start" />{arabic ? "عرض الفيلم" : "Present"}
              </Button>
            </div>
          )}
        </div>

        {/* Keep the playhead when someone pauses the presentation to try a control. */}
        <TabsContent forceMount value="film" className="data-[state=inactive]:hidden">
          <div className="grid items-center gap-4 @2xl:grid-cols-[minmax(0,1fr)_minmax(10rem,22%)] @2xl:gap-6">
            <video
              ref={video}
              className="block aspect-video w-full rounded-[var(--bh-radius-3xl-16)] bg-[var(--bh-bg-always-dark)] object-contain outline outline-1 -outline-offset-1 outline-[var(--bh-border-subtle)]"
              aria-label={title}
              controls
              playsInline
              preload="none"
              poster={poster}
              src={movie}
              onTimeUpdate={({ currentTarget }) => {
                const time = currentTarget.currentTime
                setChapter(chapters.filter(([start]) => start <= time).length - 1)
              }}
            />
            <div className="grid min-w-0 gap-2" role="group" aria-label={arabic ? "فصول الفيلم" : "Film chapters"}>
              <h3 className="flex justify-between bh-text-body-sm-semibold @2xl:px-3">
                {arabic ? "الفصول" : "Chapters"}
                <bdi dir="ltr" className="bh-text-body-xs-regular tabular-nums text-[var(--bh-content-subtle)]">1:00</bdi>
              </h3>
              <div className="grid grid-cols-2 gap-1 @lg:grid-cols-3 @2xl:grid-cols-1 @4xl:gap-2">
                {chapters.map(([start, label, ar], index) => (
                  <Button
                    key={label}
                    size="sm"
                    variant={index === chapter ? "soft" : "ghost"}
                    aria-current={index === chapter ? "time" : undefined}
                    className="justify-start gap-2 px-1 @2xl:gap-3 @2xl:px-3"
                    onClick={() => play(start)}
                  >
                    <span dir="ltr" className="bh-text-body-xs-regular tabular-nums text-[var(--bh-content-subtle)]">
                      0:{String(start).padStart(2, "0")}
                    </span>
                    {arabic ? ar : label}
                  </Button>
                ))}
              </div>
            </div>
          </div>
          {message && <p role="status" className="mt-2 bh-text-body-sm-regular">{message}</p>}
        </TabsContent>
        <TabsContent value="direction"><DirectionDemo arabic={arabic} /></TabsContent>
        <TabsContent value="sizing"><SizingDemo arabic={arabic} /></TabsContent>
        <TabsContent value="themes"><ThemeDemo arabic={arabic} /></TabsContent>
      </TabsRoot>
      <dialog
        ref={theater}
        aria-label={title}
        className="fixed inset-0 m-0 h-dvh max-h-none w-screen max-w-none bg-black p-0 backdrop:bg-black"
        onClose={({ currentTarget }) => {
          const expanded = currentTarget.querySelector("video")!
          expanded.pause()
          if (video.current) video.current.currentTime = expanded.currentTime
        }}
      >
        <video aria-label={title} className="size-full object-contain" controls playsInline preload="none" src={movie} />
        <Button className="absolute end-4 top-4" variant="secondary" size="sm" onClick={() => theater.current?.close()}>
          {arabic ? "إنهاء العرض" : "Exit presentation"}
        </Button>
      </dialog>
    </section>
  )
}

const stage = "grid min-h-[var(--bh-space-19xl-384)] content-center gap-8 rounded-[var(--bh-radius-3xl-16)] bg-[var(--bh-bg-subtle)] p-4 @xl:p-8"

function DirectionDemo({ arabic }: Language) {
  const [volume, setVolume] = React.useState(65)
  return (
    <div className={stage} data-theme="blue">
      <div className="grid gap-4 @xl:grid-cols-2">
        {(arabic ? ["rtl", "ltr"] as const : ["ltr", "rtl"] as const).map((dir) => {
          const arabic = dir === "rtl"
          const label = arabic ? "مستوى الصوت" : "Volume"
          const percent = (volume / 100).toLocaleString(arabic ? "ar-EG" : "en-US", { style: "percent" })
          return (
            <CardSurface key={dir} dir={dir} lang={arabic ? "ar" : "en"} className="w-full max-w-none gap-6 p-6">
              <h3 className="flex items-center gap-2 bh-text-body-md-medium">
                <VolumeIcon className="size-5" aria-hidden="true" />{label}
              </h3>
              <span className="bh-text-heading-xl-bold tabular-nums">{percent}</span>
              <Slider
                ariaLabels={[label]}
                ariaValueText={percent}
                className="[--bh-slider-width:100%]"
                dir={dir}
                size="lg"
                step={5}
                value={[volume]}
                onValueChange={([next]) => setVolume(next)}
              />
              <p className="bh-text-body-sm-regular text-[var(--bh-content-subtle)]">
                {arabic ? "اضغط على السهم الأيسر لرفع مستوى الصوت." : "Press the right arrow to raise the volume."}
              </p>
            </CardSurface>
          )
        })}
      </div>
      <p className="text-center bh-text-body-sm-regular text-[var(--bh-content-subtle)]">
        {arabic ? "حرّك أيًّا من الشريطين. تظهر القيمة نفسها في كليهما، ويمتلئ كل شريط في اتجاه القراءة." : "Drag either slider. Both show the same value, and each fills in its reading direction."}
      </p>
    </div>
  )
}

function MeasuredControl({ children, name }: { children: React.ReactNode; name: string }) {
  const control = React.useRef<HTMLDivElement>(null)
  const [height, setHeight] = React.useState<number>()
  React.useLayoutEffect(() => {
    const element = control.current
    if (!element) return
    const measure = () => setHeight(Math.round(element.getBoundingClientRect().height * 10) / 10)
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  return (
    <div className="grid min-w-0 gap-3">
      <div className="flex items-baseline justify-between gap-2 bh-text-body-sm-medium">
        {name}
        <span dir="ltr" className="bh-text-code-xs-regular tabular-nums text-[var(--bh-content-brand-default)]">
          {height !== undefined && `${height} px`}
        </span>
      </div>
      <div ref={control} className="relative flex min-w-0">
        <span aria-hidden="true" className="pointer-events-none absolute inset-y-0 -inset-x-2 border-y border-dashed border-[var(--bh-border-brand-strong)]" />
        {children}
      </div>
    </div>
  )
}

const sizes = ["sm", "md", "lg"] as const
const styles = [
  { id: "default", label: "Primary", ar: "أساسي" },
  { id: "secondary", label: "Secondary", ar: "ثانوي" },
  { id: "outline", label: "Outline", ar: "بإطار" },
] as const

function SizingDemo({ arabic }: Language) {
  const [size, setSize] = React.useState<(typeof sizes)[number]>("md")
  const [style, setStyle] = React.useState<(typeof styles)[number]>(styles[0])
  const [label, setLabel] = React.useState<string>()
  const reset = arabic ? "إعادة الضبط" : "Reset"

  return (
    <div className={stage} data-theme="blue">
      <div className="grid justify-items-center gap-4">
        <h3 className="text-center bh-text-heading-sm-semibold">{arabic ? "ثلاثة عناصر بارتفاع واحد" : "Three controls, one height"}</h3>
        <SegmentedControl
          aria-label={arabic ? "حجم العناصر" : "Control size"}
          value={size}
          onValueChange={(value) => {
            const next = sizes.find((item) => item === value)
            if (next) setSize(next)
          }}
        >
          {sizes.map((item) => <SegmentedControlItem key={item} value={item}>{item}</SegmentedControlItem>)}
        </SegmentedControl>
      </div>
      <div className="mx-auto grid w-full max-w-2xl items-start gap-4 px-2 @xl:grid-cols-3">
        <MeasuredControl name={arabic ? "حقل الإدخال" : "Input"}>
          <Input aria-label={arabic ? "نص الزر" : "Button label"} size={size} maxLength={14} value={label ?? reset} onChange={(event) => setLabel(event.target.value)} />
        </MeasuredControl>
        <MeasuredControl name={arabic ? "قائمة الاختيار" : "Select"}>
          <Select
            dir={arabic ? "rtl" : "ltr"}
            aria-label={arabic ? "نمط الزر" : "Button style"}
            className="w-full"
            size={size}
            selectValue={style.id}
            value={arabic ? style.ar : style.label}
            onValueChange={(id) => setStyle(styles.find((item) => item.id === id) ?? styles[0])}
          >
            {styles.map((item) => <SelectMenuItem key={item.id} value={item.id} label={arabic ? item.ar : item.label} />)}
          </Select>
        </MeasuredControl>
        <MeasuredControl name={arabic ? "الزر" : "Button"}>
          <Button
            className="w-full"
            size={size}
            variant={style.id}
            onClick={() => { setSize("md"); setLabel(undefined); setStyle(styles[0]) }}
          >
            <span className="truncate" dir="auto">{label?.trim() || reset}</span>
          </Button>
        </MeasuredControl>
      </div>
      <p className="text-center bh-text-body-sm-regular text-[var(--bh-content-subtle)]">
        {arabic ? "نقيس الارتفاع من العناصر المعروضة مباشرةً. غيّر النص والنمط ثم اضغط على الزر لإعادة الضبط." : "These heights come from the live controls. Edit the label and style, then press the button to reset."}
      </p>
    </div>
  )
}

// The docs can themselves be dark. Rebind the light card's colors to the
// selected brand's light aliases so both previews remain visible in that case.
const lightPreview = {
  "--bh-bg-muted": "var(--bh-colors-neutral-100)",
  "--bh-bg-raised": "var(--bh-base-white)",
  "--bh-bg-neutral-soft": "var(--bh-colors-neutral-alpha-200)",
  "--bh-border-subtle": "var(--bh-colors-neutral-alpha-300)",
  "--bh-border-focus": "var(--bh-colors-brand-focused-light)",
  "--bh-content-default": "var(--bh-colors-neutral-950)",
  "--bh-content-subtle": "var(--bh-colors-neutral-800)",
  "--bh-content-on-brand": "var(--bh-colors-brand-color-on-brand-light)",
  "--bh-interactive-brand-default": "var(--bh-colors-brand-interactive-default)",
  "--bh-interactive-brand-hover": "var(--bh-colors-brand-interactive-hover)",
  "--bh-interactive-brand-pressed": "var(--bh-colors-brand-interactive-pressed)",
  "--bh-interactive-indicator-default": "var(--bh-colors-brand-indicator)",
} as React.CSSProperties

const cornerNames = { default: "افتراضي", rounded: "دائري", sharp: "حادّ" }

function ThemeDemo({ arabic }: Language) {
  const [brand, setBrand] = React.useState(brandThemes[0])
  const [radius, setRadius] = React.useState<RadiusMode>("default")
  const [lessons, setLessons] = React.useState(6)

  return (
    <div className="grid gap-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div role="group" aria-label={arabic ? "لون العلامة التجارية" : "Brand theme"} className="flex flex-wrap items-center gap-1">
          {brandThemes.map((item) => (
            <Button
              key={item.id}
              size="icon-sm"
              variant={brand.id === item.id ? "secondary" : "ghost"}
              aria-label={arabic ? brandNames[item.id] : item.label}
              aria-pressed={brand.id === item.id}
              title={arabic ? brandNames[item.id] : item.label}
              onClick={() => setBrand(item)}
            >
              <span className="size-4 rounded-full" style={{ backgroundColor: item.swatch }} />
            </Button>
          ))}
          <span className="ms-2 bh-text-body-sm-medium">{arabic ? brandNames[brand.id] : brand.label}</span>
        </div>
        <SegmentedControl
          aria-label={arabic ? "شكل الزوايا" : "Corner style"}
          value={radius}
          onValueChange={(value) => {
            const next = radiusModes.find((item) => item.id === value)
            if (next) setRadius(next.id)
          }}
        >
          {radiusModes.map((item) => <SegmentedControlItem key={item.id} value={item.id}>{arabic ? cornerNames[item.id] : item.label}</SegmentedControlItem>)}
        </SegmentedControl>
      </div>
      <div className="grid overflow-hidden rounded-[var(--bh-radius-3xl-16)] @xl:grid-cols-2">
        {(arabic ? ["dark", "light"] as const : ["light", "dark"] as const).map((mode) => {
          const arabic = mode === "dark"
          const complete = lessons === 10
          const count = lessons.toLocaleString(arabic ? "ar-EG" : "en-US")
          return (
            <div
              key={mode}
              className={`${mode} grid min-w-0 content-center justify-items-center gap-4 bg-[var(--bh-bg-muted)] p-4 text-[var(--bh-content-default)] @xl:py-10`}
              data-theme={brand.id}
              data-radius={radius}
              dir={arabic ? "rtl" : "ltr"}
              lang={arabic ? "ar" : "en"}
              style={mode === "light" ? lightPreview : undefined}
            >
              <span className="bh-text-body-sm-medium">{arabic ? "الوضع الداكن" : "Light mode"}</span>
              <CardSurface className="w-full max-w-sm gap-6 p-6">
                <h3 className="bh-text-heading-sm-semibold">{arabic ? "تصميم واجهات عربية" : "Designing Arabic interfaces"}</h3>
                <Progress
                  max={10}
                  value={lessons}
                  label={arabic ? "الدروس المكتملة" : "Lessons complete"}
                  indicator={arabic ? `${count} من ١٠` : `${count} of 10`}
                />
                <Button onClick={() => setLessons(complete ? 0 : lessons + 1)}>
                  {arabic ? (complete ? "ابدأ من جديد" : "أكمل الدرس") : (complete ? "Start over" : "Complete lesson")}
                </Button>
              </CardSurface>
            </div>
          )
        })}
      </div>
    </div>
  )
}
