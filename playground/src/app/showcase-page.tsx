import { Badge } from "@/components/ui/badge"
import { CardMedia, CardSurface } from "@/components/ui/card"
import { useDirection } from "@/hooks/use-direction"

import { ComponentPageHeader } from "../pages/shared/inspector"
import { DocsAnchorNav, DocsSection } from "../pages/shared/docs"
import { exampleSeeds } from "./examples/categories"
import { staticPageDefinitions } from "./page-definitions"
import { getNavItem, type PlaygroundPage } from "./navigation"
import { ShowcaseFeature } from "./showcase-feature"

/**
 * Everything that shows Banhaten at work, in one place. Docs pages are linked
 * through their nav items; full-screen pages are routed in main.tsx and linked
 * by hash. Thumbnails live in public/showcase and are captured from the running
 * app with `node playground/scripts/capture-showcase-thumbnails.mjs`.
 */

export type ShowcaseItem = {
  /** Thumbnail file name in public/showcase, without the extension. */
  id: string
  title: string
  href: string
  summary: string
  /** Opens on its own page, outside the docs shell. */
  fullScreen?: boolean
}

export type ShowcaseSection = {
  id: string
  title: string
  intro: string
  items: ShowcaseItem[]
}

const componentCount = staticPageDefinitions.filter((page) => page.group === "Components").length

function docsItem(page: PlaygroundPage, summary: string, title?: string): ShowcaseItem {
  const item = getNavItem(page)
  return { href: item.href, id: page, summary, title: title ?? item.label }
}

function fullScreenItem(href: `#${string}`, title: string, summary: string): ShowcaseItem {
  return { fullScreen: true, href, id: href.slice(1), summary, title }
}

export const showcaseSections: ShowcaseSection[] = [
  {
    id: "showcase-screens",
    title: "Screens and blocks",
    intro: "Whole product screens and chart blocks, built only from library components. These open here in the docs.",
    items: [
      docsItem(
        "examples",
        `${exampleSeeds.length} product screens: dashboards, tables, records, settings, forms, AI and mobile, filterable by category.`
      ),
      docsItem("chart-blocks", "Chart cards for dashboards: KPIs, trends, breakdowns and comparisons.", "Chart blocks"),
    ],
  },
  {
    id: "showcase-landing",
    title: "Landing pages and covers",
    intro: "Ways to introduce Banhaten to people seeing it for the first time.",
    items: [
      fullScreenItem(
        "#bento",
        "Bento",
        "Explore Banhaten’s features tile by tile in Highlights, then customize a live example in Studio."
      ),
      fullScreenItem(
        "#inspect",
        "Inspect Banhaten",
        "Cycle through the color themes and hover over “Design System” to see its outline."
      ),
      fullScreenItem(
        "#welcome",
        "Card landing page",
        "A profile card with big and small showcase cards, and a Cards / Components switch that changes look every 2 seconds."
      ),
      fullScreenItem("#landing", "Component gallery", "Widgets for money, people, work and settings, side by side."),
      fullScreenItem("#covers", "Covers", "Product covers made from real Examples screens, ready to export."),
    ],
  },
  {
    id: "showcase-motion",
    title: "In motion",
    intro: "Films and live walls that show the components playing themselves. Each opens full screen; use Back to return.",
    items: [
      fullScreenItem(
        "#store-film",
        "Store in motion",
        "A 20-second tour of the Online store dashboard. The camera moves in on weekly orders as the view switches from light to dark."
      ),
      fullScreenItem(
        "#film",
        "Showcase film",
        "A 29-second tour of typography, components, surfaces, icons, ten brand themes and complete screens."
      ),
      fullScreenItem(
        "#reveal",
        "Reveal",
        "A blueprint film that draws cards, menus and payments and turns each one real in place."
      ),
      fullScreenItem("#wall", "Live wall", "One screen of small tiles telling one story, each component playing itself."),
      fullScreenItem(
        "#cole",
        "Blueprint to wall",
        "Cards traced from a blueprint into a live wall, then one card taken apart and refilled as five other cards."
      ),
      fullScreenItem(
        "#wireframe",
        "Wireframe reveal",
        "An assistant panel drawn as a glowing wireframe with measurements, then turned into the real components."
      ),
      fullScreenItem(
        "#morph",
        "Shape shift",
        "Eight controls morphing into each other, with an X-ray of sizes and tokens read from the live parts."
      ),
    ],
  },
  {
    id: "showcase-craft",
    title: "How it is built",
    intro: "The details behind the parts: spacing, elevation, sizes, brands, direction and tokens, measured from the live components.",
    items: [
      fullScreenItem(
        "#craft",
        "Craft",
        "Elevation on any surface, a spacing X-ray, control sizes, ten brands, LTR and RTL side by side, and parts built step by step."
      ),
      fullScreenItem(
        "#dimensional-drawing",
        "Dimensional drawing",
        "Modal, Card and Button drawn like hardware: every distance named, exploded layers, and each code tied to its token."
      ),
      fullScreenItem(
        "#one-more-test",
        "Tokens only",
        "A whole CRM, with filters, a board, insights, settings and a copilot, rebuilt with Banhaten tokens and no library components."
      ),
    ],
  },
]

export const showcaseItems = showcaseSections.flatMap((section) => section.items)

const arabicExampleCount = exampleSeeds.length.toLocaleString("ar-EG")

// Keep the same routes, order and captured thumbnails in both languages.
const arabicCopy: Record<string, [title: string, description: string]> = {
  "showcase-screens": [
    "الشاشات والرسوم البيانية",
    "شاشات وبطاقات مبنية بالكامل من مكوّنات بنهاتن. يمكنك تصفّحها هنا في الدليل.",
  ],
  examples: [
    "أمثلة على الواجهات",
    `تصفّح ${arabicExampleCount} مثالًا حسب الفئة، من لوحات المعلومات والنماذج إلى تطبيقات الهاتف وأدوات الذكاء الاصطناعي.`,
  ],
  "chart-blocks": [
    "بطاقات الرسوم البيانية",
    "قارن مؤشرات الأداء وتتبّع تغيّرها بمرور الوقت واستعرض تفاصيل كل فئة.",
  ],
  "showcase-landing": [
    "الصفحات التعريفية والأغلفة",
    "طرق مختلفة لتقديم بنهاتن لمن يتعرّف عليه لأول مرة.",
  ],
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
  "showcase-motion": [
    "المكوّنات أثناء الحركة",
    "شاهد كيف تتفاعل المكوّنات في عروض تملأ الشاشة. استخدم زر الرجوع للعودة إلى المعرض.",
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
  morph: ["تحوّل الأشكال", "ثمانية عناصر تحكّم يتحوّل كلّ منها إلى الآخر، مع عرض أبعادها وقيم التصميم التي تحدّدها."],
  "showcase-craft": [
    "كيف بُني النظام",
    "استكشف المسافات والظلال والأحجام والألوان واتجاه القراءة، بقياسات مأخوذة من المكوّنات نفسها.",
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

const arabicSections = showcaseSections.map((section) => {
  const [title, intro] = arabicCopy[section.id] ?? [section.title, section.intro]
  const items = section.items.map((item) => {
    const [title, summary] = arabicCopy[item.id] ?? [item.title, item.summary]
    return { ...item, title, summary }
  })
  return { ...section, title, intro, items }
})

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
            {item.fullScreen ? (
              <Badge badgeStyle="light" color="neutral" size="sm">
                {arabic ? "ملء الشاشة" : "Full screen"}
              </Badge>
            ) : null}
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
  const sections = arabic ? arabicSections : showcaseSections

  return (
    <section id="showcase" className="pb-8" dir={direction} lang={arabic ? "ar" : "en"}>
      <ComponentPageHeader
        title={arabic ? "معرض بنهاتن" : "Showcase"}
        description={arabic
          ? `استكشف ${arabicExampleCount} مثالًا على الواجهات وتعرّف على تفاصيل ${componentCount.toLocaleString("ar-EG")} مكوّنًا.`
          : `Explore ${exampleSeeds.length} product examples and the details behind ${componentCount} components.`}
      />

      <ShowcaseFeature arabic={arabic} />

      <DocsAnchorNav
        ariaLabel={arabic ? "أقسام المعرض" : "Page sections"}
        dir={direction}
        items={sections.map((section) => ({
          href: `#${section.id}`,
          label: section.title,
        }))}
      />

      {sections.map((section) => (
        <DocsSection key={section.id} id={section.id} title={section.title}>
          <p className="-mt-2 mb-4 max-w-3xl text-sm leading-6 text-muted-foreground">{section.intro}</p>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {section.items.map((item) => (
              <ShowcaseCard arabic={arabic} item={item} key={item.href} />
            ))}
          </div>
        </DocsSection>
      ))}
    </section>
  )
}
