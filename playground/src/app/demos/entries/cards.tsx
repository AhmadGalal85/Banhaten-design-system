import * as React from "react"

import { Card } from "@/components/ui/card"

import type { DemoDirection } from "../types"

const images = {
  craft: new URL("../../../assets/images/art-03.jpg", import.meta.url).href,
  light: new URL("../../../assets/images/art-07.jpg", import.meta.url).href,
  studio: new URL("../../../assets/images/art-12.jpg", import.meta.url).href,
}

const copy = {
  ltr: {
    menu: "More options",
    read: "Read article",
    save: "Save",
    saved: "Saved",
    articles: [
      {
        description:
          "How a small Banha team halved the time it takes to ship a new screen.",
        id: "tokens",
        subtitle: "Design systems · 6 min read",
        title: "Tokens that scale",
      },
      {
        description:
          "What a year of right-to-left testing taught us, from icons to numbers.",
        id: "rtl",
        subtitle: "Localization · 8 min read",
        title: "Designing for both directions",
      },
      {
        description:
          "How we gather feedback and turn it into the next version. With examples from three recent launches.",
        id: "reviews",
        subtitle: "Process · 12 min read",
        title: "Better design reviews",
      },
    ],
  },
  rtl: {
    menu: "خيارات إضافية",
    read: "اقرأ المقال",
    save: "حفظ",
    saved: "تم الحفظ",
    articles: [
      {
        description:
          "كيف قلّص فريق صغير في بنها وقت إطلاق الشاشة الجديدة إلى النصف.",
        id: "tokens",
        subtitle: "أنظمة التصميم · قراءة 6 دقائق",
        title: "رموز تنمو معك",
      },
      {
        description:
          "ما تعلمناه من عام في اختبار الاتجاه من اليمين إلى اليسار، من الأيقونات إلى الأرقام.",
        id: "rtl",
        subtitle: "التوطين · قراءة 8 دقائق",
        title: "التصميم للاتجاهين",
      },
      {
        description:
          "كيف نجمع الملاحظات ونحولها إلى النسخة التالية. مع أمثلة من ثلاثة إطلاقات حديثة.",
        id: "reviews",
        subtitle: "العملية · قراءة 12 دقيقة",
        title: "مراجعات تصميم أفضل",
      },
    ],
  },
} as const

const imageById = {
  reviews: images.studio,
  rtl: images.light,
  tokens: images.craft,
}

export function Demo({ direction }: { direction: DemoDirection }) {
  const text = copy[direction]
  const [saved, setSaved] = React.useState<string[]>(["rtl"])

  function toggleSaved(id: string) {
    setSaved((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id]
    )
  }

  return (
    <div
      className="grid w-full max-w-4xl gap-[var(--bh-space-5xl-24)] md:grid-cols-2"
      dir={direction}
    >
      {text.articles.map((article, index) => (
        <Card
          className={index === 2 ? "w-full md:col-span-2" : "w-full"}
          description={article.description}
          imageAlt=""
          imageSrc={imageById[article.id]}
          key={article.id}
          moreButtonLabel={text.menu}
          orientation={index === 2 ? "horizontal" : "vertical"}
          primaryActionLabel={text.read}
          secondaryActionLabel={saved.includes(article.id) ? text.saved : text.save}
          secondaryActionProps={{ onClick: () => toggleSaved(article.id) }}
          showMoreButton
          subtitle={article.subtitle}
          title={article.title}
        />
      ))}
    </div>
  )
}
