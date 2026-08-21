import type { TableItem } from "@/banban-components/Table"

import {
  React,
  Table,
  type BackgroundImplementationProps,
  type TableColumn,
  type TableRowBase,
  cn,
} from "../shared"
import "./styles.css"

type Locale = "en" | "ar"

type ExampleRow = TableRowBase & {
  label: string
  primary: TableItem
  secondary: TableItem
}

type SingleExampleRow = TableRowBase & {
  example: TableItem
  label: string
}

type DensityRow = TableRowBase & {
  label: string
}

type PageCopy = {
  alternate: string
  description: string
  example: string
  groups: string
  large: string
  small: string
  title: string
  types: string
  useCase: string
}

const pageCopy: Record<Locale, PageCopy> = {
  en: {
    alternate: "Alternate",
    description:
      "Every table cell type, separated into focused examples for faster visual review.",
    example: "Example",
    groups: "6 focused groups",
    large: "Large · default + disabled",
    small: "Small · default + selected",
    title: "Table variations",
    types: "16 cell types",
    useCase: "Use case",
  },
  ar: {
    alternate: "بديل",
    description:
      "جميع أنواع خلايا الجدول موزعة على أمثلة واضحة لتسهيل المراجعة البصرية.",
    example: "مثال",
    groups: "٦ مجموعات مركزة",
    large: "كبير · افتراضي + معطّل",
    small: "صغير · افتراضي + محدد",
    title: "تنويعات الجداول",
    types: "١٦ نوعاً من الخلايا",
    useCase: "الاستخدام",
  },
}

const previewImages = {
  blue: "/component-previews/image-media-variations.png",
  amber: "/component-previews/chart-variations.png",
}

function getIdentityRows(locale: Locale): SingleExampleRow[] {
  if (locale === "ar") {
    return [
      {
        id: "identity-checkbox",
        label: "عنصر اختيار",
        example: {
          type: "checkbox",
          ariaLabel: "اختيار مختلط",
          checked: true,
          indeterminate: true,
        },
      },
      {
        id: "identity-avatar-text",
        label: "صورة + نص",
        example: {
          type: "avatarText",
          name: "مايا حسن",
          caption: "مصممة منتجات",
        },
      },
      {
        id: "identity-avatar",
        label: "صورة فقط",
        example: { type: "onlyAvatar", alt: "أحمد جلال" },
      },
      {
        id: "identity-stack",
        label: "مجموعة صور",
        example: {
          type: "avatarStack",
          addLabel: "إضافة شخص",
          avatars: [
            { alt: "مايا حسن" },
            { alt: "نور علي" },
            { alt: "سامر ربيع" },
          ],
          canAdd: true,
          count: 4,
        },
      },
    ]
  }

  return [
    {
      id: "identity-checkbox",
      label: "Checkbox item",
      example: {
        type: "checkbox",
        ariaLabel: "Mixed selection",
        checked: true,
        indeterminate: true,
      },
    },
    {
      id: "identity-avatar-text",
      label: "Avatar + text",
      example: {
        type: "avatarText",
        name: "Maya Chen",
        caption: "Product designer",
      },
    },
    {
      id: "identity-avatar",
      label: "Only avatar",
      example: { type: "onlyAvatar", alt: "Ahmed Galal" },
    },
    {
      id: "identity-stack",
      label: "Avatar stack",
      example: {
        type: "avatarStack",
        addLabel: "Add person",
        avatars: [
          { alt: "Maya Chen" },
          { alt: "Nora Ali" },
          { alt: "Sam Rivera" },
        ],
        canAdd: true,
        count: 4,
      },
    },
  ]
}

function getContentRows(locale: Locale): ExampleRow[] {
  const ar = locale === "ar"

  return [
    {
      id: "content-text",
      label: ar ? "أوزان النص" : "Text weights",
      primary: {
        type: "text",
        value: ar ? "ملخص المشروع" : "Project brief",
        weight: "medium",
      },
      secondary: {
        type: "text",
        value: ar ? "نص افتراضي" : "Default copy",
      },
    },
    {
      id: "content-tone",
      label: ar ? "نص خافت" : "Subtle text",
      primary: {
        type: "text",
        value: ar ? "حُدث قبل دقيقتين" : "Updated 2 min ago",
        tone: "subtle",
      },
      secondary: {
        type: "text",
        value: ar ? "بيانات مباشرة" : "Live data",
      },
    },
    {
      id: "content-assets",
      label: ar ? "ملف وعلامة" : "File + brand",
      primary: { type: "file", label: ar ? "التقرير.pdf" : "Report.pdf" },
      secondary: { type: "brandLogoText", label: ar ? "علامة" : "Brand" },
    },
    {
      id: "content-images",
      label: ar ? "صور" : "Images",
      primary: {
        type: "image",
        src: previewImages.blue,
        label: ar ? "مساحة عمل" : "Workspace",
      },
      secondary: {
        type: "image",
        src: previewImages.amber,
        label: ar ? "لوحة بيانات" : "Dashboard",
      },
    },
  ]
}

function getLabelRows(locale: Locale): SingleExampleRow[] {
  const ar = locale === "ar"

  return [
    {
      id: "labels-accents",
      label: ar ? "شارات ملونة" : "Accent badges",
      example: {
        type: "badges",
        items: [
          { dot: true, label: ar ? "أزرق" : "Blue", tone: "blue" },
          { label: ar ? "وردي" : "Pink", tone: "fuchsia" },
          { label: ar ? "ذهبي" : "Gold", tone: "amber" },
          { label: ar ? "رمادي" : "Gray", tone: "neutral" },
        ],
      },
    },
    {
      id: "labels-status",
      label: ar ? "شارات الحالة" : "Status badges",
      example: {
        type: "badges",
        items: [
          { dot: true, label: ar ? "جاهز" : "Ready", tone: "success" },
          { dot: true, label: ar ? "انتظار" : "Pending", tone: "warning" },
          { dot: true, label: ar ? "متوقف" : "Blocked", tone: "danger" },
        ],
      },
    },
    {
      id: "labels-tags",
      label: ar ? "وسوم" : "Tags",
      example: {
        type: "tags",
        items: ar ? ["واجهة", "تجربة", "ويب"] : ["UI", "UX", "Web"],
      },
    },
    {
      id: "labels-overflow",
      label: ar ? "وسوم إضافية" : "Tags overflow",
      example: {
        type: "tags",
        items: ar
          ? ["واجهة", "تجربة", "ويب", "نظام", "مراجعة"]
          : ["UI", "UX", "Web", "System", "Review"],
        maxVisible: 2,
      },
    },
  ]
}

function getControlRows(locale: Locale): ExampleRow[] {
  const ar = locale === "ar"

  return [
    {
      id: "controls-rating",
      label: ar ? "التقييم" : "Rating",
      primary: { type: "rating", value: 4 },
      secondary: { type: "rating", value: 2 },
    },
    {
      id: "controls-progress",
      label: ar ? "التقدم" : "Progress",
      primary: { type: "progress", label: ar ? "٤٠٪" : "40%", tone: "brand", value: 40 },
      secondary: { type: "progress", label: ar ? "٨٢٪" : "82%", tone: "success", value: 82 },
    },
    {
      id: "controls-toggle",
      label: ar ? "التبديل" : "Toggle",
      primary: { type: "toggle", ariaLabel: ar ? "مفعّل" : "Toggle on", checked: true },
      secondary: { type: "toggle", ariaLabel: ar ? "غير مفعّل" : "Toggle off", checked: false },
    },
    {
      id: "controls-disabled",
      label: ar ? "معطّل" : "Disabled",
      primary: {
        type: "toggle",
        ariaLabel: ar ? "عنصر تبديل معطّل" : "Disabled toggle",
        checked: false,
        disabled: true,
      },
      secondary: {
        type: "checkbox",
        ariaLabel: ar ? "مربع اختيار معطّل" : "Disabled checkbox",
        checked: true,
        disabled: true,
      },
      state: "disabled",
    },
  ]
}

function getCommerceRows(locale: Locale): ExampleRow[] {
  const ar = locale === "ar"

  return [
    {
      id: "commerce-payment",
      label: ar ? "الدفع" : "Payment",
      primary: { type: "payment", brand: "maestro", label: "Maestro" },
      secondary: { type: "payment", brand: "visa", label: "Visa" },
    },
    {
      id: "commerce-image",
      label: ar ? "صورة مصغرة" : "Thumbnail",
      primary: {
        type: "image",
        src: previewImages.blue,
        label: ar ? "واجهة" : "Interface",
      },
      secondary: {
        type: "image",
        src: previewImages.amber,
        label: ar ? "مخطط" : "Chart",
      },
    },
    {
      id: "commerce-actions",
      label: ar ? "الإجراءات" : "Actions",
      primary: {
        type: "action",
        icon: "more",
        label: ar ? "فتح إجراءات الصف" : "Open row actions",
      },
      secondary: {
        type: "actionGroup",
        actions: [
          { icon: "view", label: ar ? "عرض الصف" : "View row" },
          { icon: "edit", label: ar ? "تعديل الصف" : "Edit row" },
          { icon: "delete", label: ar ? "حذف الصف" : "Delete row" },
        ],
      },
    },
  ]
}

function getDensityRows(locale: Locale): DensityRow[] {
  return locale === "ar"
    ? [
        { id: "density-default", label: "صف افتراضي" },
        { id: "density-selected", label: "صف محدد" },
        { id: "density-disabled", label: "صف معطّل", state: "disabled" },
      ]
    : [
        { id: "density-default", label: "Default row" },
        { id: "density-selected", label: "Selected row" },
        { id: "density-disabled", label: "Disabled row", state: "disabled" },
      ]
}

const sectionCopy = {
  en: {
    identity: ["Selection and identity", "Checkboxes, avatars, and people groups."],
    content: ["Text and media", "Weights, tones, files, brands, and thumbnails."],
    labels: ["Badges and tags", "Accent, status, standard, and overflow treatments."],
    controls: ["Ratings and controls", "Ratings, meters, toggles, and disabled controls."],
    commerce: ["Payments and actions", "Payment brands, images, and row actions."],
    density: ["Density and row states", "Small and large rows with selection and disabled states."],
  },
  ar: {
    identity: ["التحديد والهوية", "مربعات الاختيار والصور ومجموعات الأشخاص."],
    content: ["النصوص والوسائط", "الأوزان والدرجات والملفات والعلامات والصور."],
    labels: ["الشارات والوسوم", "ألوان التمييز والحالات والوسوم الإضافية."],
    controls: ["التقييم وعناصر التحكم", "التقييم والتقدم والتبديل والحالات المعطّلة."],
    commerce: ["الدفع والإجراءات", "علامات الدفع والصور وإجراءات الصفوف."],
    density: ["الكثافة وحالات الصفوف", "صفوف صغيرة وكبيرة بحالات محددة ومعطّلة."],
  },
} satisfies Record<Locale, Record<string, readonly [string, string]>>

export function TableVariationsBackground() {
  return <TableVariationsCanvas locale="en" />
}

export function TableVariationsRtlBackground() {
  return <TableVariationsCanvas locale="ar" rtl />
}

function TableVariationsCanvas({
  locale,
  rtl = false,
}: BackgroundImplementationProps & { locale: Locale }) {
  const copy = pageCopy[locale]
  const sections = sectionCopy[locale]
  const [selectedIdentityRows, setSelectedIdentityRows] = React.useState<string[]>([
    "identity-avatar-text",
  ])
  const direction = rtl ? "rtl" : "ltr"

  const identityColumns: TableColumn<SingleExampleRow>[] = [
    { id: "selection", kind: "selection", width: 42 },
    {
      id: "label",
      header: copy.useCase,
      width: 120,
      item: (row) => ({ type: "text", value: row.label, weight: "medium" }),
    },
    {
      id: "example",
      header: copy.example,
      width: "fill",
      minWidth: 0,
      item: (row) => row.example,
    },
  ]
  const singleColumns: TableColumn<SingleExampleRow>[] = [
    {
      id: "label",
      header: copy.useCase,
      width: 120,
      item: (row) => ({ type: "text", value: row.label, weight: "medium" }),
    },
    {
      id: "example",
      header: copy.example,
      width: "fill",
      minWidth: 0,
      item: (row) => row.example,
    },
  ]
  const comparisonColumns: TableColumn<ExampleRow>[] = [
    {
      id: "label",
      header: copy.useCase,
      width: 108,
      item: (row) => ({ type: "text", value: row.label, weight: "medium" }),
    },
    {
      id: "primary",
      header: copy.example,
      width: "fill",
      minWidth: 0,
      item: (row) => row.primary,
    },
    {
      id: "secondary",
      header: copy.alternate,
      width: 102,
      item: (row) => row.secondary,
    },
  ]
  const densityColumns: TableColumn<DensityRow>[] = [
    { id: "selection", kind: "selection", width: 42 },
    {
      id: "label",
      header: copy.example,
      width: "fill",
      minWidth: 0,
      item: (row) => ({ type: "text", value: row.label, weight: "medium" }),
    },
  ]
  const densityRows = getDensityRows(locale)

  return (
    <div
      aria-label={copy.title}
      className={cn("table-variations-canvas", rtl && "is-rtl")}
      dir={direction}
      role="group"
    >
      <header className="table-variations-page-header">
        <div>
          <p className="table-variations-eyebrow">{locale === "ar" ? "بنهاتن · الجدول" : "Banhaten · Table"}</p>
          <h1>{copy.title}</h1>
          <p>{copy.description}</p>
        </div>
        <div className="table-variations-summary" aria-label={locale === "ar" ? "ملخص التنويعات" : "Variation summary"}>
          <span>{copy.types}</span>
          <span>{copy.groups}</span>
          <span>LTR + RTL</span>
        </div>
      </header>

      <main className="table-variations-grid">
        <VariationCard
          description={sections.identity[1]}
          id="identity"
          itemTypes="checkbox avatarText onlyAvatar avatarStack"
          title={sections.identity[0]}
        >
          <Table
            columns={identityColumns}
            dir={direction}
            onSelectedRowIdsChange={setSelectedIdentityRows}
            rows={getIdentityRows(locale)}
            selectedRowIds={selectedIdentityRows}
          />
        </VariationCard>

        <VariationCard
          description={sections.content[1]}
          id="content"
          itemTypes="text file brandLogoText image"
          title={sections.content[0]}
        >
          <Table columns={comparisonColumns} dir={direction} rows={getContentRows(locale)} />
        </VariationCard>

        <VariationCard
          description={sections.labels[1]}
          id="labels"
          itemTypes="badges tags"
          title={sections.labels[0]}
        >
          <Table columns={singleColumns} dir={direction} rows={getLabelRows(locale)} />
        </VariationCard>

        <VariationCard
          description={sections.controls[1]}
          id="controls"
          itemTypes="rating progress toggle checkbox"
          title={sections.controls[0]}
        >
          <Table columns={comparisonColumns} dir={direction} rows={getControlRows(locale)} />
        </VariationCard>

        <VariationCard
          description={sections.commerce[1]}
          id="commerce"
          itemTypes="payment image action actionGroup"
          title={sections.commerce[0]}
        >
          <Table columns={comparisonColumns} dir={direction} rows={getCommerceRows(locale)} />
        </VariationCard>

        <VariationCard
          bodyClassName="table-variations-density"
          description={sections.density[1]}
          id="density"
          itemTypes="text"
          title={sections.density[0]}
        >
          <div className="table-variations-density-example">
            <span>{copy.small}</span>
            <Table
              columns={densityColumns}
              dir={direction}
              rows={densityRows.slice(0, 2)}
              selectedRowIds={["density-selected"]}
              size="sm"
            />
          </div>
          <div className="table-variations-density-example">
            <span>{copy.large}</span>
            <Table
              columns={densityColumns}
              dir={direction}
              rows={[densityRows[0], densityRows[2]]}
              size="lg"
            />
          </div>
        </VariationCard>
      </main>
    </div>
  )
}

function VariationCard({
  bodyClassName,
  children,
  description,
  id,
  itemTypes,
  title,
}: {
  bodyClassName?: string
  children: React.ReactNode
  description: string
  id: string
  itemTypes: string
  title: string
}) {
  const headingId = `table-variations-${id}-title`

  return (
    <section
      aria-labelledby={headingId}
      className="table-variations-card"
      data-cell-types={itemTypes}
      data-table-variation-group={id}
    >
      <header className="table-variations-card__header">
        <h2 id={headingId}>{title}</h2>
        <p>{description}</p>
      </header>
      <div className={cn("table-variations-card__body", bodyClassName)}>{children}</div>
    </section>
  )
}
