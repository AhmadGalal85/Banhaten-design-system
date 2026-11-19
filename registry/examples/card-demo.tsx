import { Card } from "@/components/ui/card"

const cardImage = new URL("../assets/images/art-01.jpg", import.meta.url).href

const rtlCardCopy = {
  action: "سجّل الآن",
  description:
    "حصة رسم هادئة للمبتدئين. كل الأدوات متوفرة.",
  secondaryAction: "مشاركة",
  subtitle:
    "السبت · ساعتان",
  title:
    "ورشة رسم في العطلة",
}

const ltrCardCopy = {
  action: "Sign up",
  description:
    "A relaxed painting class for beginners. All materials are included.",
  subtitle: "Saturday · 2 hours",
  title: "Weekend art class",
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
          secondaryActionLabel={rtlCardCopy.secondaryAction}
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
          secondaryActionLabel={rtlCardCopy.secondaryAction}
          imageSrc={cardImage}
          subtitle={rtlCardCopy.subtitle}
          title={rtlCardCopy.title}
        />
      </div>
    </div>
  )
}
