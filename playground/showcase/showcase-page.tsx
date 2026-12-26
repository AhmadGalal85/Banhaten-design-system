import * as React from "react"

import { CardMedia, CardSurface } from "@/components/ui/card"
import { TabsContent, TabsList, TabsRoot, TabsTrigger } from "@/components/ui/tabs"
import { useDirection } from "@/hooks/use-direction"

import { ComponentPageHeader } from "@/pages/shared/inspector"
import { DocsSection } from "@/pages/shared/docs"
import { ShowcaseFeature } from "./showcase-feature"

export const showcaseKinds = {
  motion: ["Films and motion", "الأفلام والحركة"],
  landing: ["Landing pages and covers", "الصفحات التعريفية والأغلفة"],
  craft: ["How it is built", "كيف بُني النظام"],
  illustrations: ["Illustrations", "الرسوم التوضيحية"],
} as const

type ShowcaseKind = keyof typeof showcaseKinds

export type ShowcaseItem = {
  /** Thumbnail file name in public/showcase, without the extension. */
  id: string
  /** The day it was added, as YYYY-MM-DD. */
  date: string
  kind: ShowcaseKind
  title: string
  href: string
  summary: string
}

function showcaseItem(date: string, kind: ShowcaseKind, href: `#${string}`, title: string, summary: string): ShowcaseItem {
  return { date, href, id: href.slice(1).replace("/", "-"), kind, summary, title }
}

/** Newest first: add a new page at the top. */
export const showcaseItems: ShowcaseItem[] = [
  showcaseItem("2026-12-25", "craft", "#breakpoint-ruler", "Breakpoint ruler",
    "Drag the edge of ten real examples and see the exact pixel where a line wraps, a column drops or a button runs out of room."),
  showcaseItem("2026-12-24", "craft", "#brand", "Brand directions",
    "Three ways Banhaten could look and sound: a city that grows out of the mark, a jar of honey, or a dot that turns into a pixel."),
  showcaseItem("2026-12-24", "craft", "#ground-up", "From the ground up",
    "Build the design system from a single word. Choose its typeface, height, corner and color, and zoom out until it becomes 93 screens."),
  showcaseItem("2026-12-24", "motion", "#anatomy", "Anatomy of a card",
    "The lights go out on a finished card, then every radius, padding and size is measured back into place. A 25-second film with a tick for each pixel."),
  showcaseItem("2026-12-23", "craft", "#inspect-spacing", "Spacing studio",
    "Isolate a search bar or try it in a gallery. Select a group to see its padding and adjust the gaps between its children."),
  showcaseItem("2026-12-23", "motion", "#pulse", "Banhaten Pulse",
    "Watch a design night in Banha come together in 29 seconds, from English and Arabic type to invitations and guest replies."),
  showcaseItem("2026-12-23", "motion", "#morph", "Shape shift",
    "Watch one control take eight shapes. Try the switch, drag the slider or pick a shape to change course."),
  showcaseItem("2026-12-23", "craft", "#style-board", "Style board",
    "See every color, type style, component and 18 small cards on one page. Change the look from the side panel and copy the theme."),
  showcaseItem("2026-12-23", "illustrations", "#illustrations/files", "File states",
    "Six illustrated states for files, from an empty folder through upload, recovery and completion."),
  showcaseItem("2026-12-23", "motion", "#dinner-club", "Dinner club",
    "Change the guest list, adjust the tip and watch the bill settle one payment at a time."),
  showcaseItem("2026-12-23", "illustrations", "#illustrations/diagrams", "Line diagrams",
    "Twelve animated line diagrams in monochrome or green, from file scans to sorting and sync."),
  showcaseItem("2026-12-23", "motion", "#focus", "In focus",
    "Watch skeletons turn into the basic components as you scroll. Search for one or play the whole sequence."),
  showcaseItem("2026-12-23", "motion", "#popovers", "Popover in motion",
    "Two 20-second loops. Watch a clock open into a scheduler, then switch to Storage to see a meter unfold into a chart."),
  showcaseItem("2026-12-23", "illustrations", "#illustrations", "State illustrations",
    "Eightfold patterns in fine lines for an empty folder, a loading error and a file upload. Compare sizes or save an SVG."),
  showcaseItem("2026-12-23", "motion", "#signal", "Banhaten Signal",
    "A street sign becomes a keycap, then a button. The logo holds still through 20 seconds of quick cuts set to percussion."),
  showcaseItem("2026-12-23", "motion", "#orbit", "Banhaten Orbit",
    "Icons and faces circle the logo before it becomes the sun over the Nile. A 30-second film with an original score and a confetti finale."),
  showcaseItem("2026-12-20", "motion", "#mark-reel", "Banhaten Mark",
    "The Banhaten logo stays centered as 22 designs cycle around it in seven seconds."),
  showcaseItem("2026-12-20", "motion", "#store-film", "Store in motion",
    "A 20-second tour of the Online store dashboard. The camera moves in on weekly orders as the view switches from light to dark."),
  showcaseItem("2026-12-15", "landing", "#bento", "Bento",
    "Explore Banhaten’s features tile by tile in Highlights, then customize a live example in Studio."),
  showcaseItem("2026-12-14", "landing", "#inspect", "Inspect Banhaten",
    "Cycle through the color themes and hover over “Design System” to see its outline."),
  showcaseItem("2026-12-13", "motion", "#ping", "Banhaten Ping",
    "A bell opens an invitation, then a concert ticket, then a record playing in ten brand themes. A 40-second film with an original score."),
  showcaseItem("2026-12-07", "craft", "#dimensional-drawing", "Dimensional drawing",
    "Modal, Card and Button drawn like hardware: every distance named, exploded layers, and each code tied to its token."),
  showcaseItem("2026-12-07", "motion", "#film", "Showcase film",
    "A 29-second tour of typography, components, surfaces, icons, ten brand themes and complete screens."),
  showcaseItem("2026-12-07", "motion", "#morph/library", "Shape shift library",
    "Eight controls shown as one thing changing shape, with an X-ray of the sizes and tokens behind each one."),
  showcaseItem("2026-12-07", "craft", "#one-more-test", "Tokens only",
    "A whole CRM, with filters, a board, insights, settings and a copilot, rebuilt with Banhaten tokens and no library components."),
  showcaseItem("2026-12-04", "motion", "#wireframe", "Wireframe reveal",
    "An assistant panel drawn as a glowing wireframe with measurements, then turned into the real components."),
  showcaseItem("2026-12-02", "motion", "#cole", "Blueprint to wall",
    "Cards traced from a blueprint into a live wall, then one card taken apart and refilled as five other cards."),
  showcaseItem("2026-12-02", "motion", "#wall", "Live wall",
    "One screen of small tiles telling one story, each component playing itself."),
  showcaseItem("2026-12-02", "motion", "#reveal", "Reveal",
    "A blueprint film that draws cards, menus and payments and turns each one real in place."),
  showcaseItem("2026-12-01", "landing", "#covers", "Covers",
    "Product covers made from live product screens, ready to export."),
  showcaseItem("2026-11-28", "craft", "#craft", "Craft",
    "Elevation on any surface, a spacing X-ray, control sizes, ten brands, LTR and RTL side by side, and parts built step by step."),
  showcaseItem("2026-11-27", "landing", "#welcome", "Card landing page",
    "A profile card with big and small showcase cards, and a Cards / Components switch that changes look every 2 seconds."),
  showcaseItem("2026-10-12", "landing", "#landing", "Component gallery",
    "Widgets for money, people, work and settings, side by side."),
]

// Keep the same routes, order and captured thumbnails in both languages.
const arabicCopy: Record<string, [title: string, description: string]> = {
  "breakpoint-ruler": [
    "مسطرة نقاط التحول",
    "اسحب حافة عشرة أمثلة حقيقية وشاهد البكسل الذي ينكسر عنده السطر أو ينزل العمود أو يضيق فيه المكان على الزر.",
  ],
  brand: [
    "اتجاهات الهوية",
    "ثلاثة اتجاهات لشكل بنهاتن وصوتها: مدينة تنمو من الشعار، أو برطمان عسل، أو نقطة تتحول إلى بكسل.",
  ],
  "ground-up": [
    "من الصفر",
    "ابنِ نظام التصميم بدءًا من كلمة واحدة. اختر الخط والارتفاع والزوايا واللون، ثم ابتعد حتى تصبح الكلمة ٩٣ شاشة.",
  ],
  anatomy: [
    "تشريح بطاقة",
    "تنطفئ الأضواء عن بطاقة مكتملة، ثم يُعاد بناؤها بقياس كل زاوية وحشو وحجم. فيلم مدته ٢٥ ثانية تسمع فيه نقرة مع كل بكسل.",
  ],
  focus: ["في بؤرة التركيز", "مرّر الصفحة لتتحوّل الهياكل المؤقتة إلى مكوّنات ورسوم بيانية تعمل، أو ابحث عن مثال بالاسم."],
  ping: [
    "رنّة بنهاتن",
    "من جرس إلى دعوة ثم تذكرة حفل وأسطوانة تدور بعشر هويّات لونية. فيلم مدته ٤٠ ثانية بموسيقى أصلية.",
  ],
  "morph-library": ["مكتبة تحوّل الأشكال", "ثمانية عناصر تحكّم كأنها عنصر واحد يغيّر شكله، مع كشف المقاسات وقيم التصميم وراء كل منها."],
  illustrations: ["رسوم الحالات", "زخارف ثمانية بخطوط دقيقة لمجلد فارغ وخطأ في التحميل ورفع ملف. قارن الأحجام أو احفظ الرسم بصيغة SVG."],
  "illustrations-files": ["حالات الملفات", "ست حالات مرسومة للملفات، من المجلد الفارغ إلى الرفع والاستعادة والاكتمال."],
  "illustrations-diagrams": ["رسوم خطية", "اثنا عشر رسمًا خطيًا متحركًا بلون واحد أو بالأخضر، من فحص الملفات إلى الترتيب والمزامنة."],
  bento: [
    "بنتو",
    "تعرّف على مزايا بنهاتن بطاقةً تلو الأخرى في «أبرز المزايا»، ثم خصّص مثالًا حيًا في «الاستوديو».",
  ],
  inspect: [
    "استكشف بنهاتن",
    "تنقّل بين سمات الألوان ومرّر المؤشر فوق عبارة «نظام تصميم» لإظهار إطارها.",
  ],
  welcome: [
    "الصفحة التعريفية بالبطاقات",
    "بطاقة شخصية بجوار أمثلة يتغيّر مظهرها كل ثانيتين. بدّل بين عرض البطاقات والمكوّنات.",
  ],
  landing: ["معرض المكوّنات", "بطاقات للحسابات المالية وفِرق العمل والمهام والإعدادات، جنبًا إلى جنب."],
  covers: ["الأغلفة", "أغلفة جاهزة للتصدير صُمّمت باستخدام شاشات من معرض الأمثلة."],
  pulse: [
    "نبض بنهاتن",
    "شاهد كيف نستعدّ لليلة التصميم في بنها خلال ٢٩ ثانية، من الخطوط العربية والإنجليزية إلى الدعوات وردود الضيوف.",
  ],
  "dinner-club": ["نادي العشاء", "عدّل قائمة الضيوف والإكرامية وتابع سداد الفاتورة."],
  popovers: [
    "النافذة المنبثقة أثناء الحركة",
    "عرضان مدة كل منهما ٢٠ ثانية. شاهد الساعة تتحوّل إلى نافذة لجدولة الرسائل، ثم اختر التخزين لترى المؤشر يتحوّل إلى رسم بياني.",
  ],
  signal: [
    "إشارة بنهاتن",
    "من لافتة في الشارع إلى مفتاح في لوحة المفاتيح ثم زر في الواجهة. يظل الشعار ثابتًا وتتبدّل المشاهد على إيقاع الطبول خلال ٢٠ ثانية.",
  ],
  orbit: [
    "مدار بنهاتن",
    "تدور الأيقونات والوجوه حول الشعار ثم يتحوّل إلى شمس فوق النيل. فيلم مدته ٣٠ ثانية بموسيقى أصلية وختام يحتفي بالشعار بقصاصات ملوّنة.",
  ],
  "mark-reel": [
    "شعار بنهاتن",
    "يبقى شعار بنهاتن ثابتًا في المنتصف بينما يتعاقب حوله ٢٢ تصميمًا في سبع ثوانٍ.",
  ],
  "store-film": [
    "المتجر أثناء الحركة",
    "جولة مدتها ٢٠ ثانية في لوحة تحكّم المتجر الإلكتروني. تقترب الكاميرا من طلبات الأسبوع مع انتقال الواجهة من الوضع الفاتح إلى الداكن.",
  ],
  film: [
    "فيلم تعريفي",
    "جولة في ٢٩ ثانية بين الخطوط والمكوّنات والأيقونات وعشر هويّات لونية، وصولًا إلى شاشات كاملة.",
  ],
  reveal: ["من المخطّط إلى الواجهة", "شاهد خطوط الرسم وهي تتحوّل إلى بطاقات وقوائم وواجهات دفع."],
  wall: ["لوحة تفاعلية", "مكوّنات تعمل معًا على شاشة واحدة لتروي قصة واحدة."],
  cole: [
    "من المخطّط إلى اللوحة",
    "تتشكّل لوحة من البطاقات، ثم تنفصل أجزاء إحداها لتُعاد صياغتها في خمس بطاقات مختلفة.",
  ],
  wireframe: ["رسم الواجهة", "يظهر هيكل لوحة المساعد بخطوط مضيئة توضّح أبعادها، ثم تحلّ المكوّنات محلّ الخطوط."],
  morph: ["تحوّل الأشكال", "شاهد عنصر تحكّم واحدًا يتّخذ ثمانية أشكال. جرّب المفتاح أو اسحب المؤشر أو اختر الشكل التالي."],
  "inspect-spacing": [
    "استوديو المسافات",
    "جرّب شريط البحث بمفرده أو داخل معرض الصور. اختر مجموعة لتفحّص الحشو الداخلي وضبط المسافات بين عناصرها.",
  ],
  "style-board": [
    "لوحة الأنماط",
    "كل الألوان والخطوط والمكوّنات و١٨ بطاقة صغيرة في صفحة واحدة. غيّر المظهر من اللوحة الجانبية ثم انسخ السمة.",
  ],
  craft: [
    "دقّة التفاصيل",
    "قارن الواجهات العربية والإنجليزية وجرّب عشر هويّات لونية، ثم تابع بناء المكوّنات خطوة بخطوة.",
  ],
  "dimensional-drawing": [
    "الرسم الهندسي",
    "رسومات للنافذة الحوارية والبطاقة والزر، توضّح الطبقات والأبعاد وقيمة التصميم التي تحدّد كل قياس.",
  ],
  "one-more-test": [
    "قيم التصميم وحدها",
    "نظام لإدارة علاقات العملاء مبني بقيم بنهاتن فقط، من دون استخدام مكوّنات المكتبة.",
  ],
}

const arabicItems = showcaseItems.map((item) => {
  const [title, summary] = arabicCopy[item.id] ?? [item.title, item.summary]
  return { ...item, title, summary }
})

const dayFormats = ["en-GB", "ar-EG"].map((locale) =>
  new Intl.DateTimeFormat(locale, { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" })
)

export function showcaseDay(date: string, arabic = false) {
  return dayFormats[arabic ? 1 : 0].format(new Date(date))
}

export function showcaseThumbnail(id: string) {
  return `${import.meta.env.BASE_URL}showcase/${id}.jpg`
}

function ShowcaseCard({ arabic, item }: { arabic: boolean; item: ShowcaseItem }) {
  return (
    <a
      aria-label={item.title}
      className="group/showcase block min-w-0 rounded-[var(--bh-radius-3xl-16)] outline-none focus-visible:outline-solid focus-visible:outline-[length:var(--bh-border-width-default)] focus-visible:outline-offset-0 focus-visible:outline-[color:var(--bh-border-focus)] focus-visible:shadow-[var(--elevation-component-focus-outline-halo)]"
      data-showcase-item={item.id}
      href={item.href}
    >
      <CardSurface className="h-full w-full max-w-none flex-col">
        <CardMedia className="aspect-[16/10] w-full border-b border-[var(--bh-border-subtle)]">
          <img
            alt=""
            className="absolute inset-0 size-full object-cover object-top transition-transform duration-300 ease-out group-hover/showcase:scale-[1.02] motion-reduce:transition-none motion-reduce:group-hover/showcase:scale-100"
            decoding="async"
            loading="lazy"
            src={showcaseThumbnail(item.id)}
          />
        </CardMedia>
        <span className="flex min-w-0 flex-1 flex-col gap-1 p-4">
          <span className="flex min-w-0 flex-wrap items-center justify-between gap-2">
            <span className="text-sm font-semibold text-[var(--bh-content-default)]">{item.title}</span>
            <time className="bh-text-body-xs-regular text-[var(--bh-content-muted)]" dateTime={item.date}>
              {showcaseDay(item.date, arabic)}
            </time>
          </span>
          <span className="text-sm leading-6 text-muted-foreground">{item.summary}</span>
        </span>
      </CardSurface>
    </a>
  )
}

export function ShowcasePage() {
  const [direction] = useDirection()
  const arabic = direction === "rtl"
  const [kind, setKind] = React.useState("all")
  const items = (arabic ? arabicItems : showcaseItems).filter((item) => kind === "all" || item.kind === kind)

  return (
    <section id="showcase" className="pb-8" dir={direction} lang={arabic ? "ar" : "en"}>
      <ComponentPageHeader
        title={arabic ? "معرض بنهاتن" : "Showcase"}
        description={arabic
          ? "تصفّح الصفحات التعريفية والأغلفة والأفلام والتجارب التفاعلية لبنهاتن."
          : "Explore landing pages, covers, films and interactive demos built with Banhaten."}
      />

      <ShowcaseFeature arabic={arabic} />

      <DocsSection id="showcase-all" title={arabic ? "الأحدث أولًا" : "Newest first"}>
        <TabsRoot className="min-w-0" dir={direction} onValueChange={setKind} value={kind}>
          <TabsList aria-label={arabic ? "نوع العمل" : "Type of work"} className="mb-6" dir={direction} size="md" variant="underline">
            <TabsTrigger value="all">{arabic ? "الكل" : "All"}</TabsTrigger>
            {Object.entries(showcaseKinds).map(([id, [label, labelArabic]]) => (
              <TabsTrigger key={id} value={id}>{arabic ? labelArabic : label}</TabsTrigger>
            ))}
          </TabsList>
          <TabsContent value={kind}>
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {items.map((item) => (
                <ShowcaseCard arabic={arabic} item={item} key={item.href} />
              ))}
            </div>
          </TabsContent>
        </TabsRoot>
      </DocsSection>
    </section>
  )
}
