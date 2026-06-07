import {
  Button,
  Checkbox,
  ChevronDownIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  ClockIcon,
  DatabaseIcon,
  FolderIcon,
  Grid2X2Icon,
  HomeIcon,
  Input,
  PanelLeftIcon,
  PlusIcon,
  SearchIcon,
  SparklesIcon,
  XIcon,
  cn,
} from "../shared"
import "./styles.css"

const dataSourceNavItems = [
  { icon: HomeIcon, label: "Home" },
  { icon: Grid2X2Icon, label: "Projects" },
  { icon: DatabaseIcon, label: "Data" },
]

const dataSourcePinnedItems = [
  "Global sales by region",
  "Quarterly P&L",
  "Create new analysis",
  "North America sales",
  "Refresh main dashboard",
  "EMEA sales this week",
  "APAC weekly sales",
]

const dataSourceRecentItems = [
  { icon: DatabaseIcon, label: "Redshift-TPCH500" },
  { icon: FolderIcon, label: "Quarterly P&L", active: true },
  { icon: DatabaseIcon, label: "BigQuery-TPCH1000" },
  { icon: DatabaseIcon, label: "Databricks-TPCH50" },
]

const dataSourceDatasetRows = [
  { label: "CUSTOMER", description: "No description" },
  { label: "LINEITEM", description: "Line items per order with quantity and pricing." },
  { label: "PART", description: "Product catalog with part specs and categories." },
]

export function DataSourceBrowserBackground() {
  return (
    <div
      aria-label="Data Source Browser Background"
      className="data-source-canvas"
      role="group"
    >
      <div
        className="data-source-window data-source-gap"
        data-gap="layout"
        data-gap-id="desktop-browser-and-app-shell-scene"
      >
        <div
          className="data-source-browser-chrome data-source-gap"
          data-gap="token"
          data-gap-id="browser-chrome-radius-and-elevation"
        >
          <div className="data-source-traffic" aria-hidden="true">
            <span className="is-red" />
            <span className="is-yellow" />
            <span className="is-green" />
          </div>

          <div className="data-source-chrome-controls data-source-gap" data-gap="icon asset">
            <Button size="icon-sm" variant="white" aria-label="Show sidebar">
              <PanelLeftIcon />
            </Button>
            <ChevronDownIcon aria-hidden="true" />
          </div>

          <div className="data-source-browser-arrows">
            <Button size="icon-sm" variant="white" aria-label="Back">
              <ChevronLeftIcon />
            </Button>
            <Button size="icon-sm" variant="white" aria-label="Forward">
              <ChevronRightIcon />
            </Button>
          </div>

          <div className="data-source-address data-source-gap" data-gap="token">
            <PanelLeftIcon aria-hidden="true" />
            <span>acme.com</span>
          </div>
        </div>

        <div className="data-source-app">
          <aside
            className="data-source-sidebar data-source-gap"
            data-gap="component"
            data-gap-id="sidebar-navigation-with-pinned-list"
          >
            <div className="data-source-workspace-row">
              <span
                className="data-source-logo data-source-gap"
                data-gap="icon asset"
                data-gap-id="programa-and-vendor-glyphs"
                aria-hidden="true"
              >
                <span />
              </span>
              <span className="data-source-workspace-name">Programa</span>
              <ChevronDownIcon aria-hidden="true" />
              <Button size="icon-xs" variant="ghost" aria-label="Collapse sidebar">
                <PanelLeftIcon />
              </Button>
              <Button size="icon-xs" variant="outline" aria-label="Create">
                <PlusIcon />
              </Button>
            </div>

            <Input
              aria-label="Quick Search"
              className="data-source-search [--bh-input-width:100%]"
              hasHelperText={false}
              hasLabel={false}
              leadingIcon={<SearchIcon aria-hidden="true" />}
              placeholder="Quick Search"
              readOnly
              size="md"
              value=""
            />

            <nav className="data-source-nav" aria-label="Reference navigation">
              {dataSourceNavItems.map(({ icon: Icon, label }) => (
                <a href="#background-data-source-browser" key={label}>
                  <Icon aria-hidden="true" />
                  <span>{label}</span>
                </a>
              ))}
            </nav>

            <section className="data-source-pinned">
              <div className="data-source-pinned-title">
                <span>Pinned</span>
                <ChevronDownIcon aria-hidden="true" />
              </div>
              <div className="data-source-pinned-list">
                {dataSourcePinnedItems.map((item, index) => (
                  <a
                    aria-current={index === 0 ? "page" : undefined}
                    href="#background-data-source-browser"
                    key={item}
                  >
                    {item}
                  </a>
                ))}
              </div>
            </section>
          </aside>

          <main className="data-source-main">
            <div
              className="data-source-tabbar data-source-gap"
              data-gap="component"
              data-gap-id="tab-strip-and-recent-menu"
            >
              <button className="data-source-tab data-source-tab--icon" type="button">
                <ClockIcon aria-hidden="true" />
              </button>
              <button className="data-source-tab" type="button">
                <DatabaseIcon aria-hidden="true" />
                <span>Snowflake-T...</span>
                <XIcon aria-hidden="true" />
              </button>
              <button className="data-source-tab" type="button">
                <FolderIcon aria-hidden="true" />
                <span>Quarterly P&amp;L</span>
                <XIcon aria-hidden="true" />
              </button>
            </div>

            <div
              className="data-source-recent-menu data-source-gap"
              data-gap="component"
              data-gap-id="tab-strip-and-recent-menu"
            >
              <p>Recently viewed</p>
              {dataSourceRecentItems.map(({ active, icon: Icon, label }) => (
                <button
                  className={cn("data-source-recent-row", active && "is-active")}
                  key={label}
                  type="button"
                >
                  <Icon aria-hidden="true" />
                  <span>{label}</span>
                  {active ? <ChevronRightIcon aria-hidden="true" /> : null}
                </button>
              ))}
            </div>

            <section className="data-source-detail" aria-label="Snowflake data source">
              <p className="data-source-section-label">Data</p>
              <div className="data-source-source-header">
                <span
                  className="data-source-snowflake data-source-gap"
                  data-gap="image asset"
                  data-gap-id="snowflake-logo"
                  aria-hidden="true"
                >
                  <SparklesIcon />
                </span>
                <div>
                  <h3>Snowflake-TPCH100</h3>
                  <p>Snowflake</p>
                </div>
                <span className="data-source-status" aria-label="Connected" />
              </div>

              <button className="data-source-secret-button" type="button">
                Configuration &amp; Stored secrets
              </button>

              <section className="data-source-datasets">
                <h4>Datasets</h4>
                <div
                  className="data-source-dataset-panel data-source-gap"
                  data-gap="component"
                  data-gap-id="dataset-list-panel"
                >
                  {dataSourceDatasetRows.map((row) => (
                    <label className="data-source-dataset-row" key={row.label}>
                      <Checkbox aria-label={row.label} />
                      <span>
                        <strong>{row.label}</strong>
                        <span>{row.description}</span>
                      </span>
                    </label>
                  ))}
                </div>
                <p className="data-source-dataset-count">3 datasets</p>
              </section>
            </section>
          </main>
        </div>
      </div>
    </div>
  )
}
