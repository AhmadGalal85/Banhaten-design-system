import * as React from "react"
import {
  Bookmark as BookmarkIcon,
  BookmarkAdded as BookmarkAddedIcon,
  Call as CallIcon,
  Check as CheckIcon,
  Download as DownloadIcon,
  Draw as DrawIcon,
  Favorite as FavoriteIcon,
  LocalShipping as LocalShippingIcon,
  Map as MapIcon,
  Pause as PauseIcon,
  PlayArrow as PlayArrowIcon,
  SkipNext as SkipNextIcon,
  Tv as TvIcon,
  Videocam as VideocamIcon,
} from "@nine-thirty-five/material-symbols-react/rounded/500"

import { AttributeItem, AttributeList } from "@/components/ui/attribute"
import { Avatar, AvatarFallback, AvatarGroup, AvatarGroupCount, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardActions, CardMedia, CardSurface } from "@/components/ui/card"
import { Item, ItemActions, ItemContent, ItemDescription, ItemGroup, ItemMedia, ItemTitle } from "@/components/ui/item"
import { Progress } from "@/components/ui/progress"
import { SegmentedControl, SegmentedControlItem } from "@/components/ui/segmented-control"
import { Scrubber } from "@/components/ui/slider"
import { Tag } from "@/components/ui/tag"
import { cn } from "@/lib/utils"
import { cast, castPortrait } from "../lib/portraits"
import { useLanguage } from "./widget"

const image = (name: string) => new URL(`../assets/images/${name}.jpg`, import.meta.url).href
const companyLogo = new URL("../../../Logo/Banhaten logo.png", import.meta.url).href

/**
 * The open composition of the library Card: CardSurface, then CardMedia, then a
 * body with the Card's own 24px inset and 24px rhythm.
 */
function ShowcaseCard({ title, media, children, className }: { title: string; media?: React.ReactNode; children: React.ReactNode; className?: string }) {
  const { dir } = useLanguage()
  return (
    <CardSurface aria-label={title} dir={dir} className={cn("w-full max-w-none flex-col", className)}>
      {media}
      <div className="flex min-w-0 flex-col gap-[var(--bh-space-5xl-24)] p-[var(--bh-card-desktop-content-padding)]">
        {children}
      </div>
    </CardSurface>
  )
}

/** The library Card's title and subtitle type: heading sm and a subtle line under it. */
function CardHeading({ title, subtitle }: { title: string; subtitle?: React.ReactNode }) {
  return (
    <div className="grid min-w-0 gap-[var(--bh-space-xxs-2)]">
      <h3 className="bh-text-heading-sm-semibold min-w-0 break-words text-[var(--bh-content-default)]">{title}</h3>
      {subtitle ? <p className="bh-text-body-md-regular text-[var(--bh-content-subtle)]">{subtitle}</p> : null}
    </div>
  )
}

/** CardMedia with a badge pinned to its top corner. */
function MediaWithBadge({ src, badge, tall }: { src: string; badge?: React.ReactNode; tall?: boolean }) {
  return (
    <CardMedia className={cn("w-full", tall ? "h-[var(--bh-space-15xl-224)]" : "h-[var(--bh-space-14xl-192)]")}>
      <img alt="" src={src} className="absolute inset-0 size-full object-cover" />
      {badge ? <div className="absolute start-[var(--bh-space-3xl-16)] top-[var(--bh-space-3xl-16)]">{badge}</div> : null}
    </CardMedia>
  )
}

function person(name: string) {
  return cast.find((member) => member.name === name)!
}

export function TripCard() {
  const { t, n } = useLanguage()
  const [going, setGoing] = React.useState(false)
  const faces = ["Menna Hassan", "Malek Adel", "Laila Mansour", "Wesam Tarek", "Salma Nabil"]
  const title = t("Team day at Al-Qanater", "يوم الفريق في القناطر")

  return (
    <ShowcaseCard
      title={title}
      media={<MediaWithBadge src={image("art-13")} tall badge={<Badge color="neutral" badgeStyle="solid">{t("In 12 days", "بعد ١٢ يوماً")}</Badge>} />}
    >
      <CardHeading title={title} subtitle={t("Thursday 9 December · Whole company", "الخميس ٩ ديسمبر · كل الشركة")} />
      <AttributeList>
        <AttributeItem label={t("Bus leaves", "يتحرك الباص")}>{t("8:00 from Banha station", "٨:٠٠ من محطة بنها")}</AttributeItem>
        <AttributeItem label={t("Back by", "العودة")}>{t("6:00 pm", "٦:٠٠ مساءً")}</AttributeItem>
        <AttributeItem label={t("Bring", "أحضِر")}>{t("Comfy shoes and a hat", "حذاءً مريحاً وقبعة")}</AttributeItem>
      </AttributeList>
      <div className="flex items-center gap-[var(--bh-space-xl-12)]">
        <AvatarGroup aria-label={t("People going", "المشاركون")}>
          {faces.map((name) => (
            <Avatar key={name} size="md"><AvatarImage src={castPortrait(name)} alt="" /><AvatarFallback>{name[0]}</AvatarFallback></Avatar>
          ))}
          <AvatarGroupCount size="md">{`+${n(13)}`}</AvatarGroupCount>
        </AvatarGroup>
        <span className="bh-text-body-sm-regular text-[var(--bh-content-muted)]">{t(`${n(18 + Number(going))} going`, `${n(18 + Number(going))} مشاركاً`)}</span>
      </div>
      <CardActions
        primaryLabel={going ? <><CheckIcon aria-hidden="true" data-icon="inline-start" />{t("You're going", "ستشارك")}</> : t("I'm going", "سأشارك")}
        primaryProps={{ variant: going ? "outline" : "default", "aria-pressed": going, onClick: () => setGoing(!going) }}
        secondaryLabel={t("Not this time", "ليس هذه المرة")}
        secondaryProps={{ onClick: () => setGoing(false) }}
      />
    </ShowcaseCard>
  )
}

export function JobCard() {
  const { t } = useLanguage()
  const [saved, setSaved] = React.useState(false)
  const recruiter = person("Laila Mansour")
  const title = t("Product designer", "مصمم منتجات")

  return (
    <ShowcaseCard title={title}>
      <div className="flex items-start justify-between gap-[var(--bh-space-xl-12)]">
        <Avatar size="xl"><AvatarImage src={companyLogo} alt="" /><AvatarFallback>AL</AvatarFallback></Avatar>
        <Badge color="green" badgeStyle="light" type="dot">{t("New", "جديد")}</Badge>
      </div>
      <CardHeading title={title} subtitle={t("Atrib Labs · Hybrid, Banha office", "أتريب لابز · هجين، مكتب بنها")} />
      <ul className="flex flex-wrap gap-[var(--bh-space-sm-6)]" aria-label={t("Skills", "المهارات")}>
        {[["Figma", "فيجما"], ["Arabic interfaces", "واجهات عربية"], ["Design systems", "أنظمة التصميم"]].map(([en, ar]) => (
          <li key={en}><Tag size="xs">{t(en, ar)}</Tag></li>
        ))}
      </ul>
      <AttributeList>
        <AttributeItem label={t("Salary", "الراتب")}>{t("EGP 45,000–60,000 a month", "٤٥٬٠٠٠–٦٠٬٠٠٠ ج.م شهرياً")}</AttributeItem>
        <AttributeItem label={t("Team", "الفريق")}>{t("Design · 6 people", "التصميم · ٦ أشخاص")}</AttributeItem>
        <AttributeItem label={t("Apply by", "آخر موعد")}>{t("15 December", "١٥ ديسمبر")}</AttributeItem>
      </AttributeList>
      <ItemGroup variant="plain" size="sm">
        <Item variant="muted">
          <ItemMedia variant="avatar"><img src={recruiter.portrait} alt="" /></ItemMedia>
          <ItemContent>
            <ItemTitle>{t(recruiter.name, recruiter.nameAr)}</ItemTitle>
            <ItemDescription>{t("Answers within a day", "ترد خلال يوم")}</ItemDescription>
          </ItemContent>
        </Item>
      </ItemGroup>
      <CardActions
        primaryLabel={t("Apply now", "قدّم الآن")}
        secondaryLabel={saved ? <><BookmarkAddedIcon aria-hidden="true" data-icon="inline-start" />{t("Saved", "محفوظة")}</> : <><BookmarkIcon aria-hidden="true" data-icon="inline-start" />{t("Save", "احفظ")}</>}
        secondaryProps={{ "aria-pressed": saved, onClick: () => setSaved(!saved) }}
      />
    </ShowcaseCard>
  )
}

export function CourseCard() {
  const { t, n } = useLanguage()
  const title = t("Writing for Arabic screens", "الكتابة لواجهات عربية")
  return (
    <ShowcaseCard
      title={title}
      media={<MediaWithBadge src={image("art-10")} badge={<Badge color="neutral" badgeStyle="solid">{t("Beginner", "للمبتدئين")}</Badge>} />}
    >
      <CardHeading title={title} subtitle={t("10 short lessons · with Zeina", "١٠ دروس قصيرة · مع زينة")} />
      <Progress
        value={6}
        max={10}
        label={t("Your progress", "تقدمك")}
        indicator={t("6 of 10 lessons", `${n(6)} من ${n(10)} دروس`)}
        getValueLabel={(value) => t(`${value} of 10 lessons`, `${n(value)} من ${n(10)} دروس`)}
      />
      <AttributeList>
        <AttributeItem label={t("Next lesson", "الدرس التالي")}>{t("Short button labels", "عناوين أزرار قصيرة")}</AttributeItem>
        <AttributeItem label={t("Takes", "المدة")}>{t("12 minutes", "١٢ دقيقة")}</AttributeItem>
      </AttributeList>
      <CardActions
        primaryLabel={<><PlayArrowIcon aria-hidden="true" data-icon="inline-start" />{t("Continue", "تابِع")}</>}
        secondaryLabel={t("All lessons", "كل الدروس")}
      />
    </ShowcaseCard>
  )
}

export function TicketCard() {
  const { t, n, egp } = useLanguage()
  const [seats, setSeats] = React.useState("2")
  const title = t("Painting night: old Cairo", "ليلة رسم: القاهرة القديمة")
  return (
    <ShowcaseCard
      title={title}
      media={<MediaWithBadge src={image("art-01")} tall badge={<Badge color="amber" badgeStyle="solid">{t("Few seats left", "مقاعد قليلة متبقية")}</Badge>} />}
    >
      <CardHeading title={title} subtitle={t("Saturday 18 December · 7:00 pm", "السبت ١٨ ديسمبر · ٧:٠٠ مساءً")} />
      <AttributeList>
        <AttributeItem label={t("Where", "المكان")}>{t("City Bookshop, upstairs", "مكتبة المدينة، الطابق العلوي")}</AttributeItem>
        <AttributeItem label={t("Includes", "يشمل")}>{t("Canvas, paints and tea", "لوحة وألوان وشاي")}</AttributeItem>
        <AttributeItem label={t("Seats", "المقاعد")}>
          <SegmentedControl aria-label={t("Number of seats", "عدد المقاعد")} density="compact" value={seats} onValueChange={(value) => { if (typeof value === "string" && value) setSeats(value) }}>
            {["1", "2", "3", "4"].map((value) => <SegmentedControlItem key={value} value={value} className="tabular-nums">{n(Number(value))}</SegmentedControlItem>)}
          </SegmentedControl>
        </AttributeItem>
      </AttributeList>
      <CardActions primaryLabel={t(`Book ${seats} · ${egp(350 * Number(seats))}`, `احجز ${n(Number(seats))} · ${egp(350 * Number(seats))}`)} />
    </ShowcaseCard>
  )
}

export function LeaveRequestCard() {
  const { t } = useLanguage()
  const [decision, setDecision] = React.useState<"pending" | "approved" | "declined">("pending")
  const salma = person("Salma Nabil")
  const cover = person("Malek Adel")
  const title = t("Annual leave", "إجازة سنوية")
  const status = {
    pending: <Badge color="amber" badgeStyle="light" type="dot">{t("Pending", "قيد المراجعة")}</Badge>,
    approved: <Badge color="green" badgeStyle="light" type="dot">{t("Approved", "مقبولة")}</Badge>,
    declined: <Badge color="danger" badgeStyle="light" type="dot">{t("Declined", "مرفوضة")}</Badge>,
  }[decision]

  return (
    <ShowcaseCard title={title}>
      <ItemGroup variant="plain" size="md" className="-mx-[var(--bh-item-md-padding-x)]">
        <Item>
          <ItemMedia variant="avatar"><img src={salma.portrait} alt="" /></ItemMedia>
          <ItemContent>
            <ItemTitle>{t(salma.name, salma.nameAr)}</ItemTitle>
            <ItemDescription>{t(salma.role, "محللة بيانات")}</ItemDescription>
          </ItemContent>
          <ItemActions>{status}</ItemActions>
        </Item>
      </ItemGroup>
      <CardHeading title={title} subtitle={t("For her sister's wedding in Tanta", "لحضور زفاف أختها في طنطا")} />
      <AttributeList>
        <AttributeItem label={t("Dates", "التواريخ")}>{t("12–15 January", "١٢–١٥ يناير")}</AttributeItem>
        <AttributeItem label={t("Days", "الأيام")}>{t("4 working days", "٤ أيام عمل")}</AttributeItem>
        <AttributeItem label={t("Left after", "المتبقي بعدها")}>{t("17 days", "١٧ يوماً")}</AttributeItem>
        <AttributeItem label={t("Covering", "يغطيها")}>
          <span className="inline-flex min-w-0 items-center gap-[var(--bh-space-md-8)]">
            <Avatar size="xs"><AvatarImage src={cover.portrait} alt="" /><AvatarFallback>M</AvatarFallback></Avatar>
            {t(cover.name, cover.nameAr)}
          </span>
        </AttributeItem>
      </AttributeList>
      {decision === "pending" ? (
        <CardActions
          primaryLabel={t("Approve", "موافقة")}
          primaryProps={{ onClick: () => setDecision("approved") }}
          secondaryLabel={t("Decline", "رفض")}
          secondaryProps={{ variant: "soft-danger", onClick: () => setDecision("declined") }}
        />
      ) : (
        <CardActions secondaryLabel={t("Undo", "تراجع")} secondaryProps={{ onClick: () => setDecision("pending") }} />
      )}
    </ShowcaseCard>
  )
}

export function InvoiceCard() {
  const { t, egp, n } = useLanguage()
  const [paid, setPaid] = React.useState(false)
  const title = t("Swift Couriers", "سويفت للتوصيل")
  return (
    <ShowcaseCard title={title}>
      <ItemGroup variant="plain" size="md" className="-mx-[var(--bh-item-md-padding-x)]">
        <Item>
          <ItemMedia variant="tile"><LocalShippingIcon /></ItemMedia>
          <ItemContent>
            <ItemTitle>{title}</ItemTitle>
            <ItemDescription>{t("Invoice INV-2041", "فاتورة INV-2041")}</ItemDescription>
          </ItemContent>
          <ItemActions>
            {paid
              ? <Badge color="green" badgeStyle="light" type="dot">{t("Paid", "مدفوعة")}</Badge>
              : <Badge color="amber" badgeStyle="light" type="dot">{t("Due in 3 days", "تستحق بعد ٣ أيام")}</Badge>}
          </ItemActions>
        </Item>
      </ItemGroup>
      <div className="grid gap-[var(--bh-space-xxs-2)]">
        <strong className="bh-text-heading-lg-semibold tabular-nums text-[var(--bh-content-default)]">{egp(12480)}</strong>
        <span className="bh-text-body-sm-regular text-[var(--bh-content-muted)]">{t(`For ${n(46)} deliveries in November`, `مقابل ${n(46)} توصيلة في نوفمبر`)}</span>
      </div>
      <AttributeList layout="end">
        <AttributeItem label={t("Issued", "تاريخ الإصدار")}>{t("1 December", "١ ديسمبر")}</AttributeItem>
        <AttributeItem label={t("Due", "الاستحقاق")}>{t("10 December", "١٠ ديسمبر")}</AttributeItem>
        <AttributeItem label={t("Pay by", "طريقة الدفع")}>{t("Bank transfer", "تحويل بنكي")}</AttributeItem>
      </AttributeList>
      <CardActions
        primaryLabel={paid ? <><CheckIcon aria-hidden="true" data-icon="inline-start" />{t("Paid", "تم الدفع")}</> : t("Pay now", "ادفع الآن")}
        primaryProps={{ variant: paid ? "outline" : "default", "aria-pressed": paid, onClick: () => setPaid(!paid) }}
        secondaryLabel={<><DownloadIcon aria-hidden="true" data-icon="inline-start" />PDF</>}
      />
    </ShowcaseCard>
  )
}

export function RoomCard() {
  const { t } = useLanguage()
  const times = ["10:30", "11:00", "13:30", "15:00"]
  const [time, setTime] = React.useState(times[0])
  const [booked, setBooked] = React.useState<string | null>(null)
  const title = t("Garden room", "غرفة الحديقة")
  return (
    <ShowcaseCard
      title={title}
      media={<MediaWithBadge src={image("nature-12")} badge={<Badge color="green" badgeStyle="solid" type="dot">{t("Free now", "متاحة الآن")}</Badge>} />}
    >
      <CardHeading title={title} subtitle={t("Second floor · Seats 8", "الطابق الثاني · ٨ مقاعد")} />
      <ul className="flex flex-wrap gap-[var(--bh-space-sm-6)]" aria-label={t("In the room", "في الغرفة")}>
        <li><Tag size="xs" type="icon" icon={<TvIcon aria-hidden="true" />}>{t("Screen", "شاشة")}</Tag></li>
        <li><Tag size="xs" type="icon" icon={<VideocamIcon aria-hidden="true" />}>{t("Camera", "كاميرا")}</Tag></li>
        <li><Tag size="xs" type="icon" icon={<DrawIcon aria-hidden="true" />}>{t("Whiteboard", "سبورة")}</Tag></li>
      </ul>
      <SegmentedControl aria-label={t("Start time", "وقت البدء")} density="compact" className="w-full" value={time} onValueChange={(value) => { if (typeof value === "string" && value) { setTime(value); setBooked(null) } }}>
        {times.map((value) => <SegmentedControlItem key={value} value={value} className="flex-1 tabular-nums">{value}</SegmentedControlItem>)}
      </SegmentedControl>
      <CardActions
        primaryLabel={booked === time ? <><CheckIcon aria-hidden="true" data-icon="inline-start" />{t(`Booked for ${time}`, `محجوزة ${time}`)}</> : t(`Book for ${time}`, `احجز ${time}`)}
        primaryProps={{ variant: booked === time ? "outline" : "default", onClick: () => setBooked(booked === time ? null : time) }}
      />
    </ShowcaseCard>
  )
}

export function FarmCard() {
  const { t, dir } = useLanguage()
  // The stock library Card, used as is.
  return (
    <Card
      dir={dir}
      className="w-full max-w-none"
      imageSrc={image("art-18")}
      title={t("Weekend at the farm", "عطلة في المزرعة")}
      subtitle={t("Green Farms · 40 minutes away", "المزارع الخضراء · على بعد ٤٠ دقيقة")}
      description={t("Pick strawberries, feed the goats and have lunch under the trees.", "اقطف الفراولة وأطعم الماعز وتناول الغداء تحت الأشجار.")}
      primaryActionLabel={t("Reserve", "احجز")}
      secondaryActionLabel={t("Share", "شارك")}
    />
  )
}

export function PodcastCard() {
  const { t, n } = useLanguage()
  const [playing, setPlaying] = React.useState(false)
  const [liked, setLiked] = React.useState(false)
  const [position, setPosition] = React.useState(760)
  const host = person("Ahmed Galal")
  const clock = (seconds: number) => {
    const text = `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, "0")}`
    return t(text, text.replace(/\d/g, (digit) => n(Number(digit))))
  }
  const title = t("Design in Arabic, episode 12", "التصميم بالعربية، الحلقة ١٢")

  return (
    <ShowcaseCard
      title={title}
      media={<MediaWithBadge src={image("art-19")} badge={<Badge color="neutral" badgeStyle="solid">{t("New episode", "حلقة جديدة")}</Badge>} />}
    >
      <CardHeading title={title} subtitle={t("Why numbers still read left to right", "لماذا تُقرأ الأرقام من اليسار لليمين")} />
      <ItemGroup variant="plain" size="sm" className="-mx-[var(--bh-item-sm-padding-x)]">
        <Item>
          <ItemMedia variant="avatar"><img src={host.portrait} alt="" /></ItemMedia>
          <ItemContent>
            <ItemTitle>{t(host.name, host.nameAr)}</ItemTitle>
            <ItemDescription>{t("Host · 32 minutes", "المقدم · ٣٢ دقيقة")}</ItemDescription>
          </ItemContent>
        </Item>
      </ItemGroup>
      <Scrubber
        aria-label={t("Playback position", "موضع التشغيل")}
        label={clock(position)}
        max={1920}
        value={position}
        onValueChange={setPosition}
        editableValue={false}
        className="w-full"
        formatValue={(value, _min, max) => `-${clock(max - value)}`}
        ariaValueText={(value) => clock(value)}
      />
      <div className="flex items-center justify-center gap-[var(--bh-space-xl-12)]">
        <Button variant="ghost" size="icon-lg" aria-label={liked ? t("Remove from favourites", "إزالة من المفضلة") : t("Add to favourites", "أضف إلى المفضلة")} aria-pressed={liked} onClick={() => setLiked(!liked)} className={liked ? "text-[var(--bh-content-brand-default)]" : undefined}>
          <FavoriteIcon aria-hidden="true" />
        </Button>
        <Button size="icon-xl" shape="pill" aria-label={playing ? t("Pause", "إيقاف مؤقت") : t("Play", "تشغيل")} onClick={() => setPlaying(!playing)}>
          {playing ? <PauseIcon aria-hidden="true" /> : <PlayArrowIcon aria-hidden="true" />}
        </Button>
        <Button variant="ghost" size="icon-lg" aria-label={t("Next episode", "الحلقة التالية")}>
          <SkipNextIcon aria-hidden="true" data-rtl-flip="true" />
        </Button>
      </div>
    </ShowcaseCard>
  )
}

export function DeliveryCard() {
  const { t, n, egp } = useLanguage()
  const title = t("Your order is on its way", "طلبك في الطريق")
  return (
    <ShowcaseCard title={title}>
      <Badge color="green" badgeStyle="light" type="dot" className="justify-self-start self-start">{t("Out for delivery", "خرج للتوصيل")}</Badge>
      <CardHeading title={title} subtitle={t("Corner Pharmacy · 3 items", "صيدلية الناصية · ٣ منتجات")} />
      <Progress
        value={3}
        max={4}
        tone="green"
        label={t("Picked up, now on the road", "استُلم وهو الآن في الطريق")}
        indicator={t("Step 3 of 4", `الخطوة ${n(3)} من ${n(4)}`)}
        getValueLabel={(value) => t(`Step ${value} of 4`, `الخطوة ${n(value)} من ${n(4)}`)}
      />
      <AttributeList>
        <AttributeItem label={t("Arrives", "يصل")}>{t("Today, 2–4 pm", "اليوم، ٢–٤ مساءً")}</AttributeItem>
        <AttributeItem label={t("Courier", "المندوب")}>
          <span className="inline-flex min-w-0 items-center gap-[var(--bh-space-md-8)]">
            <Avatar size="xs"><AvatarFallback>{t("NH", "ن ه")}</AvatarFallback></Avatar>
            {t("Nour Hany", "نور هاني")}
          </span>
        </AttributeItem>
        <AttributeItem label={t("Pay on arrival", "الدفع عند الاستلام")}>{egp(285)}</AttributeItem>
      </AttributeList>
      <CardActions
        primaryLabel={<><MapIcon aria-hidden="true" data-icon="inline-start" />{t("Track", "تتبّع")}</>}
        secondaryLabel={<><CallIcon aria-hidden="true" data-icon="inline-start" />{t("Call", "اتصل")}</>}
      />
    </ShowcaseCard>
  )
}

export function PhotoStoryCard() {
  const { t, dir } = useLanguage()
  // The stock library Card's full-image type, used as is.
  return (
    <Card
      dir={dir}
      type="full-image"
      className="w-full max-w-none"
      imageSrc={image("art-07")}
      title={t("Evenings by the river", "أمسيات على النهر")}
      subtitle={t("Photo story · 6 minute read", "قصة مصورة · ٦ دقائق قراءة")}
    />
  )
}
