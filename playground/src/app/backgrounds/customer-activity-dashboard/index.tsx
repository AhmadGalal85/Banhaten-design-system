import { Calendar } from "@/components/ui/date-picker"
import {
  ActivityHeatmap,
  type ActivityHeatmapItem,
  type ActivityHeatmapLevel,
} from "@/banban-components/ActivityHeatmap"
import { FileUpload } from "@/banban-components/FileUpload"
import {
  Pagination,
  arabicPaginationMessages,
  type PaginationPage,
} from "@/components/ui/pagination"

import avatar01 from "../../../assets/avatars/avatar-01.jpg"
import avatar04 from "../../../assets/avatars/avatar-04.jpg"
import avatar11 from "../../../assets/avatars/avatar-11.jpg"
import avatar22 from "../../../assets/avatars/avatar-22.jpg"
import avatar30 from "../../../assets/avatars/avatar-30.jpg"
import {
  Badge,
  Button,
  Input,
  React,
  SearchIcon,
  SegmentedControl,
  SegmentedControlItem,
  Select,
  SelectMenuItem,
  Table,
  cn,
  type BackgroundImplementationProps,
  type TableColumn,
  type TableRowBase,
} from "../shared"
import "./styles.css"

type Locale = "en" | "ar"
type PurchaseState = "waiting" | "completed" | "processing"
type DeliveryState = "failed" | "shipped"
type ActivityPeriod = "weekly" | "monthly" | "yearly"

type CustomerRow = TableRowBase & {
  avatar: string
  delivery: DeliveryState
  name: string
  price: string
  purchase: PurchaseState
  updated: string
}

type DashboardCopy = {
  activity: string
  allPrices: string
  allProducts: string
  allRegions: string
  apply: string
  browse: string
  calendarTitle: string
  calendarYear: string
  cancel: string
  completed: string
  contribution: string
  contributionValue: string
  customerCount: string
  customerName: string
  deliveryFailed: string
  fileHelper: string
  filePrompt: string
  filters: {
    priceOptions: string[]
    productOptions: string[]
    regionOptions: string[]
  }
  growthValue: string
  lastUpdated: string
  lifetimeTokens: string
  longestTask: string
  metrics: Array<{ label: string; value: string }>
  monthly: string
  names: string[]
  next: string
  nextMonth: string
  peakTokens: string
  previous: string
  previousMonth: string
  price: string
  priceFilter: string
  primaryButton: string
  productFilter: string
  processing: string
  purchase: string
  purchaseStatusFor: string
  regionFilter: string
  search: string
  secondaryButton: string
  shipped: string
  status: string
  topStreak: string
  totalResults: string
  waiting: string
  weekly: string
  yearly: string
  yearValue: string
}

const copyByLocale: Record<Locale, DashboardCopy> = {
  en: {
    activity: "Activity",
    allPrices: "All prices",
    allProducts: "All products",
    allRegions: "All regions",
    apply: "Apply",
    browse: "select",
    calendarTitle: "August 2026",
    calendarYear: "Calendar year",
    cancel: "Cancel",
    completed: "Completed",
    contribution: "Contributions this year",
    contributionValue: "$7,462",
    customerCount: "48 customers",
    customerName: "Customer name",
    deliveryFailed: "Delivery failed",
    fileHelper: "PDF, JPG, PNG, XLSX (max 8 MB)",
    filePrompt: "Drag and drop to upload or",
    filters: {
      priceOptions: ["All prices", "Under $500", "$500 – $2,000"],
      productOptions: ["All products", "Subscriptions", "Services"],
      regionOptions: ["All regions", "Americas", "Europe"],
    },
    growthValue: "+14.8%",
    lastUpdated: "Last updated",
    lifetimeTokens: "Lifetime tokens",
    longestTask: "Longest task",
    metrics: [
      { label: "Lifetime tokens", value: "9B" },
      { label: "Peak tokens", value: "562.7M" },
      { label: "Longest task", value: "12h 54m" },
      { label: "Top streak", value: "62 days" },
    ],
    monthly: "Monthly",
    names: [
      "John Clarkson",
      "Aspen Lubin",
      "Michael Ekstrom",
      "Kianna Vaccaro",
      "Livia Saris",
    ],
    next: "Next",
    nextMonth: "Next month",
    peakTokens: "Peak tokens",
    previous: "Previous",
    previousMonth: "Previous month",
    price: "Price",
    priceFilter: "Price filter",
    primaryButton: "Primary button",
    productFilter: "Product filter",
    processing: "Processing",
    purchase: "Purchase",
    purchaseStatusFor: "Purchase status for",
    regionFilter: "Region filter",
    search: "Search",
    secondaryButton: "Secondary button",
    shipped: "Shipped",
    status: "Status",
    topStreak: "Top streak",
    totalResults: "Total Results",
    waiting: "Waiting",
    weekly: "Weekly",
    yearly: "Yearly",
    yearValue: "2026",
  },
  ar: {
    activity: "النشاط",
    allPrices: "كل الأسعار",
    allProducts: "كل المنتجات",
    allRegions: "كل المناطق",
    apply: "تطبيق",
    browse: "اختر",
    calendarTitle: "أغسطس ٢٠٢٦",
    calendarYear: "السنة التقويمية",
    cancel: "إلغاء",
    completed: "مكتمل",
    contribution: "مساهمات هذا العام",
    contributionValue: "$٧٬٤٦٢",
    customerCount: "٤٨ عميلاً",
    customerName: "اسم العميل",
    deliveryFailed: "فشل التسليم",
    fileHelper: "PDF، JPG، PNG، XLSX (بحد أقصى ٨ م.ب.)",
    filePrompt: "اسحب الملفات وأفلتها للرفع أو",
    filters: {
      priceOptions: ["كل الأسعار", "أقل من ٥٠٠$", "٥٠٠$ – ٢٠٠٠$"],
      productOptions: ["كل المنتجات", "الاشتراكات", "الخدمات"],
      regionOptions: ["كل المناطق", "الأمريكتان", "أوروبا"],
    },
    growthValue: "+١٤٫٨٪",
    lastUpdated: "آخر تحديث",
    lifetimeTokens: "إجمالي الرموز",
    longestTask: "أطول مهمة",
    metrics: [
      { label: "إجمالي الرموز", value: "٩ مليار" },
      { label: "أعلى عدد من الرموز", value: "٥٦٢٫٧ مليون" },
      { label: "أطول مهمة", value: "١٢س ٥٤د" },
      { label: "أطول سلسلة", value: "٦٢ يوماً" },
    ],
    monthly: "شهري",
    names: [
      "جون كلاركسون",
      "أسبن لوبين",
      "مايكل إكستروم",
      "كيانا فاكارو",
      "ليفيا ساريس",
    ],
    next: "التالي",
    nextMonth: "الشهر التالي",
    peakTokens: "أعلى عدد من الرموز",
    previous: "السابق",
    previousMonth: "الشهر السابق",
    price: "السعر",
    priceFilter: "تصفية حسب السعر",
    primaryButton: "زر أساسي",
    productFilter: "تصفية حسب المنتج",
    processing: "قيد المعالجة",
    purchase: "الشراء",
    purchaseStatusFor: "حالة الشراء للعميل",
    regionFilter: "تصفية حسب المنطقة",
    search: "بحث",
    secondaryButton: "زر ثانوي",
    shipped: "تم الشحن",
    status: "الحالة",
    topStreak: "أطول سلسلة",
    totalResults: "إجمالي النتائج",
    waiting: "قيد الانتظار",
    weekly: "أسبوعي",
    yearly: "سنوي",
    yearValue: "٢٠٢٦",
  },
}

const customerAvatars = [avatar01, avatar04, avatar11, avatar22, avatar30]

const rowDetails = [
  {
    delivery: "failed",
    price: "$3,412",
    purchase: "waiting",
    updatedEn: "Sep 05, 2026",
    updatedAr: "٥ سبتمبر ٢٠٢٦",
  },
  {
    delivery: "failed",
    price: "$1,899",
    purchase: "waiting",
    updatedEn: "Mar 25, 2026",
    updatedAr: "٢٥ مارس ٢٠٢٦",
  },
  {
    delivery: "shipped",
    price: "$2,752",
    purchase: "completed",
    updatedEn: "Aug 01, 2026",
    updatedAr: "١ أغسطس ٢٠٢٦",
  },
  {
    delivery: "shipped",
    price: "$145",
    purchase: "completed",
    updatedEn: "Apr 02, 2026",
    updatedAr: "٢ أبريل ٢٠٢٦",
  },
  {
    delivery: "failed",
    price: "$708",
    purchase: "processing",
    updatedEn: "Nov 14, 2026",
    updatedAr: "١٤ نوفمبر ٢٠٢٦",
  },
] satisfies Array<{
  delivery: DeliveryState
  price: string
  purchase: PurchaseState
  updatedAr: string
  updatedEn: string
}>

const activityPeriods: ActivityPeriod[] = ["weekly", "monthly", "yearly"]
const activityPeriodOffsets: Record<ActivityPeriod, number> = {
  monthly: 6,
  weekly: 0,
  yearly: 11,
}
const activityLevelsByPeriod = Object.fromEntries(
  activityPeriods.map((period) => [
    period,
    Array.from({ length: 38 * 7 }, (_, index) => {
      const column = Math.floor(index / 7)
      const row = index % 7
      const seed =
          (column * 11 +
          row * 7 +
          column * row * 5 +
          activityPeriodOffsets[period]) %
        17

      if (seed < 4) return 0
      if (seed < 9) return 1
      if (seed < 14) return 2
      if (seed < 16) return 3
      return 4
    }) satisfies ActivityHeatmapLevel[],
  ])
) as Record<ActivityPeriod, ActivityHeatmapLevel[]>

const august2026 = new Date(2026, 7, 1)
const selectedAugustDate = new Date(2026, 7, 10)
const arabicPaginationPages: PaginationPage[] = [
  { type: "page", value: 1, label: "١" },
  { type: "page", value: 2, label: "٢" },
  { type: "page", value: 3, label: "٣" },
  { type: "page", value: 4, label: "٤" },
  { type: "page", value: 5, label: "٥" },
  { type: "ellipsis", label: "..." },
  { type: "page", value: 10, label: "١٠" },
]

export function CustomerActivityDashboardBackground({
  rtl = false,
}: BackgroundImplementationProps) {
  const locale: Locale = rtl ? "ar" : "en"
  const copy = copyByLocale[locale]

  return (
    <div
      aria-label={
        rtl ? "لوحة نشاط العملاء" : "Customer activity dashboard background"
      }
      className={cn("customer-activity-canvas", rtl && "is-rtl")}
      dir={rtl ? "rtl" : "ltr"}
      role="group"
    >
      <aside className="customer-activity-left-column">
        <DateRangePanel copy={copy} locale={locale} />

        <div className="customer-activity-button-row">
          <Button className="customer-activity-primary" size="lg" type="button">
            {copy.primaryButton}
          </Button>
          <Button
            className="customer-activity-secondary"
            size="lg"
            type="button"
            variant="secondary"
          >
            {copy.secondaryButton}
          </Button>
        </div>

        <div className="customer-activity-upload">
          <FileUpload
            accept=".pdf,.jpg,.jpeg,.png,.xlsx"
            browseLabel={copy.browse}
            dir={rtl ? "rtl" : "ltr"}
            files={[]}
            helperText={copy.fileHelper}
            multiple
            prompt={copy.filePrompt}
            size="lg"
            variant="default"
          />
        </div>
      </aside>

      <main className="customer-activity-main">
        <CustomerTable copy={copy} locale={locale} />
        <ContributionCard copy={copy} locale={locale} />
      </main>
    </div>
  )
}

export function CustomerActivityDashboardRtlBackground() {
  return <CustomerActivityDashboardBackground rtl />
}

function DateRangePanel({
  copy,
  locale,
}: {
  copy: DashboardCopy
  locale: Locale
}) {
  const panelRef = React.useRef<HTMLElement>(null)

  React.useLayoutEffect(() => {
    if (locale !== "ar") return

    panelRef.current
      ?.querySelectorAll<HTMLElement>("[data-slot='calendar-cell']")
      .forEach((cell) => {
        cell.textContent = localizeDigits(cell.textContent || "")
      })
  }, [locale])

  return (
    <section
      aria-label={copy.calendarTitle}
      className="customer-activity-calendar-shell"
      ref={panelRef}
    >
      <Calendar
        className="customer-activity-calendar"
        dir={locale === "ar" ? "rtl" : "ltr"}
        displayMonth={august2026}
        nextLabel={copy.nextMonth}
        previousLabel={copy.previousMonth}
        selectedDate={selectedAugustDate}
        title={copy.calendarTitle}
        value={selectedAugustDate}
      />

      <footer className="customer-activity-calendar-footer">
        <Select
          aria-label={copy.calendarYear}
          className="customer-activity-year-select"
          defaultSelectValue="2026"
          density="default"
          dir={locale === "ar" ? "rtl" : "ltr"}
          hasHelperIcon={false}
          hasHelperText={false}
          hasInformationIcon={false}
          hasLabel={false}
          hasLeadingIcon={false}
          hasTrailingIcon={false}
          label={undefined}
          leadingIcon={false}
          trailingIcon={false}
          value={copy.yearValue}
        >
          <SelectMenuItem value="2026">{copy.yearValue}</SelectMenuItem>
        </Select>
        <span aria-hidden="true" className="customer-activity-calendar-spacer" />
        <Button density="default" type="button" variant="secondary">
          {copy.cancel}
        </Button>
        <Button density="default" type="button">
          {copy.apply}
        </Button>
      </footer>
    </section>
  )
}

function CustomerTable({
  copy,
  locale,
}: {
  copy: DashboardCopy
  locale: Locale
}) {
  const [selectedRowIds, setSelectedRowIds] = React.useState([
    "aspen",
    "michael",
  ])
  const rows = React.useMemo<CustomerRow[]>(
    () =>
      rowDetails.map((row, index) => ({
        avatar: customerAvatars[index],
        delivery: row.delivery,
        id: ["john", "aspen", "michael", "kianna", "livia"][index],
        name: copy.names[index],
        price: locale === "ar" ? localizePrice(row.price) : row.price,
        purchase: row.purchase,
        updated: locale === "ar" ? row.updatedAr : row.updatedEn,
      })),
    [copy.names, locale]
  )
  const columns = React.useMemo<TableColumn<CustomerRow>[]>(
    () => [
      {
        id: "selection",
        kind: "selection",
        width: 38,
      },
      {
        header: copy.customerName,
        id: "customer",
        item: (row) => ({
          type: "avatarText",
          name: row.name,
          src: row.avatar,
        }),
        searchValue: (row) => row.name,
        sortable: true,
        sortValue: (row) => row.name,
        width: 197,
      },
      {
        header: copy.purchase,
        id: "purchase",
        renderCell: (row) => (
          <PurchaseSelect
            copy={copy}
            customerName={row.name}
            locale={locale}
            state={row.purchase}
          />
        ),
        width: 170,
      },
      {
        header: copy.status,
        id: "status",
        renderCell: (row) => (
          <Badge
            badgeStyle="light"
            className="customer-activity-delivery-badge"
            color={row.delivery === "failed" ? "danger" : "green"}
            size="default"
          >
            {row.delivery === "failed" ? copy.deliveryFailed : copy.shipped}
          </Badge>
        ),
        width: 165,
      },
      {
        header: copy.lastUpdated,
        id: "updated",
        item: (row) => ({ type: "text", value: row.updated }),
        sortable: true,
        sortValue: (row) => row.updated,
        width: 160,
      },
      {
        align: "start",
        header: copy.price,
        id: "price",
        renderCell: (row) => (
          <span className="customer-activity-price">{row.price}</span>
        ),
        sortable: true,
        sortValue: (row) => row.price,
        width: 100,
      },
    ],
    [copy, locale]
  )

  return (
    <section className="customer-activity-table-card" aria-label={copy.totalResults}>
      <header className="customer-activity-table-toolbar">
        <div className="customer-activity-results">
          <span>{copy.totalResults}</span>
          <strong>{copy.customerCount}</strong>
        </div>

        <div className="customer-activity-filters">
          <FilterSelect
            ariaLabel={copy.priceFilter}
            locale={locale}
            options={copy.filters.priceOptions}
            value={copy.allPrices}
          />
          <FilterSelect
            ariaLabel={copy.productFilter}
            locale={locale}
            options={copy.filters.productOptions}
            value={copy.allProducts}
          />
          <FilterSelect
            ariaLabel={copy.regionFilter}
            locale={locale}
            options={copy.filters.regionOptions}
            value={copy.allRegions}
          />
          <Input
            className="customer-activity-search"
            density="default"
            hasHelperText={false}
            hasInformationIcon={false}
            hasLabel={false}
            leadingIcon={<SearchIcon />}
            placeholder={copy.search}
            readOnly
            showAtSign={false}
            showInfo={false}
            trailingIcon={false}
            variant="soft"
          />
        </div>
      </header>

      <div className="customer-activity-table-scroll">
        <Table
          columns={columns}
          dir={locale === "ar" ? "rtl" : "ltr"}
          onSelectedRowIdsChange={setSelectedRowIds}
          rows={rows}
          selectedRowIds={selectedRowIds}
          size="lg"
        />
      </div>

      <footer className="customer-activity-pagination">
        <Pagination
          dir={locale === "ar" ? "rtl" : "ltr"}
          messages={locale === "ar" ? arabicPaginationMessages : undefined}
          page={1}
          pages={
            locale === "ar"
              ? arabicPaginationPages
              : [1, 2, 3, 4, 5, "ellipsis", 10]
          }
          previousDisabled
          showCaption={false}
          type="numeric"
          variant="soft"
        />
      </footer>
    </section>
  )
}

function FilterSelect({
  ariaLabel,
  locale,
  options,
  value,
}: {
  ariaLabel: string
  locale: Locale
  options: string[]
  value: string
}) {
  return (
    <Select
      aria-label={ariaLabel}
      className="customer-activity-filter"
      defaultSelectValue={options[0]}
      density="default"
      dir={locale === "ar" ? "rtl" : "ltr"}
      hasHelperIcon={false}
      hasHelperText={false}
      hasInformationIcon={false}
      hasLabel={false}
      hasLeadingIcon={false}
      hasTrailingIcon={false}
      label={undefined}
      leadingIcon={false}
      trailingIcon={false}
      value={value}
    >
      {options.map((option) => (
        <SelectMenuItem key={option} value={option}>
          {option}
        </SelectMenuItem>
      ))}
    </Select>
  )
}

function PurchaseSelect({
  copy,
  customerName,
  locale,
  state,
}: {
  copy: DashboardCopy
  customerName: string
  locale: Locale
  state: PurchaseState
}) {
  const label = copy[state]

  return (
    <Select
      aria-label={`${copy.purchaseStatusFor} ${customerName}`}
      className="customer-activity-purchase-select"
      defaultSelectValue={state}
      density="default"
      dir={locale === "ar" ? "rtl" : "ltr"}
      hasHelperIcon={false}
      hasHelperText={false}
      hasInformationIcon={false}
      hasLabel={false}
      hasLeadingIcon
      hasTrailingIcon={false}
      label={undefined}
      leadingIcon={
        <span
          aria-hidden="true"
          className={cn("customer-activity-status-dot", `is-${state}`)}
        />
      }
      trailingIcon={false}
      value={label}
    >
      {(["waiting", "completed", "processing"] as PurchaseState[]).map(
        (option) => (
          <SelectMenuItem key={option} value={option}>
            {copy[option]}
          </SelectMenuItem>
        )
      )}
    </Select>
  )
}

function ContributionCard({
  copy,
  locale,
}: {
  copy: DashboardCopy
  locale: Locale
}) {
  const [period, setPeriod] = React.useState<ActivityPeriod>("weekly")
  const items: ActivityHeatmapItem[] = activityLevelsByPeriod[period].map(
    (level, index) => {
      const column = Math.floor(index / 7)
      const row = index % 7

      return {
        id: `${period}-${index}`,
        label:
          locale === "ar"
            ? `الأسبوع ${localizeDigits(String(column + 1))}، اليوم ${localizeDigits(String(row + 1))}، مستوى النشاط ${localizeDigits(String(level))} من ٤`
            : `Week ${column + 1}, day ${row + 1}, activity level ${level} of 4`,
        level,
      }
    }
  )

  return (
    <section
      aria-label={copy.contribution}
      className="customer-activity-contribution-card"
    >
      <header className="customer-activity-contribution-header">
        <div>
          <span>{copy.contribution}</span>
          <div className="customer-activity-contribution-total">
            <strong>{copy.contributionValue}</strong>
            <Badge badgeStyle="light" color="green" size="lg">
              {copy.growthValue}
            </Badge>
          </div>
        </div>
      </header>

      <div className="customer-activity-metrics">
        {copy.metrics.map((metric) => (
          <article key={metric.label}>
            <strong>{metric.value}</strong>
            <span>{metric.label}</span>
          </article>
        ))}
      </div>

      <div className="customer-activity-heatmap-region">
        <div className="customer-activity-activity-heading">
          <span>{copy.activity}</span>
          <SegmentedControl
            aria-label={copy.activity}
            onValueChange={(value) => {
              if (typeof value === "string" && value) {
                setPeriod(value as ActivityPeriod)
              }
            }}
            value={period}
          >
            {activityPeriods.map((option) => (
              <SegmentedControlItem key={option} value={option}>
                {copy[option]}
              </SegmentedControlItem>
            ))}
          </SegmentedControl>
        </div>

        <ActivityHeatmap
          ariaLabel={
            locale === "ar"
              ? `شبكة نشاط ${copy[period]}`
              : `${copy[period]} contribution activity`
          }
          className="customer-activity-heatmap"
          dir={locale === "ar" ? "rtl" : "ltr"}
          items={items}
        />
      </div>
    </section>
  )
}

function localizePrice(price: string) {
  return localizeDigits(price).replace(",", "٬")
}

function localizeDigits(value: string) {
  const digits: Record<string, string> = {
    "0": "٠",
    "1": "١",
    "2": "٢",
    "3": "٣",
    "4": "٤",
    "5": "٥",
    "6": "٦",
    "7": "٧",
    "8": "٨",
    "9": "٩",
  }

  return value.replace(/[0-9]/g, (digit) => digits[digit])
}
