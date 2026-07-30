import { Card } from "@/components/ui/card"

const cardImage = new URL("../assets/images/art-01.jpg", import.meta.url).href

const rtlCardCopy = {
  action: "\u0627\u0646\u0642\u0631 \u0647\u0646\u0627",
  description:
    "\u0627\u0646\u0637\u0644\u0642 \u0641\u064a \u0631\u062d\u0644\u0629 \u0639\u0628\u0631 \u0627\u0644\u0632\u0645\u0646 \u0644\u0627\u0633\u062a\u0643\u0634\u0627\u0641 \u0623\u0633\u0631\u0627\u0631 \u0627\u0644\u0623\u0647\u0631\u0627\u0645\u0627\u062a \u0627\u0644\u0643\u0628\u0631\u0649.",
  subtitle:
    "\u0639\u0646\u0648\u0627\u0646 \u0641\u0631\u0639\u064a \u0644\u0644\u0628\u0637\u0627\u0642\u0629",
  title:
    "\u0639\u0646\u0648\u0627\u0646 \u0627\u0644\u0628\u0637\u0627\u0642\u0629",
}

const ltrCardCopy = {
  action: "Explore",
  description:
    "Journey through time as we explore the mysteries of the Great Pyramids and the Sphinx.",
  subtitle: "Ancient Egypt",
  title: "The Great Pyramids",
}

export function CardDemo() {
  return (
    <div className="grid gap-[var(--bh-space-5xl-24)]">
      <div className="flex flex-wrap items-start gap-[var(--bh-space-3xl-16)]">
        <Card
          description={ltrCardCopy.description}
          imageSrc={cardImage}
          primaryActionLabel={ltrCardCopy.action}
          subtitle={ltrCardCopy.subtitle}
          title={ltrCardCopy.title}
        />
        <Card
          imageSrc={cardImage}
          subtitle={ltrCardCopy.subtitle}
          title={ltrCardCopy.title}
          type="full-image"
        />
      </div>

      <div className="grid gap-[var(--bh-space-3xl-16)]">
        <Card
          description={ltrCardCopy.description}
          imageSrc={cardImage}
          orientation="horizontal"
          primaryActionLabel={ltrCardCopy.action}
          subtitle={ltrCardCopy.subtitle}
          title={ltrCardCopy.title}
        />
        <Card
          description={ltrCardCopy.description}
          imageSrc={cardImage}
          orientation="horizontal"
          primaryActionLabel={ltrCardCopy.action}
          subtitle={ltrCardCopy.subtitle}
          title={ltrCardCopy.title}
          type="trailing-image"
        />
      </div>

      <div dir="rtl" className="flex flex-wrap items-start gap-[var(--bh-space-3xl-16)]">
        <Card
          dir="rtl"
          description={rtlCardCopy.description}
          primaryActionLabel={rtlCardCopy.action}
          secondaryActionLabel={rtlCardCopy.action}
          imageSrc={cardImage}
          subtitle={rtlCardCopy.subtitle}
          title={rtlCardCopy.title}
        />
        <Card
          breakpoint="mobile"
          dir="rtl"
          description={rtlCardCopy.description}
          orientation="horizontal"
          primaryActionLabel={rtlCardCopy.action}
          secondaryActionLabel={rtlCardCopy.action}
          imageSrc={cardImage}
          subtitle={rtlCardCopy.subtitle}
          title={rtlCardCopy.title}
        />
      </div>
    </div>
  )
}
