import {
  React,
  Avatar,
  AvatarFallback,
  Badge,
  Button,
  ChevronDownIcon,
  Input,
  cn,
} from "../shared"
import {
  BellIcon,
  BotIcon,
  ChevronUpIcon,
  CloudIcon,
  KeyRoundIcon,
} from "lucide-react"
import "./styles.css"

type Locale = "en" | "ar"
type ProviderStatus = "enabled" | "disabled"
type ProviderId = "openai" | "anthropic" | "cloud-ai" | "llama" | "cohere" | "hugging-face"

type ProviderRow = {
  byok?: boolean
  configured?: boolean
  expanded?: boolean
  id: ProviderId
  name: string
  region?: string
  status: ProviderStatus
  tokens?: string
}

const providerRows: ProviderRow[] = [
  {
    byok: true,
    configured: true,
    expanded: true,
    id: "openai",
    name: "OpenAI",
    region: "US East",
    status: "enabled",
    tokens: "1,200",
  },
  { id: "anthropic", name: "Anthropic", status: "disabled" },
  {
    byok: false,
    configured: true,
    id: "cloud-ai",
    name: "Cloud AI",
    region: "US East",
    status: "enabled",
    tokens: "300",
  },
  {
    byok: false,
    configured: true,
    id: "llama",
    name: "Llama 3",
    region: "US East",
    status: "enabled",
    tokens: "300",
  },
  { id: "cohere", name: "Cohere", status: "disabled" },
  {
    byok: true,
    configured: true,
    id: "hugging-face",
    name: "Hugging Face",
    region: "Global",
    status: "enabled",
    tokens: "450",
  },
]

const copy = {
  en: {
    breadcrumbRoot: "banhaten",
    breadcrumbModel: "my-LLM",
    tabs: ["Portals", "Optimizer", "Configurations"],
    user: "John Doe",
    title: "Manage Inference Providers",
    subtitle: "Configure and monitor your active inference providers.",
    columns: {
      provider: "Provider",
      status: "Status",
      configured: "Configured",
      byok: "BYOK",
      region: "Region Override",
      tokens: "Token Last 7 Days",
    },
    enabled: "Enabled",
    disabled: "Disabled",
    yes: "active",
    no: "inactive",
    enableProvider: "Enable Provider",
    enableProviderBody:
      "Upon activation, it efficiently processes requests for optimal performance and accuracy.",
    bringKey: "Bring Your Own Key",
    bringKeyBody: "Use your own API key for this provider.",
    regionRestriction: "Region Restriction",
    regionRestrictionBody:
      "Certain regions may have restricted access to specific features or data.",
    apiKey: "sk-2u****************8234",
    regionValue: "US East (N. Virginia) (us-east-1)",
    regions: {
      "US East": "US East",
      Global: "Global",
    },
  },
  ar: {
    breadcrumbRoot: "بانهاتن",
    breadcrumbModel: "نموذج الاستدلال",
    tabs: ["المدخلات", "المحسن", "الإعدادات"],
    user: "جون دو",
    title: "إدارة مزودي الاستدلال",
    subtitle: "قم بتكوين ومراقبة مزودي الاستدلال النشطين.",
    columns: {
      provider: "المزود",
      status: "الحالة",
      configured: "مهيأ",
      byok: "مفتاحك",
      region: "تجاوز المنطقة",
      tokens: "الرموز آخر 7 أيام",
    },
    enabled: "مفعل",
    disabled: "معطل",
    yes: "نشط",
    no: "غير نشط",
    enableProvider: "تفعيل المزود",
    enableProviderBody:
      "بعد التفعيل، يعالج الطلبات بكفاءة للحصول على أفضل أداء ودقة.",
    bringKey: "استخدام مفتاحك الخاص",
    bringKeyBody: "استخدم مفتاح API الخاص بك لهذا المزود.",
    regionRestriction: "تقييد المنطقة",
    regionRestrictionBody:
      "قد تكون بعض المناطق مقيدة الوصول إلى ميزات أو بيانات محددة.",
    apiKey: "sk-2u****************8234",
    regionValue: "شرق الولايات المتحدة (فرجينيا الشمالية) (us-east-1)",
    regions: {
      "US East": "شرق الولايات المتحدة",
      Global: "عالمي",
    },
  },
} satisfies Record<Locale, Record<string, unknown>>

const providerColumnKeys = [
  "provider",
  "status",
  "configured",
  "byok",
  "region",
  "tokens",
] as const

export function InferenceProvidersBackground() {
  return <InferenceProvidersScene locale="en" />
}

export function InferenceProvidersRtlBackground() {
  return <InferenceProvidersScene locale="ar" />
}

function InferenceProvidersScene({ locale }: { locale: Locale }) {
  const isRtl = locale === "ar"
  const t = copy[locale]

  return (
    <div
      aria-label={
        isRtl
          ? "خلفية مزودي الاستدلال"
          : "Inference Providers Background"
      }
      className="inference-canvas"
      dir={isRtl ? "rtl" : "ltr"}
      role="group"
    >
      <div
        className="inference-app-frame inference-approx"
        data-gap="approximation"
        data-gap-id="top-navigation-and-sidebar"
      >
        <div className="inference-topbar">
          <div className="inference-breadcrumb">
            <span>{String(t.breadcrumbRoot)}</span>
            <ChevronDownIcon aria-hidden="true" />
            <span className="inference-breadcrumb__slash">/</span>
            <strong>{String(t.breadcrumbModel)}</strong>
            <ChevronDownIcon aria-hidden="true" />
          </div>

          <div className="inference-account">
            <Button aria-label="Notifications" size="icon-sm" variant="ghost">
              <BellIcon />
            </Button>
            <span className="inference-account__divider" />
            <Avatar className="inference-account__avatar" size="sm">
              <AvatarFallback size="sm">JD</AvatarFallback>
            </Avatar>
            <strong>{String(t.user)}</strong>
          </div>

          <nav className="inference-tabs" aria-label="Model sections">
            {(t.tabs as string[]).map((tab, index) => (
              <a
                aria-current={index === 2 ? "page" : undefined}
                className={cn(index === 2 && "is-active")}
                href="#background-inference-providers"
                key={tab}
              >
                {tab}
              </a>
            ))}
          </nav>
        </div>
      </div>

      <aside className="inference-side-rail" aria-hidden="true">
        <ChevronUpIcon />
        <span className="is-selected" />
        <ChevronUpIcon />
      </aside>

      <section
        className="inference-panel inference-gap"
        data-gap="layout/composition pattern"
        data-gap-id="settings-workspace-shell"
      >
        <header className="inference-panel__header">
          <h3>{String(t.title)}</h3>
          <p>{String(t.subtitle)}</p>
        </header>

        <div
          aria-label={String(t.title)}
          className="inference-provider-table inference-gap"
          data-gap="component"
          data-gap-id="expandable-provider-table"
          role="table"
        >
          <div className="inference-table-row inference-table-row--header" role="row">
            {providerColumnKeys.map((key) => (
              <div className="inference-table-cell" key={key} role="columnheader">
                {String((t.columns as Record<string, string>)[key])}
              </div>
            ))}
          </div>

          {providerRows.map((provider) => (
            <ProviderTableBlock key={provider.id} locale={locale} provider={provider} />
          ))}
        </div>
      </section>
    </div>
  )
}

function ProviderTableBlock({
  locale,
  provider,
}: {
  locale: Locale
  provider: ProviderRow
}) {
  const t = copy[locale]

  return (
    <React.Fragment>
      <div
        className={cn(
          "inference-table-row",
          provider.expanded && "is-expanded"
        )}
        role="row"
      >
        <div className="inference-table-cell inference-provider-cell" role="cell">
          <ProviderMark id={provider.id} />
          <span>{provider.name}</span>
          {provider.expanded ? (
            <ChevronUpIcon className="inference-provider-chevron" aria-hidden="true" />
          ) : null}
        </div>
        <div className="inference-table-cell" role="cell">
          <Badge
            badgeStyle="light"
            color={provider.status === "enabled" ? "green" : "neutral"}
          >
            {provider.status === "enabled" ? String(t.enabled) : String(t.disabled)}
          </Badge>
        </div>
        <DotCell active={provider.configured} label={String(provider.configured ? t.yes : t.no)} />
        <DotCell active={provider.byok} label={String(provider.byok ? t.yes : t.no)} muted={!provider.byok} />
        <div className="inference-table-cell" role="cell">
          {provider.region
            ? String((t.regions as Record<string, string>)[provider.region])
            : null}
        </div>
        <div className="inference-table-cell" role="cell">
          {provider.tokens}
        </div>
      </div>

      {provider.expanded ? (
        <div className="inference-provider-details" role="row">
          <SettingRow
            body={String(t.enableProviderBody)}
            title={String(t.enableProvider)}
          />
          <SettingRow
            body={String(t.bringKeyBody)}
            required
            title={String(t.bringKey)}
          >
            <Input
              aria-label={String(t.bringKey)}
              className="inference-setting-input [--bh-input-width:100%]"
              hasHelperText={false}
              hasLabel={false}
              readOnly
              size="lg"
              value={String(t.apiKey)}
            />
          </SettingRow>
          <SettingRow
            body={String(t.regionRestrictionBody)}
            title={String(t.regionRestriction)}
          >
            <Input
              aria-label={String(t.regionRestriction)}
              className="inference-setting-input [--bh-input-width:100%]"
              hasHelperText={false}
              hasLabel={false}
              readOnly
              size="lg"
              value={String(t.regionValue)}
            />
          </SettingRow>
        </div>
      ) : null}
    </React.Fragment>
  )
}

function DotCell({
  active,
  label,
  muted = false,
}: {
  active?: boolean
  label: string
  muted?: boolean
}) {
  return (
    <div className="inference-table-cell inference-dot-cell" role="cell">
      {typeof active === "boolean" ? (
        <span
          aria-label={label}
          className={cn("inference-status-dot", active && "is-active", muted && "is-muted")}
          role="img"
        />
      ) : null}
    </div>
  )
}

function SettingRow({
  body,
  children,
  required = false,
  title,
}: {
  body: string
  children?: React.ReactNode
  required?: boolean
  title: string
}) {
  return (
    <section className="inference-setting-row">
      <div className="inference-setting-row__copy">
        <h4>
          {title}
          {required ? <span aria-hidden="true"> *</span> : null}
        </h4>
        <p>{body}</p>
      </div>
      <SwitchControl />
      {children ? (
        <div
          className="inference-setting-row__field inference-approx"
          data-gap="approximation"
          data-gap-id="status-and-field-compositions"
        >
          {children}
        </div>
      ) : null}
    </section>
  )
}

function SwitchControl() {
  return (
    <button
      aria-checked="true"
      aria-label="Enabled"
      className="inference-switch inference-gap"
      data-gap="component"
      data-gap-id="switch-control"
      role="switch"
      type="button"
    >
      <span />
    </button>
  )
}

function ProviderMark({ id }: { id: ProviderId }) {
  if (id === "openai") {
    return (
      <span
        className="inference-provider-mark inference-provider-mark--openai inference-approx"
        data-gap="approximation"
        data-gap-id="provider-brand-marks"
        aria-hidden="true"
      >
        <BotIcon />
      </span>
    )
  }

  if (id === "cloud-ai") {
    return (
      <span
        className="inference-provider-mark inference-provider-mark--cloud inference-approx"
        data-gap="approximation"
        data-gap-id="provider-brand-marks"
        aria-hidden="true"
      >
        <CloudIcon />
      </span>
    )
  }

  if (id === "cohere") {
    return (
      <span
        className="inference-provider-mark inference-provider-mark--cohere inference-approx"
        data-gap="approximation"
        data-gap-id="provider-brand-marks"
        aria-hidden="true"
      >
        AI
      </span>
    )
  }

  if (id === "hugging-face") {
    return (
      <span
        className="inference-provider-mark inference-provider-mark--hugging inference-approx"
        data-gap="approximation"
        data-gap-id="provider-brand-marks"
        aria-hidden="true"
      >
        HF
      </span>
    )
  }

  return (
    <span
      className={cn(
        "inference-provider-mark inference-approx",
        id === "anthropic" && "inference-provider-mark--anthropic",
        id === "llama" && "inference-provider-mark--llama"
      )}
      data-gap="approximation"
      data-gap-id="provider-brand-marks"
      aria-hidden="true"
    >
      {id === "anthropic" ? <KeyRoundIcon /> : <span />}
    </span>
  )
}
