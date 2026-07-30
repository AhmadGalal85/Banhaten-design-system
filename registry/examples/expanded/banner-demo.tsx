import { Banner } from "@/components/ui/expanded/Banner"

const bannerDemoCopy = {
  actionLabel: "Button",
  ariaLabel: "Announcement banner",
  closeLabel: "Dismiss banner",
  description: "Discover the Latest Updates in Our New Release",
  linkLabel: "Link button",
  title: "Big news!",
}

const rtlBannerDemoCopy = {
  actionLabel: "تطبيق",
  ariaLabel: "شريط إعلان",
  closeLabel: "إغلاق",
  description: "اكتشف آخر التحديثات في إصدارنا الجديد",
  linkLabel: "الرابط",
  title: "أخبار مهمة!",
}

export function BannerDemo() {
  return (
    <div className="grid gap-[var(--bh-space-3xl-16)]">
      <Banner {...bannerDemoCopy} />
      <Banner {...bannerDemoCopy} type="single-action-inline" />
      <Banner {...bannerDemoCopy} size="full-width" type="single-action" />
      <Banner
        {...bannerDemoCopy}
        color="grey"
        content="title-description"
        size="full-width"
        type="single-action"
      />
      <Banner
        {...bannerDemoCopy}
        color="brand-light"
        content="title-description"
        type="single-action-inline"
      />
      <Banner
        {...rtlBannerDemoCopy}
        content="title-description"
        dir="rtl"
        type="single-action-inline"
      />
    </div>
  )
}
