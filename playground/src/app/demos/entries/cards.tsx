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
          "How a small team in Banha rebuilt its design tokens and cut the time to ship a new screen by half.",
        id: "tokens",
        subtitle: "Design systems · 6 min read",
        title: "Tokens that scale with the team",
      },
      {
        description:
          "Notes from a year of testing right-to-left layouts, from mirrored icons to number formatting.",
        id: "rtl",
        subtitle: "Localization · 8 min read",
        title: "Designing for both directions",
      },
      {
        description:
          "A walk through the Atrib Labs review process: how feedback is gathered, weighed and turned into the next iteration, with examples from three recent launches.",
        id: "reviews",
        subtitle: "Process · 12 min read",
        title: "Design reviews that people look forward to",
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
          "كيف أعاد فريق صغير في بنها بناء رموز التصميم وقلّص وقت إطلاق الشاشة الجديدة إلى النصف.",
        id: "tokens",
        subtitle: "أنظمة التصميم · قراءة 6 دقائق",
        title: "رموز تنمو مع الفريق",
      },
      {
        description:
          "ملاحظات من عام كامل في اختبار التخطيطات من اليمين إلى اليسار، من انعكاس الأيقونات إلى تنسيق الأرقام.",
        id: "rtl",
        subtitle: "التوطين · قراءة 8 دقائق",
        title: "التصميم للاتجاهين",
      },
      {
        description:
          "جولة في عملية المراجعة داخل أتريب لابز: كيف تُجمع الملاحظات وتُوزن وتتحول إلى النسخة التالية، مع أمثلة من ثلاثة إطلاقات حديثة.",
        id: "reviews",
        subtitle: "العملية · قراءة 12 دقيقة",
        title: "مراجعات تصميم يتطلع إليها الجميع",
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
