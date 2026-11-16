import { Banner } from "@/components/ui/expanded/Banner"

const bannerDemoCopy = {
  actionLabel: "Get alerts",
  ariaLabel: "Announcement banner",
  closeLabel: "Dismiss banner",
  description: "Trains from Banha run 20 minutes late.",
  linkLabel: "Live times",
  title: "Delays on the Cairo line",
}

const rtlBannerDemoCopy = {
  actionLabel: "فعّل التنبيهات",
  ariaLabel: "شريط إعلان",
  closeLabel: "إغلاق",
  description: "القطارات من بنها متأخرة نحو 20 دقيقة.",
  linkLabel: "عرض المواعيد",
  title: "تأخير على خط القاهرة",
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
