import { useEffect } from "react"
import { ArrowBackIcon, DownloadIcon } from "@/components/ui/icons"

import { useDocumentMode } from "@/app/app-mode"
import { useAppearanceSettings } from "@/app/appearance"
import { Button } from "@/components/ui/button"
import { SegmentedControl, SegmentedControlItem } from "@/components/ui/segmented-control"

const films = {
  popovers: {
    title: "Popover · Send later",
    titleAr: "نافذة منبثقة · إرسال لاحقًا",
    label:
      "Send later expands into a calendar, a clock and a recipient list, then confirms the scheduled message. Silent loop.",
    labelAr: "تتحول نافذة الإرسال لاحقًا إلى تقويم وساعة وقائمة مستلمين، ثم تؤكد جدولة الرسالة. عرض متكرر بلا صوت.",
  },
  "popover-storage": {
    title: "Popover · Storage",
    titleAr: "نافذة منبثقة · التخزين",
    label: "A storage bar bends into a gauge, becomes a chart and opens a photo preview. Silent loop.",
    labelAr: "يتحول شريط التخزين إلى عدّاد ورسم بياني، ثم يعرض معاينة لصورة. عرض متكرر بلا صوت.",
  },
  "mark-reel": {
    title: "Banhaten Mark",
    titleAr: "شعار بنهاتن",
    label: "The Banhaten logo stays centered through 22 designs. Music only.",
    labelAr: "شعار بنهاتن ثابت في وسط ٢٢ تصميمًا. موسيقى فقط.",
  },
  anatomy: {
    title: "Anatomy of a card",
    titleAr: "تشريح بطاقة",
    label:
      "The Upcoming call card is rebuilt from its first corner. Guides measure each radius, padding, gap and size as the parts appear. Music and sound effects.",
    labelAr:
      "يُعاد بناء بطاقة المكالمة القادمة بدءًا من زاويتها الأولى، وتقيس الخطوط كل زاوية وحشو ومسافة وحجم مع ظهور الأجزاء. موسيقى ومؤثرات صوتية.",
  },
  ping: {
    title: "Banhaten Ping",
    titleAr: "رنّة بنهاتن",
    label: "A click on an invitation leads to a concert ticket, a music player and the Banhaten logo. Music and sound effects.",
    labelAr: "نقرة على دعوة تقود إلى تذكرة حفل ومشغّل موسيقى ثم شعار بنهاتن. موسيقى ومؤثرات صوتية.",
  },
  orbit: {
    title: "Banhaten Orbit",
    titleAr: "مدار بنهاتن",
    label: "The Banhaten logo moves through bilingual interfaces and a sunset on the Nile. Music and sound effects.",
    labelAr: "شعار بنهاتن بين واجهات بالعربية والإنجليزية وغروب الشمس على النيل. موسيقى ومؤثرات صوتية.",
  },
  signal: {
    title: "Banhaten Signal",
    titleAr: "إشارة بنهاتن",
    label:
      "Quick cuts between signs, keys, charts and controls keep the Banhaten logo centered. Percussion and chimes.",
    labelAr:
      "يبقى شعار بنهاتن في المنتصف مع تعاقب لقطات سريعة للافتات والمفاتيح والرسوم البيانية وعناصر التحكم على إيقاع الطبول والأجراس.",
  },
}

export default function ReelPage({ name }: { name: keyof typeof films }) {
  const film = films[name]
  const reel = `${import.meta.env.BASE_URL}showcase/${name}`
  const { settings } = useAppearanceSettings()
  const { theme, direction, brandTheme, radiusMode, englishFont, arabicFont } = settings
  const arabic = direction === "rtl"
  const title = arabic ? film.titleAr : film.title
  const study = name === "popovers" || name === "popover-storage"
  const back = arabic ? "العودة إلى المعرض" : "Back to Showcase"
  useDocumentMode(theme, direction, brandTheme, radiusMode, englishFont, arabicFont, arabic ? "ar" : "en")

  useEffect(() => {
    const previous = document.title
    document.title = title
    return () => {
      document.title = previous
    }
  }, [title])

  return (
    <main className="fixed inset-0 grid grid-rows-[auto_minmax(0,1fr)] bg-black">
      <header className="flex items-center gap-2 bg-background px-3 py-3 text-foreground sm:px-6">
        <Button asChild size="icon-sm" variant="ghost">
          <a href="#showcase-all" aria-label={back} title={back}>
            <ArrowBackIcon aria-hidden="true" data-rtl-flip="true" />
          </a>
        </Button>
        <h1
          className={study ? "sr-only text-sm font-semibold md:not-sr-only md:flex-1" : "flex-1 text-sm font-semibold"}
        >
          {title}
        </h1>
        {study && (
          <div className="mx-auto md:absolute md:left-1/2 md:-translate-x-1/2">
            <SegmentedControl
              aria-label={arabic ? "اختر العرض" : "Choose a Popover study"}
              density="compact"
              value={name}
              onValueChange={(next) => {
                if (next === "popovers" || next === "popover-storage")
                  window.location.hash = next === "popovers" ? "#popovers" : "#popovers/storage"
              }}
            >
              <SegmentedControlItem value="popovers">{arabic ? "إرسال لاحقًا" : "Send later"}</SegmentedControlItem>
              <SegmentedControlItem value="popover-storage">{arabic ? "التخزين" : "Storage"}</SegmentedControlItem>
            </SegmentedControl>
          </div>
        )}
        <Button asChild size="sm" variant="secondary">
          <a href={`${reel}.mp4`} download={`${film.title}.mp4`} aria-label={arabic ? "تنزيل MP4" : "Download MP4"}>
            <DownloadIcon aria-hidden="true" data-icon="inline-start" />
            <span className={study ? "hidden sm:inline" : undefined}>{arabic ? "تنزيل MP4" : "Download MP4"}</span>
          </a>
        </Button>
      </header>
      <video
        key={name}
        loop={study || name === "anatomy"}
        muted={study}
        autoPlay={study && !window.matchMedia("(prefers-reduced-motion: reduce)").matches}
        style={study ? { background: name === "popovers" ? "#080a0a" : "#f2f3f6" } : undefined}
        className="size-full min-h-0 object-contain"
        controls
        playsInline
        preload="metadata"
        poster={`${reel}.jpg`}
        src={`${reel}.mp4`}
        aria-label={arabic ? film.labelAr : film.label}
      />
    </main>
  )
}
