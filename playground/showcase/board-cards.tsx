import * as React from "react"
import {
  AddIcon,
  BasketIcon,
  CheckIcon,
  CloudIcon,
  CoffeeIcon,
  ContentCopyIcon,
  DarkModeIcon,
  ImageIcon,
  LightModeIcon,
  LightbulbIcon,
  MovieIcon,
  MusicNoteIcon,
  PartlyCloudyDayIcon,
  PauseIcon,
  PlayArrowIcon,
  RemoveIcon,
  RestartAltIcon,
  RunningIcon,
  SendIcon,
  SentimentDissatisfiedIcon,
  SentimentNeutralIcon,
  SentimentSatisfiedIcon,
  SentimentVerySatisfiedIcon,
  WaterDropFilledIcon,
  WaterDropIcon,
} from "@/components/ui/icons"

import { ActivityHeatmap, type ActivityHeatmapLevel } from "@/banban-components/ActivityHeatmap"
import gardenArt from "@/assets/images/art-18.jpg"
import citrusArt from "@/assets/images/art-16.jpg"
import bookArt from "@/assets/images/art-15.jpg"
import leavesArt from "@/assets/images/nature-12.jpg"
import { Avatar, AvatarFallback, AvatarGroup, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/button-group"
import { CardMedia } from "@/components/ui/card"
import { ChatBubble, ChatMessage } from "@/components/ui/chat-bubble"
import { CheckboxField } from "@/components/ui/checkbox"
import { Calendar } from "@/components/ui/date-picker"
import { Input } from "@/components/ui/input"
import { Progress, type ProgressTone } from "@/components/ui/progress"
import { RollingCount } from "@/components/ui/rolling-count"
import { SegmentedControl, SegmentedControlItem } from "@/components/ui/segmented-control"
import { Scrubber, Slider } from "@/components/ui/slider"
import { Sparkline } from "@/components/ui/sparkline"
import { Toggle } from "@/components/ui/toggle"
import { useCopy } from "@/app/foundation-kit"
import { IconTile, useLanguage, type Hue } from "@/landing/widget"
import { castMember } from "@/lib/portraits"
import { cn } from "@/lib/utils"
import { BoardCard, BoardSection } from "./board-foundations"

const muted = "bh-text-body-sm-regular text-[var(--bh-content-muted)]"

function WidgetCard({ title, media, className, children }: {
  title: string; media?: React.ReactNode; className?: string; children: React.ReactNode
}) {
  const { dir } = useLanguage()
  return (
    <BoardCard aria-label={title} dir={dir} data-board-card>
      {media}
      <div className={cn("flex min-w-0 flex-col gap-[var(--bh-space-3xl-16)] p-[var(--bh-space-4xl-20)]", className)}>{children}</div>
    </BoardCard>
  )
}

function Heading({ title, note, aside, icon, hue = "blue" }: {
  title: string; note?: React.ReactNode; aside?: React.ReactNode; icon?: React.ComponentProps<typeof IconTile>["icon"]; hue?: Hue
}) {
  return (
    <div className="flex items-start gap-[var(--bh-space-xl-12)]">
      {icon && <IconTile icon={icon} hue={hue} />}
      <div className="min-w-0 flex-1">
        <h3 className="bh-text-heading-xs-semibold text-[var(--bh-content-default)]">{title}</h3>
        {note && <p className={muted}>{note}</p>}
      </div>
      {aside && <div className="shrink-0">{aside}</div>}
    </div>
  )
}

function Picture({ src, children }: { src: string; children?: React.ReactNode }) {
  return (
    <CardMedia className="h-40 w-full">
      <img src={src} alt="" className="absolute inset-0 size-full object-cover" />
      {children && <div className="absolute start-3 top-3">{children}</div>}
    </CardMedia>
  )
}

const BigNumber = ({ children }: { children: React.ReactNode }) => (
  <strong className="bh-text-heading-xl-medium text-[var(--bh-content-default)] tabular-nums">{children}</strong>
)

function JamCard() {
  const { t, n } = useLanguage()
  const [jars, setJars] = React.useState(2)
  const title = t("Orange and lemon jam", "مربى البرتقال والليمون")
  const amounts: [string, string][] = [
    [t("Oranges", "برتقال"), n(jars * 3)],
    [t("Lemons", "ليمون"), n(jars)],
    [t("Sugar", "سكر"), t(`${jars * 200} g`, `${n(jars * 200)} جم`)],
  ]
  return (
    <WidgetCard title={title} media={<Picture src={citrusArt}><Badge badgeStyle="solid" color="neutral">{t("45 min", "٤٥ دقيقة")}</Badge></Picture>}>
      <Heading title={title} note={t("From Zeina’s kitchen", "من مطبخ زينة")} />
      <div className="flex items-center justify-between gap-3">
        <span className="bh-text-body-sm-medium">{t("Jars", "برطمانات")}</span>
        <div className="flex items-center gap-2">
          <Button size="icon-sm" variant="soft" disabled={jars === 1} aria-label={t("One jar less", "برطمان أقل")} onClick={() => setJars(jars - 1)}><RemoveIcon aria-hidden /></Button>
          <output className="bh-text-body-md-semibold w-6 text-center tabular-nums">{n(jars)}</output>
          <Button size="icon-sm" variant="soft" disabled={jars === 9} aria-label={t("One jar more", "برطمان إضافي")} onClick={() => setJars(jars + 1)}><AddIcon aria-hidden /></Button>
        </div>
      </div>
      <dl className="grid gap-[var(--bh-space-md-8)]">
        {amounts.map(([name, amount]) => (
          <div key={name} className="bh-text-body-sm-regular flex justify-between gap-3">
            <dt className="text-[var(--bh-content-muted)]">{name}</dt><dd className="tabular-nums">{amount}</dd>
          </div>
        ))}
      </dl>
    </WidgetCard>
  )
}

const forecast = [
  { id: "wed", day: ["Wed", "أربعاء"], high: 21, low: 11, sky: ["Clear all day", "صافٍ طوال اليوم"], icon: LightModeIcon, hue: "golden" },
  { id: "thu", day: ["Thu", "خميس"], high: 20, low: 10, sky: ["Sun and clouds", "شمس وغيوم"], icon: PartlyCloudyDayIcon, hue: "sky" },
  { id: "fri", day: ["Fri", "جمعة"], high: 17, low: 9, sky: ["Rain after three", "مطر بعد الثالثة"], icon: CloudIcon, hue: "blue" },
  { id: "sat", day: ["Sat", "سبت"], high: 18, low: 9, sky: ["Cloudy", "غائم"], icon: CloudIcon, hue: "purple" },
] as const

function WeatherCard() {
  const { t, n } = useLanguage()
  const [selected, setSelected] = React.useState<string>("wed")
  const day = forecast.find((item) => item.id === selected) ?? forecast[0]
  const title = t("Banha", "بنها")
  return (
    <WidgetCard title={t("Weather in Banha", "الطقس في بنها")}>
      <Heading title={title} note={t(day.sky[0], day.sky[1])} aside={<IconTile icon={day.icon} hue={day.hue} />} />
      <div className="flex items-baseline gap-2">
        <BigNumber>{n(day.high)}°</BigNumber>
        <span className={muted}>{t(`${day.low}° at night`, `${n(day.low)}° ليلًا`)}</span>
      </div>
      <SegmentedControl aria-label={t("Day", "اليوم")} density="compact" className="w-full" value={selected} onValueChange={(value) => { if (typeof value === "string" && value) setSelected(value) }}>
        {forecast.map((item) => <SegmentedControlItem key={item.id} value={item.id} className="flex-1">{t(item.day[0], item.day[1])}</SegmentedControlItem>)}
      </SegmentedControl>
    </WidgetCard>
  )
}

function WaterCard() {
  const { t, n } = useLanguage()
  const [glasses, setGlasses] = React.useState(5)
  const goal = 8
  const title = t("Water today", "الماء اليوم")
  return (
    <WidgetCard title={title}>
      <Heading
        icon={WaterDropIcon} hue="sky" title={title} note={t("Tap a glass as you finish it", "انقر على الكوب بعد شربه")}
        aside={<RollingCount className="bh-text-body-md-semibold" aria-label={t(`${glasses} of ${goal} glasses`, `${n(glasses)} من ${n(goal)} أكواب`)} value={`${n(glasses)}/${n(goal)}`} />}
      />
      <div className="flex justify-between">
        {Array.from({ length: goal }, (_, index) => {
          const full = index < glasses
          return (
            <Button
              key={index} size="icon-sm" variant="ghost" aria-pressed={full} aria-label={t(`Glass ${index + 1}`, `الكوب ${n(index + 1)}`)}
              onClick={() => setGlasses(full && index === glasses - 1 ? index : index + 1)}
            >
              {full ? <WaterDropFilledIcon aria-hidden className="text-[var(--bh-content-accent-sky-default)]" /> : <WaterDropIcon aria-hidden className="text-[var(--bh-content-disabled)]" />}
            </Button>
          )
        })}
      </div>
    </WidgetCard>
  )
}

function SavingsCard() {
  const { t, n, egp, locale } = useLanguage()
  const [monthly, setMonthly] = React.useState(1000)
  const goal = 12000
  const saved = 7200
  const months = Math.ceil((goal - saved) / monthly)
  const month = new Intl.DateTimeFormat(locale, { month: "long" }).format(new Date(2026, 11 + months, 1))
  const title = t("A week in Ras El Bar", "أسبوع في رأس البر")
  return (
    <WidgetCard title={title}>
      <Heading title={title} note={t("Shared savings", "ادخار مشترك")} aside={
        <AvatarGroup aria-label={t("Saving together", "يدّخرون معًا")}>
          {["Salma Nabil", "Malek Adel"].map((name) => {
            const person = castMember(name)!
            return <Avatar key={name} size="sm"><AvatarImage src={person.portrait} alt={t(person.name, person.nameAr)} /><AvatarFallback>{name[0]}</AvatarFallback></Avatar>
          })}
        </AvatarGroup>
      } />
      <div className="grid gap-[var(--bh-space-md-8)]">
        <BigNumber>{egp(saved)}</BigNumber>
        <Progress value={saved} max={goal} size="sm" labelPosition="none" aria-label={t("Saved so far", "المدّخر حتى الآن")} />
        <span className={muted}>{t(`of ${egp(goal)}`, `من ${egp(goal)}`)}</span>
      </div>
      <div className="grid gap-[var(--bh-space-md-8)]">
        <div className="bh-text-body-sm-medium flex justify-between"><span>{t("Each month", "كل شهر")}</span><span className="tabular-nums">{egp(monthly)}</span></div>
        <Slider className="data-[orientation=horizontal]:w-full" min={400} max={2400} step={200} value={[monthly]} onValueChange={([value]) => setMonthly(value)} aria-label={t("Monthly saving", "الادخار الشهري")} ariaLabels={[t("Monthly saving", "الادخار الشهري")]} />
        <span className={muted} aria-live="polite">{t(`You get there in ${month}, ${months} months from now.`, `ستصل إلى هدفك في ${month}، بعد ${n(months)} أشهر.`)}</span>
      </div>
    </WidgetCard>
  )
}

function PickupCard() {
  const { t, n, dir } = useLanguage()
  const { copied, copy } = useCopy()
  const title = t("Your parcel is in locker 12", "طردك في الخزانة ١٢")
  const code = [4, 8, 2, 1]
  return (
    <BoardCard aria-label={title} dir={dir} data-board-card className="gap-[var(--bh-space-4xl-20)] bg-[var(--bh-interactive-brand-default)] p-[var(--bh-space-4xl-20)] text-[var(--bh-content-on-brand)]">
      <div>
        <h3 className="bh-text-heading-xs-semibold">{title}</h3>
        <p className="bh-text-body-sm-regular">{t("Banha station, until Friday 9 pm", "محطة بنها، حتى الجمعة ٩ مساءً")}</p>
      </div>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <strong dir="ltr" className="bh-text-heading-3xl-medium tracking-[0.12em] tabular-nums">{code.map(n).join("")}</strong>
        <Button size="sm" variant="white" onClick={() => copy(code.join(""))}>
          {copied ? <CheckIcon aria-hidden data-icon="inline-start" /> : <ContentCopyIcon aria-hidden data-icon="inline-start" />}
          {copied ? t("Copied", "تم النسخ") : t("Copy code", "انسخ الرمز")}
        </Button>
      </div>
    </BoardCard>
  )
}

function PlantCard() {
  const { t, n } = useLanguage()
  const [watered, setWatered] = React.useState(false)
  const title = t("Basil on the balcony", "ريحان الشرفة")
  const level = watered ? 92 : 24
  return (
    <WidgetCard title={title} media={<Picture src={leavesArt} />}>
      <Heading title={title} aside={<Badge type="dot" color={watered ? "green" : "amber"}>{watered ? t("Happy", "منتعش") : t("Thirsty", "عطشان")}</Badge>} />
      <Progress value={level} tone={watered ? "sky" : "amber"} label={t("Soil moisture", "رطوبة التربة")} indicator={`${n(level)}%`} getValueLabel={(value) => `${n(value)}%`} />
      <Button variant={watered ? "outline" : "default"} onClick={() => setWatered(!watered)}>
        {watered ? <RestartAltIcon aria-hidden data-icon="inline-start" /> : <WaterDropIcon aria-hidden data-icon="inline-start" />}
        {watered ? t("Undo", "تراجع") : t("I watered it", "سقيته")}
      </Button>
    </WidgetCard>
  )
}

function LampCard() {
  const { t, n } = useLanguage()
  const [on, setOn] = React.useState(true)
  const [tone, setTone] = React.useState("warm")
  const title = t("Reading lamp", "مصباح القراءة")
  return (
    <WidgetCard title={title}>
      <Heading
        icon={LightbulbIcon} hue="golden" title={title} note={on ? t("On since sunset", "مضاء منذ الغروب") : t("Off", "مطفأ")}
        aside={<Toggle checked={on} onCheckedChange={setOn} aria-label={title} />}
      />
      <Scrubber
        className="w-full" label={t("Brightness", "السطوع")} defaultValue={60} disabled={!on} editableValue={false}
        formatValue={(value) => `${n(Math.round(value))}%`}
      />
      <SegmentedControl aria-label={t("Light color", "لون الضوء")} density="compact" className="w-full" disabled={!on} value={tone} onValueChange={(value) => { if (typeof value === "string" && value) setTone(value) }}>
        <SegmentedControlItem value="warm" className="flex-1">{t("Warm", "دافئ")}</SegmentedControlItem>
        <SegmentedControlItem value="day" className="flex-1">{t("Daylight", "نهاري")}</SegmentedControlItem>
        <SegmentedControlItem value="cool" className="flex-1">{t("Cool", "بارد")}</SegmentedControlItem>
      </SegmentedControl>
    </WidgetCard>
  )
}

const moods = [
  { id: "sad", icon: SentimentDissatisfiedIcon, name: ["Rough", "صعب"], reply: ["Be kind to yourself tonight.", "كن لطيفًا مع نفسك الليلة."] },
  { id: "low", icon: SentimentDissatisfiedIcon, name: ["Low", "متعب"], reply: ["A short walk might help.", "قد تفيدك نزهة قصيرة."] },
  { id: "ok", icon: SentimentNeutralIcon, name: ["Okay", "عادي"], reply: ["Okay is fine too.", "العادي جيد أيضًا."] },
  { id: "good", icon: SentimentSatisfiedIcon, name: ["Good", "جيد"], reply: ["That’s three good days in a row.", "هذا ثالث يوم جيد على التوالي."] },
  { id: "great", icon: SentimentVerySatisfiedIcon, name: ["Great", "رائع"], reply: ["Write down what made it great.", "اكتب ما جعله رائعًا."] },
] as const

function MoodCard() {
  const { t } = useLanguage()
  const [mood, setMood] = React.useState("good")
  const title = t("How was today?", "كيف كان يومك؟")
  const chosen = moods.find((item) => item.id === mood)
  return (
    <WidgetCard title={title} className="items-center text-center">
      <h3 className="bh-text-heading-xs-semibold text-[var(--bh-content-default)]">{title}</h3>
      <ToggleGroup aria-label={title} value={mood} onValueChange={(value) => { if (typeof value === "string" && value) setMood(value) }}>
        {moods.map(({ id, icon: Icon, name }) => <ToggleGroupItem key={id} value={id} aria-label={t(name[0], name[1])}><Icon aria-hidden /></ToggleGroupItem>)}
      </ToggleGroup>
      <p className={muted} aria-live="polite">{chosen && t(chosen.reply[0], chosen.reply[1])}</p>
    </WidgetCard>
  )
}

const today = new Date(2026, 11, 23)
const daysOut = [new Date(2026, 11, 25), new Date(2026, 11, 29)]

function CalendarCard() {
  const { t, dir, locale } = useLanguage()
  return (
    // The calendar already has its own surface, so it needs no card around it.
    <section aria-label={t("Calendar", "التقويم")} dir={dir} data-board-card>
      <Calendar className="[--bh-date-surface-width-calendar:100%]" dir={dir} locale={locale} today={today} defaultValue={daysOut[0]} events={daysOut} />
    </section>
  )
}

const storage: { icon: typeof ImageIcon; name: [string, string]; size: number; tone: ProgressTone }[] = [
  { icon: ImageIcon, name: ["Photos", "الصور"], size: 38, tone: "purple" },
  { icon: MovieIcon, name: ["Videos", "الفيديو"], size: 24, tone: "amber" },
  { icon: MusicNoteIcon, name: ["Music", "الموسيقى"], size: 9, tone: "sky" },
]

function StorageCard() {
  const { t, n } = useLanguage()
  const title = t("Phone storage", "مساحة الهاتف")
  const gigabytes = (value: number) => t(`${value} GB`, `${n(value)} ج.ب`)
  return (
    <WidgetCard title={title}>
      <Heading title={title} />
      <div className="flex items-baseline gap-2"><BigNumber>{gigabytes(57)}</BigNumber><span className={muted}>{t("free of 128", `متاحة من ${n(128)}`)}</span></div>
      <ul className="grid gap-[var(--bh-space-3xl-16)]">
        {storage.map(({ icon: Icon, name, size, tone }) => (
          <li key={name[0]} className="grid gap-[var(--bh-space-md-8)]">
            <div className="bh-text-body-sm-regular flex items-center gap-2">
              <Icon aria-hidden className="size-5 text-[var(--bh-content-subtle)]" />
              <span className="flex-1">{t(name[0], name[1])}</span>
              <span className="text-[var(--bh-content-muted)] tabular-nums">{gigabytes(size)}</span>
            </div>
            <Progress value={size} max={57} size="sm" tone={tone} labelPosition="none" aria-label={t(name[0], name[1])} getValueLabel={gigabytes} />
          </li>
        ))}
      </ul>
    </WidgetCard>
  )
}

function ChatCard() {
  const { t } = useLanguage()
  const [draft, setDraft] = React.useState("")
  const [replies, setReplies] = React.useState<string[]>([])
  const farida = castMember("Farida Mostafa")!
  const title = t("Chat with Farida", "محادثة مع فريدة")
  return (
    <WidgetCard title={title}>
      <div role="log" aria-label={title} className="grid max-h-56 gap-[var(--bh-space-xl-12)] overflow-y-auto">
        <ChatMessage avatar={<Avatar size="sm"><AvatarImage src={farida.portrait} alt="" /><AvatarFallback>F</AvatarFallback></Avatar>}>
          <ChatBubble>{t("I made too much koshary again.", "طبخت كشري أكثر من اللازم مرة أخرى.")}</ChatBubble>
          <ChatBubble>{t("Want some?", "تحب تاخد منه؟")}</ChatBubble>
        </ChatMessage>
        {replies.map((reply, index) => <ChatMessage key={index} from="sent"><ChatBubble>{reply}</ChatBubble></ChatMessage>)}
      </div>
      <form className="flex gap-2" onSubmit={(event) => {
        event.preventDefault()
        if (!draft.trim()) return
        setReplies([...replies, draft.trim()])
        setDraft("")
      }}>
        <Input className="min-w-0 flex-1" hasLabel={false} aria-label={t("Reply", "الرد")} placeholder={t("Always", "طبعًا")} value={draft} onChange={(event) => setDraft(event.target.value)} />
        <Button type="submit" size="icon-md" aria-label={t("Send", "إرسال")}><SendIcon aria-hidden data-rtl-flip="true" /></Button>
      </form>
    </WidgetCard>
  )
}

function MatchCard() {
  const { t, n } = useLanguage()
  const teams = [["Banha", "بنها", 2], ["Tanta", "طنطا", 1]] as const
  const title = t("Banha against Tanta", "بنها ضد طنطا")
  return (
    <WidgetCard title={title}>
      <div className="flex items-center justify-between">
        <span className={muted}>{t("Delta Cup, semi-final", "كأس الدلتا، نصف النهائي")}</span>
        <Badge type="dot" color="danger">{t("67’", `${n(67)}’`)}</Badge>
      </div>
      <div className="grid gap-[var(--bh-space-md-8)]">
        {teams.map(([en, ar, goals], index) => (
          <div key={en} className="flex items-center justify-between">
            <span className={index ? "bh-text-body-lg-regular text-[var(--bh-content-muted)]" : "bh-text-body-lg-semibold"}>{t(en, ar)}</span>
            <span className={cn("bh-text-heading-lg-semibold tabular-nums", index && "text-[var(--bh-content-muted)]")}>{n(goals)}</span>
          </div>
        ))}
      </div>
      <Progress value={58} size="sm" label={t("Banha has the ball", "استحواذ بنها")} indicator={`${n(58)}%`} getValueLabel={(value) => `${n(value)}%`} />
    </WidgetCard>
  )
}

function BookCard() {
  const { t, n } = useLanguage()
  const [page, setPage] = React.useState(142)
  const pages = 236
  const title = t("The Road to Siwa", "الطريق إلى سيوة")
  const done = page === pages
  const place = t(`${page} of ${pages}`, `${n(page)} من ${n(pages)}`)
  return (
    <WidgetCard title={title}>
      <div className="flex gap-[var(--bh-space-3xl-16)]">
        <img src={bookArt} alt="" className="h-28 w-20 shrink-0 rounded-[var(--bh-radius-md-6)] object-cover shadow-[var(--elevation-03)]" />
        <div className="flex min-w-0 flex-1 flex-col">
          <h3 className="bh-text-heading-xs-semibold text-[var(--bh-content-default)]">{title}</h3>
          <p className={muted}>{t("Nour Hany", "نور هاني")}</p>
          <Button className="mt-auto self-start" size="sm" variant="soft" onClick={() => setPage(done ? 142 : Math.min(pages, page + 10))}>
            {done ? t("Read it again", "اقرأه من جديد") : t("Read 10 pages", "قرأت ١٠ صفحات")}
          </Button>
        </div>
      </div>
      <Progress
        value={page} max={pages} size="sm" label={done ? t("Finished", "انتهيت منه") : t("Your place", "وصلت إلى")}
        indicator={place} getValueLabel={() => place}
      />
    </WidgetCard>
  )
}

const brew = 180

function TeaCard() {
  const { t, n } = useLanguage()
  const [left, setLeft] = React.useState(brew)
  const [running, setRunning] = React.useState(false)
  const ready = left === 0
  const active = running && !ready
  React.useEffect(() => {
    if (!active) return
    const timer = window.setInterval(() => setLeft((value) => Math.max(0, value - 1)), 1000)
    return () => window.clearInterval(timer)
  }, [active])
  const title = t("Mint tea", "شاي بالنعناع")
  const digits = (value: number) => n(value).padStart(2, n(0))
  return (
    <WidgetCard title={title}>
      <Heading icon={CoffeeIcon} hue="green" title={title} note={ready ? t("Ready to pour", "جاهز للصب") : t("Steep for three minutes", "انقعه ثلاث دقائق")} />
      <div className="flex items-center justify-between gap-3">
        <span dir="ltr" role="timer" className="bh-text-heading-2xl-medium text-[var(--bh-content-default)] tabular-nums">{digits(Math.floor(left / 60))}:{digits(left % 60)}</span>
        <div className="flex gap-2">
          <Button size="icon-md" variant="ghost" disabled={left === brew} aria-label={t("Start over", "ابدأ من جديد")} onClick={() => { setLeft(brew); setRunning(false) }}><RestartAltIcon aria-hidden /></Button>
          <Button size="icon-md" disabled={ready} aria-label={active ? t("Pause", "إيقاف مؤقت") : t("Start", "ابدأ")} onClick={() => setRunning(!running)}>
            {active ? <PauseIcon aria-hidden /> : <PlayArrowIcon aria-hidden />}
          </Button>
        </div>
      </div>
      <Progress value={brew - left} max={brew} size="sm" tone="green" labelPosition="none" aria-label={t("Steeping", "النقع")} />
    </WidgetCard>
  )
}

function MarketCard() {
  const { t } = useLanguage()
  const [reminded, setReminded] = React.useState(false)
  const title = t("Friday flower market", "سوق الزهور يوم الجمعة")
  return (
    <WidgetCard title={title} media={<Picture src={gardenArt}><Badge color="neutral" badgeStyle="solid">{t("Free entry", "دخول مجاني")}</Badge></Picture>}>
      <Heading title={title} note={t("On the corniche, from 8 until the last bunch", "على الكورنيش، من الثامنة حتى آخر باقة")} />
      <Button variant={reminded ? "soft" : "secondary"} aria-pressed={reminded} onClick={() => setReminded(!reminded)}>
        {reminded && <CheckIcon aria-hidden data-icon="inline-start" />}
        {reminded ? t("Reminder set", "تم ضبط التذكير") : t("Remind me", "ذكّرني")}
      </Button>
    </WidgetCard>
  )
}

const sleep = [6.1, 6.8, 6.4, 7.2, 6.9, 7.6, 7.4]

function SleepCard() {
  const { t, n } = useLanguage()
  const title = t("Sleep", "النوم")
  return (
    <WidgetCard title={title}>
      <Heading icon={DarkModeIcon} hue="aqua" title={title} note={t("Last night", "الليلة الماضية")} />
      <div className="flex items-end justify-between gap-4">
        <div className="grid gap-[var(--bh-space-xs-4)]">
          <BigNumber>{t("7h 24m", `${n(7)}س ${n(24)}د`)}</BigNumber>
          <span className={muted}>{t("48 min over your average", `أكثر من متوسطك بـ${n(48)} دقيقة`)}</span>
        </div>
        <Sparkline data={sleep} color="aqua" area width={88} height={40} label={t("Sleep over seven nights, rising from 6 to 7 hours", "النوم خلال سبع ليالٍ، من ٦ إلى ٧ ساعات")} className="shrink-0" />
      </div>
    </WidgetCard>
  )
}

const basket = [["Tomatoes", "طماطم"], ["Baladi bread", "عيش بلدي"], ["White cheese", "جبنة بيضاء"], ["Coffee", "بن"]] as const

function BasketCard() {
  const { t, n } = useLanguage()
  const [bought, setBought] = React.useState<string[]>(["Baladi bread"])
  const left = basket.length - bought.length
  const title = t("Shopping list", "قائمة التسوق")
  return (
    <WidgetCard title={title}>
      <Heading icon={BasketIcon} hue="green" title={title} note={<span aria-live="polite">{left ? t(`${left} left to buy`, `تبقّى ${n(left)}`) : t("All done", "اكتملت")}</span>} />
      <div className="grid gap-[var(--bh-space-xl-12)]">
        {basket.map(([en, ar]) => (
          <CheckboxField
            key={en} label={<span className={bought.includes(en) ? "text-[var(--bh-content-muted)] line-through" : ""}>{t(en, ar)}</span>} checked={bought.includes(en)}
            onCheckedChange={(checked) => setBought((items) => checked === true ? [...items, en] : items.filter((item) => item !== en))}
          />
        ))}
      </div>
    </WidgetCard>
  )
}

// Seven days a week, sixteen weeks, busier toward the end.
const runs = Array.from({ length: 16 * 7 }, (_, index) => {
  const week = Math.floor(index / 7)
  const rest = (index * 5 + week * 3) % 7 > 1 + week / 4
  return { id: String(index), level: (rest ? 0 : 1 + ((index * 3 + week) % 4)) as ActivityHeatmapLevel }
})

function RunningCard() {
  const { t, n, dir } = useLanguage()
  const title = t("Morning runs", "جري الصباح")
  return (
    <WidgetCard title={title}>
      <Heading icon={RunningIcon} hue="purple" title={title} note={t("Last 16 weeks", `آخر ${n(16)} أسبوعًا`)} />
      <ActivityHeatmap
        dir={dir} items={runs} ariaLabel={t("Runs over the last 16 weeks, more often in recent weeks", "الجري خلال آخر ١٦ أسبوعًا، وتزداد مراته في الأسابيع الأخيرة")}
        style={{ "--activity-heatmap-cell-size": "14px", "--activity-heatmap-gap": "3px", "--activity-heatmap-level-0": "var(--bh-bg-neutral-subtle)" } as React.CSSProperties}
      />
    </WidgetCard>
  )
}

const cards = [
  WeatherCard, JamCard, WaterCard, SavingsCard, TeaCard, StorageCard,
  PickupCard, MoodCard, PlantCard, LampCard, ChatCard, SleepCard,
  MarketCard, MatchCard, BasketCard, BookCard, CalendarCard, RunningCard,
]

export const CardsSection = React.memo(function CardsSection() {
  return (
    <BoardSection id="cards" title="Cards and widgets" description="Eighteen small moments from an ordinary week. Every one works, so press, drag and type.">
      <div className="columns-1 gap-[var(--bh-space-5xl-24)] md:columns-2 xl:columns-3">
        {cards.map((Widget, index) => (
          <div key={index} className="mb-[var(--bh-space-5xl-24)] break-inside-avoid pt-px pb-1"><Widget /></div>
        ))}
      </div>
    </BoardSection>
  )
})
