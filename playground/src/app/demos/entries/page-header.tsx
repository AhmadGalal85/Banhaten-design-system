import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { CardSurface } from "@/components/ui/card"
import { PageHeader } from "@/components/ui/expanded/PageHeader"

import type { DemoDirection } from "../types"

const copy = {
  ltr: {
    breadcrumbs: ["Settings", "Atrib Labs", "Billing"],
    breadcrumbLabel: "Breadcrumb",
    description: "Manage the Atrib Labs plan, payment method and invoices.",
    downloadInvoices: "Download invoices",
    rows: [
      { label: "Current plan", note: "Active", value: "Business, EGP 24,000 / month" },
      { label: "Next invoice", note: "In 15 days", value: "Dec 1, 2026" },
      { label: "Payment method", note: "Default", value: "Visa ending in 4242" },
      { label: "Seats used", note: "6 left", value: "24 of 30" },
    ],
    tabs: ["Overview", "Invoices", "Payment methods", "Usage"],
    tabsLabel: "Billing sections",
    title: "Billing",
    upgrade: "Upgrade plan",
  },
  rtl: {
    breadcrumbs: ["الإعدادات", "أتريب لابز", "الفوترة"],
    breadcrumbLabel: "مسار التنقل",
    description: "أدر خطة أتريب لابز وطريقة الدفع والفواتير.",
    downloadInvoices: "تنزيل الفواتير",
    rows: [
      { label: "الخطة الحالية", note: "نشطة", value: "الأعمال، 24,000 ج.م شهرياً" },
      { label: "الفاتورة القادمة", note: "بعد 15 يوماً", value: "1 ديسمبر 2026" },
      { label: "طريقة الدفع", note: "الافتراضية", value: "فيزا تنتهي بـ 4242" },
      { label: "المقاعد المستخدمة", note: "متبقي 6", value: "24 من 30" },
    ],
    tabs: ["نظرة عامة", "الفواتير", "طرق الدفع", "الاستخدام"],
    tabsLabel: "أقسام الفوترة",
    title: "الفوترة",
    upgrade: "ترقية الخطة",
  },
} as const

export function Demo({ direction }: { direction: DemoDirection }) {
  const text = copy[direction]

  return (
    <div className="grid w-full max-w-3xl gap-[var(--bh-space-5xl-24)]" dir={direction}>
      <PageHeader
        actions={
          <>
            <Button density="default" variant="secondary">
              {text.downloadInvoices}
            </Button>
            <Button density="default">{text.upgrade}</Button>
          </>
        }
        breadcrumbLabel={text.breadcrumbLabel}
        breadcrumbs={text.breadcrumbs.map((label, index) => ({
          current: index === text.breadcrumbs.length - 1,
          label,
        }))}
        description={text.description}
        dir={direction}
        icon={false}
        tabs={{
          ariaLabel: text.tabsLabel,
          items: [...text.tabs],
        }}
        title={text.title}
      />
      <CardSurface className="p-[var(--bh-space-none)]">
        <dl className="m-0 divide-y divide-border">
          {text.rows.map((row) => (
            <div
              className="flex items-center justify-between gap-[var(--bh-space-3xl-16)] px-[var(--bh-space-5xl-24)] py-[var(--bh-space-3xl-16)]"
              key={row.label}
            >
              <dt className="text-muted-foreground">{row.label}</dt>
              <dd className="m-0 flex items-center gap-[var(--bh-space-xl-12)]">
                <span className="font-medium">{row.value}</span>
                <Badge badgeStyle="light" color="neutral" size="sm">
                  {row.note}
                </Badge>
              </dd>
            </div>
          ))}
        </dl>
      </CardSurface>
    </div>
  )
}
