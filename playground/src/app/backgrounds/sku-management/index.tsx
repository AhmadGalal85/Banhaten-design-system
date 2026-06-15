import { DownloadIcon, SlidersHorizontalIcon, UploadIcon } from "lucide-react"

import {
  React,
  ActivityIcon,
  Badge,
  Button,
  ButtonGroup,
  ButtonGroupItem,
  Checkbox,
  ChevronDownIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  FilterIcon,
  FolderIcon,
  Input,
  MoreHorizontalIcon,
  PackageIcon,
  PanelLeftIcon,
  PlusIcon,
  RefreshCwIcon,
  SearchIcon,
  Select,
  SelectMenuItem,
  SparklesIcon,
  Tag,
  TagIcon,
  cn,
  type BackgroundImplementationProps,
} from "../shared"
import "./styles.css"

type SkuCopy = {
  aiAuto: string
  aiIntro: string
  aiPlaceholder: string
  all: string
  archive: string
  archived: string
  auditPrompt: string
  barcode: string
  bundle: string
  bundlePrompt: string
  create: string
  dimensions: string
  export: string
  filters: string
  import: string
  inventory: string
  mystery: string
  page: string
  productTag: string
  products: string
  rowsPerPage: string
  search: string
  selectedRows: string
  skuDescription: string
  skus: string
  standard: string
  standardizePrompt: string
  type: string
  weight: string
}

type SkuRow = {
  barcode: string
  dimensions?: string
  id: string
  name: string
  nameAr: string
  sku: string
  type: "standard" | "bundle"
  weight?: string
}

const ltrCopy: SkuCopy = {
  aiAuto: "Auto",
  aiIntro: "Analyze, clean up, or optimize your SKUs",
  aiPlaceholder: "Ask anything to AI...",
  all: "All",
  archive: "Archive Se...",
  archived: "Archived",
  auditPrompt: "Audit your SKUs for missing or inconsistent",
  barcode: "Barcode",
  bundle: "Bundle",
  bundlePrompt: "Suggest bundles or product groupings",
  create: "Create",
  dimensions: "Dimensions",
  export: "Export",
  filters: "Filters",
  import: "Import",
  inventory: "Smooth...",
  mystery: "Mystery",
  page: "Page 1 of 2",
  productTag: "Products",
  products: "Products",
  rowsPerPage: "Rows per page",
  search: "Search",
  selectedRows: "0 of 59 rows selected",
  skuDescription: "SKU / description",
  skus: "SKUs",
  standard: "Standard",
  standardizePrompt: "Standardize naming across all SKUs",
  type: "Type",
  weight: "Weight",
}

const rtlCopy: SkuCopy = {
  aiAuto: "تلقائي",
  aiIntro: "حلل أو نظف أو حسّن رموز SKU",
  aiPlaceholder: "اسأل الذكاء الاصطناعي...",
  all: "الكل",
  archive: "الأرشيف...",
  archived: "مؤرشف",
  auditPrompt: "راجع رموز SKU الناقصة أو غير المتسقة",
  barcode: "الباركود",
  bundle: "حزمة",
  bundlePrompt: "اقترح حزما أو مجموعات منتجات",
  create: "إنشاء",
  dimensions: "الأبعاد",
  export: "تصدير",
  filters: "الفلاتر",
  import: "استيراد",
  inventory: "Smooth...",
  mystery: "غامض",
  page: "الصفحة 1 من 2",
  productTag: "المنتجات",
  products: "المنتجات",
  rowsPerPage: "صفوف في الصفحة",
  search: "بحث",
  selectedRows: "0 من 59 صفا محددا",
  skuDescription: "SKU / الوصف",
  skus: "رموز SKU",
  standard: "قياسي",
  standardizePrompt: "وحّد التسمية عبر جميع رموز SKU",
  type: "النوع",
  weight: "الوزن",
}

const skuRows: SkuRow[] = [
  {
    barcode: "BBC1",
    dimensions: "0 × 0 × 0 cm",
    id: "au-bbc1",
    name: "Bloat Banisher Health Supplement...",
    nameAr: "مكمل بلوت بانيشر الصحي...",
    sku: "AU_BBC1",
    type: "standard",
    weight: "0.5 kg",
  },
  {
    barcode: "BBC6",
    dimensions: "0 × 0 × 0 cm",
    id: "au-bbc2",
    name: "Bloat Banisher Health Supplement x 2",
    nameAr: "مكمل بلوت بانيشر الصحي × 2",
    sku: "AU_BBC2",
    type: "bundle",
    weight: "2 kg",
  },
  {
    barcode: "CBR1",
    id: "au-bbc6",
    name: "Bloat Banisher Health Supplement x 6",
    nameAr: "مكمل بلوت بانيشر الصحي × 6",
    sku: "AU_BBC6",
    type: "standard",
  },
  {
    barcode: "DSMC1",
    id: "au-hhc1",
    name: "Hormone Harmony Health Supplement",
    nameAr: "مكمل هرمون هارموني الصحي",
    sku: "AU_HHC1",
    type: "standard",
  },
  {
    barcode: "ESC1",
    id: "au-pbc1",
    name: "Hormone Harmony Health Supplement x 2",
    nameAr: "مكمل هرمون هارموني الصحي × 2",
    sku: "AU_PBC1",
    type: "bundle",
  },
  {
    barcode: "HHC2",
    id: "eu-bbc1",
    name: "Complete Gut Repair Health Supplement",
    nameAr: "مكمل كومبليت جت ريبير الصحي",
    sku: "EU_BBC1",
    type: "standard",
  },
  {
    barcode: "BBC1",
    id: "uk-cbr1",
    name: "HHP1",
    nameAr: "HHP1",
    sku: "UK_CBR1",
    type: "standard",
  },
  {
    barcode: "BBC2",
    id: "us-cbr5",
    name: "Bloat Banisher Health Supplement...",
    nameAr: "مكمل بلوت بانيشر الصحي...",
    sku: "US_CBR5",
    type: "standard",
  },
  {
    barcode: "BBC6",
    dimensions: "0 × 0 × 0 cm",
    id: "uk-cbr2",
    name: "Bloat Banisher Health Supplement x 2",
    nameAr: "مكمل بلوت بانيشر الصحي × 2",
    sku: "UK_CBR2",
    type: "standard",
    weight: "0.5 kg",
  },
  {
    barcode: "BBC1",
    dimensions: "0 × 0 × 0 cm",
    id: "au-hhc2",
    name: "Bloat Banisher Health Supplement x 6",
    nameAr: "مكمل بلوت بانيشر الصحي × 6",
    sku: "AU_HHC2",
    type: "standard",
    weight: "2 kg",
  },
  {
    barcode: "BBC6",
    id: "us-cbr9",
    name: "Hormone Harmony Health Supplement x 2",
    nameAr: "مكمل هرمون هارموني الصحي × 2",
    sku: "US_CBR9",
    type: "standard",
  },
  {
    barcode: "CBR1",
    id: "eu-bbc2",
    name: "Prebiotic Collagen Protein Vanilla Health Supplement",
    nameAr: "مكمل بروتين كولاجين بريبايوتك بالفانيلا",
    sku: "EU_BBC2",
    type: "bundle",
  },
  {
    barcode: "DSMC1",
    id: "au-bbc6b",
    name: "Complete Gut Repair Health Supplement",
    nameAr: "مكمل كومبليت جت ريبير الصحي",
    sku: "AU_BBC6",
    type: "standard",
  },
  {
    barcode: "ESC1",
    id: "au-bbc6c",
    name: "Complete Gut Repair Health Supplement",
    nameAr: "مكمل كومبليت جت ريبير الصحي",
    sku: "AU_BBC6",
    type: "standard",
  },
  {
    barcode: "HHC2",
    id: "uk-cbr1b",
    name: "HHP1",
    nameAr: "HHP1",
    sku: "UK_CBR1",
    type: "bundle",
  },
  {
    barcode: "BBC1",
    id: "au-bbc1b",
    name: "Bloat Banisher Health Supplement...",
    nameAr: "مكمل بلوت بانيشر الصحي...",
    sku: "AU_BBC1",
    type: "standard",
  },
  {
    barcode: "BBC2",
    id: "au-hhc1b",
    name: "Hormone Harmony Health Supplement",
    nameAr: "مكمل هرمون هارموني الصحي",
    sku: "AU_HHC1",
    type: "standard",
  },
]

const navRows = [
  { active: false, icon: PackageIcon, label: "Inventory", labelAr: "المخزون" },
  { active: true, icon: TagIcon, label: "Products", labelAr: "المنتجات" },
  { active: false, icon: FolderIcon, label: "Orders", labelAr: "الطلبات" },
  { active: false, icon: ActivityIcon, label: "Reports", labelAr: "التقارير" },
]

const aiSuggestions = [
  { icon: SearchIcon, key: "auditPrompt" },
  { icon: RefreshCwIcon, key: "standardizePrompt" },
  { icon: FolderIcon, key: "bundlePrompt" },
] satisfies Array<{
  icon: React.ElementType
  key: "auditPrompt" | "bundlePrompt" | "standardizePrompt"
}>

export function SkuManagementBackground({
  rtl = false,
}: BackgroundImplementationProps) {
  const copy = rtl ? rtlCopy : ltrCopy

  return (
    <div
      aria-label={rtl ? "خلفية إدارة رموز SKU" : "SKU management background"}
      className={cn("sku-management-canvas", rtl && "is-rtl")}
      dir={rtl ? "rtl" : "ltr"}
      role="group"
    >
      <div className="sku-management-horizon" />
      <section
        className="sku-management-shell sku-management-gap"
        data-gap="layout/composition pattern"
        data-gap-id="sku-management-workspace-shell"
      >
        <SkuSideRail copy={copy} rtl={rtl} />
        <SkuTableWorkspace copy={copy} rtl={rtl} />
        <SkuAssistantPanel copy={copy} />
      </section>
    </div>
  )
}

export function SkuManagementRtlBackground() {
  return <SkuManagementBackground rtl />
}

function SkuSideRail({ copy, rtl }: { copy: SkuCopy; rtl: boolean }) {
  return (
    <aside
      aria-label={copy.inventory}
      className="sku-side-rail sku-management-gap"
      data-gap="component"
      data-gap-id="sku-sidebar-navigation"
    >
      <div className="sku-rail-toolbar">
        <Button aria-label="Toggle sidebar" size="icon-xs" type="button" variant="ghost">
          <PanelLeftIcon />
        </Button>
      </div>

      <div className="sku-rail-search">
        <span>{copy.inventory}</span>
        <ChevronDownIcon aria-hidden="true" />
      </div>

      <nav aria-label={copy.products} className="sku-rail-nav">
        {navRows.map(({ active, icon: Icon, label, labelAr }) => (
          <span className={cn("sku-rail-row", active && "is-active")} key={label}>
            <Icon aria-hidden="true" />
            <span>{rtl ? labelAr : label}</span>
          </span>
        ))}
      </nav>

      <div className="sku-rail-footer">
        <span>{copy.archive}</span>
        <MoreHorizontalIcon aria-hidden="true" />
      </div>
    </aside>
  )
}

function SkuTableWorkspace({ copy, rtl }: { copy: SkuCopy; rtl: boolean }) {
  return (
    <main
      className="sku-table-shell sku-management-gap"
      data-gap="component"
      data-gap-id="sku-table-workflow"
      data-gap-severity="approximation"
    >
      <header className="sku-table-titlebar">
        <div className="sku-title-lockup">
          <span
            className="sku-title-icon sku-management-gap"
            data-gap="icon asset"
            data-gap-id="sku-product-icons"
            data-gap-severity="approximation"
          >
            <TagIcon aria-hidden="true" />
          </span>
          <h3>{copy.skus}</h3>
        </div>

        <div className="sku-action-row">
          <Button size="sm" type="button" variant="outline">
            <UploadIcon data-icon="inline-start" />
            {copy.export}
          </Button>
          <Button size="sm" type="button" variant="outline">
            <DownloadIcon data-icon="inline-start" />
            {copy.import}
          </Button>
          <Button size="sm" type="button">
            <PlusIcon data-icon="inline-start" />
            {copy.create}
          </Button>
        </div>
      </header>

      <section className="sku-table-controls" aria-label={copy.filters}>
        <div className="sku-tab-actions">
          <ButtonGroup
            aria-label={copy.filters}
            className="sku-tabs"
            role="tablist"
            size="sm"
          >
            <ButtonGroupItem
              aria-pressed="true"
              aria-selected="true"
              className="sku-tab-item"
              role="tab"
            >
              <span>{copy.all}</span>
              <Badge color="neutral" number={59} showNumber size="xs" />
            </ButtonGroupItem>
            {[copy.standard, copy.bundle, copy.mystery, copy.archived].map((tab) => (
              <ButtonGroupItem
                aria-pressed="false"
                aria-selected="false"
                className="sku-tab-item"
                key={tab}
                role="tab"
              >
                {tab}
              </ButtonGroupItem>
            ))}
          </ButtonGroup>
          <span className="sku-tabs-divider" />
          <Button aria-label={copy.create} size="icon-xs" type="button" variant="ghost">
            <PlusIcon />
          </Button>
        </div>

        <div className="sku-filter-row">
          <Input
            className="sku-search-field"
            controlClassName="sku-search-control"
            hasHelperText={false}
            hasInformationIcon={false}
            hasLabel={false}
            leadingIcon={<SearchIcon />}
            placeholder={copy.search}
            readOnly
            size="md"
          />
          <Button className="sku-filter-button" size="sm" type="button" variant="outline">
            <FilterIcon data-icon="inline-start" />
            {copy.filters}
          </Button>
          <Button aria-label="Refresh" size="icon-sm" type="button" variant="outline">
            <RefreshCwIcon />
          </Button>
        </div>
      </section>

      <SkuDataTable copy={copy} rtl={rtl} />
    </main>
  )
}

function SkuDataTable({ copy, rtl }: { copy: SkuCopy; rtl: boolean }) {
  return (
    <section
      aria-label={copy.skus}
      className="sku-data-table sku-management-gap"
      data-gap="component"
      data-gap-id="sku-data-table"
      data-gap-severity="approximation"
      role="table"
    >
      <div className="sku-table-head" role="row">
        <span role="columnheader">
          <Checkbox aria-label={copy.selectedRows} />
        </span>
        <span role="columnheader">{copy.skuDescription}</span>
        <span role="columnheader">{copy.type}</span>
        <span role="columnheader">{copy.barcode}</span>
        <span role="columnheader">{copy.dimensions}</span>
        <span role="columnheader">{copy.weight}</span>
      </div>

      <div className="sku-table-body" role="rowgroup">
        {skuRows.map((row) => (
          <div className="sku-table-row" key={row.id} role="row">
            <span role="cell">
              <Checkbox aria-label={row.sku} />
            </span>
            <span className="sku-description-cell" role="cell">
              <Badge badgeStyle="light" className="sku-code-chip" color="blue" size="xs">
                {row.sku}
              </Badge>
              <span className="sku-product-name">{rtl ? row.nameAr : row.name}</span>
            </span>
            <span role="cell">
              <Badge badgeStyle="light" color="neutral" size="sm">
                {row.type === "bundle" ? copy.bundle : copy.standard}
              </Badge>
            </span>
            <span role="cell">{row.barcode}</span>
            <span role="cell">{row.dimensions || ""}</span>
            <span role="cell">{row.weight || ""}</span>
          </div>
        ))}
      </div>

      <footer className="sku-table-footer">
        <p>{copy.selectedRows}</p>
        <div className="sku-pagination">
          <span>{copy.rowsPerPage}</span>
          <Select
            className="sku-page-size-select"
            defaultSelectValue="50"
            hasHelperText={false}
            hasInformationIcon={false}
            hasLabel={false}
            hasLeadingIcon={false}
            hasTrailingIcon={false}
            size="md"
            triggerProps={{ "aria-label": copy.rowsPerPage }}
            value="50"
          >
            <SelectMenuItem label="50" selected value="50" />
          </Select>
          <span>{copy.page}</span>
          <div className="sku-page-buttons">
            <Button aria-label="First page" size="icon-sm" type="button" variant="outline">
              <ChevronLeftIcon data-rtl-flip="true" />
            </Button>
            <Button aria-label="Previous page" size="icon-sm" type="button" variant="outline">
              <ChevronLeftIcon data-rtl-flip="true" />
            </Button>
            <Button aria-label="Next page" size="icon-sm" type="button" variant="outline">
              <ChevronRightIcon data-rtl-flip="true" />
            </Button>
            <Button aria-label="Last page" size="icon-sm" type="button" variant="outline">
              <ChevronRightIcon data-rtl-flip="true" />
            </Button>
          </div>
        </div>
      </footer>
    </section>
  )
}

function SkuAssistantPanel({ copy }: { copy: SkuCopy }) {
  return (
    <aside
      aria-label={copy.aiIntro}
      className="sku-ai-panel sku-management-gap"
      data-gap="component"
      data-gap-id="sku-ai-assistant-panel"
    >
      <header className="sku-ai-header">
        <Button aria-label="AI assistant" size="icon-sm" type="button" variant="soft">
          <SparklesIcon />
        </Button>
        <ActivityIcon aria-hidden="true" />
        <PanelLeftIcon aria-hidden="true" />
      </header>

      <div className="sku-ai-spacer" />

      <section className="sku-ai-empty-state">
        <span className="sku-ai-spark">
          <SparklesIcon aria-hidden="true" />
        </span>
        <h4>{copy.aiIntro}</h4>
        <ul>
          {aiSuggestions.map(({ icon: Icon, key }) => (
            <li key={key}>
              <Icon aria-hidden="true" />
              <span>{copy[key]}</span>
            </li>
          ))}
        </ul>
      </section>

      <footer className="sku-ai-composer">
        <Tag
          className="sku-ai-product-pill"
          icon={<TagIcon aria-hidden="true" />}
          size="xs"
          type="icon"
        >
          {copy.productTag}
        </Tag>
        <p>{copy.aiPlaceholder}</p>
        <div className="sku-ai-composer-actions">
          <div>
            <Button aria-label="Add" size="icon-sm" type="button" variant="ghost">
              <PlusIcon />
            </Button>
            <Button aria-label="Tune" size="icon-sm" type="button" variant="ghost">
              <SlidersHorizontalIcon />
            </Button>
          </div>
          <div>
            <span>{copy.aiAuto}</span>
            <ChevronDownIcon aria-hidden="true" />
            <Button aria-label="Send" disabled size="icon-sm" type="button">
              <ChevronRightIcon data-rtl-flip="true" />
            </Button>
          </div>
        </div>
      </footer>
    </aside>
  )
}
