import {
  Button,
  ChevronDownIcon,
  ChevronRightIcon,
  Code2Icon,
  DatabaseIcon,
  InfoIcon,
  LinkIcon,
  React,
  cn,
} from "../shared"
import "./styles.css"

type MoraAttioCopy = {
  announcement: string
  seeMore: string
  nav: Array<{ label: string; menu?: boolean }>
  login: string
  signUp: string
  breadcrumb: string
  title: string
  heroBody: string
  requestConnector: string
  overviewTitle: string
  overviewBody: string
  overviewNote: string
  syncTitle: string
  syncBody: string
  setupTitle: string
  setupItems: string[]
  meta: Array<{
    icon: React.ElementType
    label: string
    value: string
  }>
  resourcesTitle: string
  resources: Array<{
    icon: React.ElementType
    label: string
  }>
}

const ltrCopy: MoraAttioCopy = {
  announcement: "Introducing Mora",
  seeMore: "See more",
  nav: [
    { label: "Platform", menu: true },
    { label: "Solutions", menu: true },
    { label: "Customers" },
    { label: "Resources", menu: true },
    { label: "Pricing" },
  ],
  login: "Login",
  signUp: "Sign up",
  breadcrumb: "Integrations",
  title: "Attio",
  heroBody:
    "Attio is a modern CRM for contacts, companies, deals, and pipeline activity teams track.",
  requestConnector: "Request Connector",
  overviewTitle: "Overview",
  overviewBody:
    "Attio is a customer relationship management (CRM) platform. Connect Attio in Mora to analyze that data alongside the rest of your stack.",
  overviewNote: "This connector is live in Mora today.",
  syncTitle: "Sync with Mora",
  syncBody:
    "Mora syncs Attio data into your warehouse on a schedule. Ask questions in plain English without writing SQL. Supported capabilities include API-configurable sync settings, delete capture, column hashing for sensitive fields, and column- and table-level data blocking.",
  setupTitle: "Setup",
  setupItems: [
    "In Mora, open Connections and choose Add connection.",
    "Select Attio and sign in with OAuth when prompted.",
    "Name your connection and pick the destination schema Mora should use.",
    "Run Save & test to start the initial sync.",
    "Once sync completes, ask Mora questions against your Attio CRM data.",
  ],
  meta: [
    { icon: DatabaseIcon, label: "Category", value: "CRM" },
    { icon: LinkIcon, label: "Type", value: "Connector" },
  ],
  resourcesTitle: "Resources",
  resources: [
    { icon: LinkIcon, label: "Website" },
    { icon: Code2Icon, label: "Documentation" },
    { icon: InfoIcon, label: "Support" },
  ],
}

const rtlCopy: MoraAttioCopy = {
  announcement: "نقدم Mora",
  seeMore: "اعرف المزيد",
  nav: [
    { label: "المنصة", menu: true },
    { label: "الحلول", menu: true },
    { label: "العملاء" },
    { label: "الموارد", menu: true },
    { label: "الأسعار" },
  ],
  login: "تسجيل الدخول",
  signUp: "إنشاء حساب",
  breadcrumb: "التكاملات",
  title: "Attio",
  heroBody:
    "Attio هو CRM حديث لتتبع جهات الاتصال والشركات والصفقات ونشاط خطوط المبيعات.",
  requestConnector: "طلب الموصل",
  overviewTitle: "نظرة عامة",
  overviewBody:
    "Attio منصة لإدارة علاقات العملاء. اربط Attio في Mora لتحليل هذه البيانات مع بقية أدوات فريقك.",
  overviewNote: "هذا الموصل متاح في Mora اليوم.",
  syncTitle: "المزامنة مع Mora",
  syncBody:
    "تزامن Mora بيانات Attio إلى مستودع البيانات وفق جدول زمني. اطرح الأسئلة بلغة طبيعية من دون كتابة SQL. تشمل الإمكانات إعدادات مزامنة عبر API، والتقاط الحذف، وتشفير الأعمدة الحساسة، وحظر البيانات على مستوى الأعمدة والجداول.",
  setupTitle: "الإعداد",
  setupItems: [
    "في Mora، افتح الاتصالات واختر إضافة اتصال.",
    "اختر Attio وسجل الدخول عبر OAuth عند الطلب.",
    "سم الاتصال واختر مخطط الوجهة الذي ستستخدمه Mora.",
    "شغل الحفظ والاختبار لبدء المزامنة الأولى.",
    "بعد اكتمال المزامنة، اسأل Mora عن بيانات CRM في Attio.",
  ],
  meta: [
    { icon: DatabaseIcon, label: "الفئة", value: "CRM" },
    { icon: LinkIcon, label: "النوع", value: "موصل" },
  ],
  resourcesTitle: "الموارد",
  resources: [
    { icon: LinkIcon, label: "الموقع" },
    { icon: Code2Icon, label: "الوثائق" },
    { icon: InfoIcon, label: "الدعم" },
  ],
}

export function MoraAttioIntegrationBackground({ rtl = false }: { rtl?: boolean }) {
  const copy = rtl ? rtlCopy : ltrCopy

  return (
    <div
      aria-label={rtl ? "خلفية تكامل Attio في Mora" : "Mora Attio Integration Background"}
      className={cn("mora-attio-canvas", rtl && "is-rtl")}
      dir={rtl ? "rtl" : "ltr"}
      role="group"
    >
      <section
        className="mora-attio-browser mora-attio-gap"
        data-gap="layout/composition pattern"
        data-gap-id="mora-marketing-page-shell"
      >
        <div className="mora-attio-announcement">
          <strong>{copy.announcement}</strong>
          <span>{copy.seeMore}</span>
          <ChevronRightIcon aria-hidden="true" data-rtl-flip="true" />
        </div>

        <header
          className="mora-attio-nav mora-attio-gap"
          data-gap="component"
          data-gap-id="mora-marketing-navigation"
          data-gap-severity="approximation"
        >
          <MoraLogo />
          <nav aria-label={rtl ? "تنقل Mora" : "Mora navigation"}>
            {copy.nav.map((item) => (
              <a href="#background-mora-attio-integration" key={item.label}>
                <span>{item.label}</span>
                {item.menu ? <ChevronDownIcon aria-hidden="true" /> : null}
              </a>
            ))}
          </nav>
          <div className="mora-attio-actions">
            <Button size="sm" type="button" variant="outline">
              {copy.login}
            </Button>
            <Button className="mora-attio-dark-button" size="sm" type="button">
              {copy.signUp}
            </Button>
          </div>
        </header>

        <main className="mora-attio-page">
          <section className="mora-attio-hero" aria-label={copy.title}>
            <div className="mora-attio-hero-copy">
              <div className="mora-attio-breadcrumb">
                <span>{copy.breadcrumb}</span>
                <span>/</span>
                <span
                  className="mora-attio-mini-icon mora-attio-gap"
                  data-gap="icon asset"
                  data-gap-id="mora-attio-brand-assets"
                  data-gap-severity="approximation"
                >
                  <AttioGlyph />
                </span>
                <strong>{copy.title}</strong>
              </div>

              <span
                className="mora-attio-app-icon mora-attio-gap"
                data-gap="icon asset"
                data-gap-id="mora-attio-brand-assets"
                data-gap-severity="approximation"
              >
                <AttioGlyph />
              </span>

              <h1>{copy.title}</h1>
              <p>{copy.heroBody}</p>
              <Button className="mora-attio-dark-button" size="sm" type="button">
                {copy.requestConnector}
              </Button>
            </div>
          </section>

          <div
            aria-hidden="true"
            className="mora-attio-watermark mora-attio-gap"
            data-gap="token"
            data-gap-id="mora-watermark-pattern"
            data-gap-severity="approximation"
          />

          <section className="mora-attio-lower">
            <article
              className="mora-attio-document mora-attio-gap"
              data-gap="component"
              data-gap-id="connector-documentation-layout"
              data-gap-severity="approximation"
            >
              <h2>{copy.overviewTitle}</h2>
              <p>{copy.overviewBody}</p>
              <p>{copy.overviewNote}</p>

              <h2>{copy.syncTitle}</h2>
              <p>{copy.syncBody}</p>

              <h2>{copy.setupTitle}</h2>
              <ul>
                {copy.setupItems.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>

            <aside
              aria-label={copy.resourcesTitle}
              className="mora-attio-sidebar mora-attio-gap"
              data-gap="component"
              data-gap-id="connector-resource-sidebar"
              data-gap-severity="approximation"
            >
              {copy.meta.map(({ icon: Icon, label, value }) => (
                <div className="mora-attio-meta-group" key={label}>
                  <h3>{label}</h3>
                  <p>
                    <Icon aria-hidden="true" />
                    <span>{value}</span>
                  </p>
                </div>
              ))}

              <div className="mora-attio-meta-group">
                <h3>{copy.resourcesTitle}</h3>
                <div className="mora-attio-resource-list">
                  {copy.resources.map(({ icon: Icon, label }) => (
                    <a href="#background-mora-attio-integration" key={label}>
                      <Icon aria-hidden="true" />
                      <span>{label}</span>
                    </a>
                  ))}
                </div>
              </div>

              <Button size="sm" type="button" variant="outline">
                {copy.requestConnector}
              </Button>
            </aside>
          </section>
        </main>
      </section>
    </div>
  )
}

export function MoraAttioIntegrationRtlBackground() {
  return <MoraAttioIntegrationBackground rtl />
}

function MoraLogo() {
  return (
    <a
      aria-label="Mora"
      className="mora-attio-logo mora-attio-gap"
      data-gap="icon asset"
      data-gap-id="mora-attio-brand-assets"
      data-gap-severity="approximation"
      href="#background-mora-attio-integration"
    >
      <span className="mora-attio-logo-mark" aria-hidden="true">
        <span />
        <span />
        <span />
      </span>
      <span className="mora-attio-logo-word">mora</span>
    </a>
  )
}

function AttioGlyph() {
  return (
    <span className="mora-attio-glyph" aria-hidden="true">
      <span />
      <span />
      <span />
    </span>
  )
}
