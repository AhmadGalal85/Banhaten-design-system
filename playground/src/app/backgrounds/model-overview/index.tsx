import {
  Button,
  SearchIcon,
  XIcon,
} from "../shared"
import "./styles.css"

const modelCatalogRows = [
  {
    accent: "neutral",
    model: "GPT-4.2",
    provider: "OpenAI",
    task: "Code Gen",
  },
  {
    accent: "red",
    model: "Claude Opus 4.0",
    provider: "Anthropic",
    task: "Complex reasoning",
  },
  {
    accent: "google",
    model: "Gemini Pro",
    provider: "Google",
    task: "Document analysis",
  },
  {
    accent: "blue",
    model: "Llama 3",
    provider: "Meta",
    task: "Cost control",
  },
]

const modelOverviewMetrics = [
  { label: "Release date", value: "Nov 18, 2025" },
  { label: "Context window", value: "256k tokens" },
  { label: "Latency", value: "1.1s" },
]

const modelOverviewProperties = [
  { label: "Created Date in Platform", value: "Feb 12, 2026" },
  { label: "Best task", value: "Data Analysis" },
  { label: "Provider", value: "Mistral AI" },
]

const mistralMarkPixels = [
  { color: "gold", x: 1, y: 1 },
  { color: "gold", x: 5, y: 1 },
  { color: "gold", x: 1, y: 2 },
  { color: "amber", x: 2, y: 2 },
  { color: "amber", x: 4, y: 2 },
  { color: "gold", x: 5, y: 2 },
  { color: "amber", x: 1, y: 3 },
  { color: "amber", x: 2, y: 3 },
  { color: "ink", x: 3, y: 3 },
  { color: "amber", x: 4, y: 3 },
  { color: "amber", x: 5, y: 3 },
  { color: "red", x: 1, y: 4 },
  { color: "red", x: 2, y: 4 },
  { color: "red", x: 4, y: 4 },
  { color: "red", x: 5, y: 4 },
  { color: "red", x: 0, y: 5 },
  { color: "red", x: 1, y: 5 },
  { color: "red", x: 2, y: 5 },
  { color: "red", x: 3, y: 5 },
  { color: "red", x: 4, y: 5 },
  { color: "red", x: 5, y: 5 },
]

export function ModelOverviewBackground() {
  return (
    <div
      aria-label="Model Overview Background"
      className="model-overview-canvas"
      role="group"
    >
      <ModelCatalogBackdrop />

      <article
        className="model-overview-modal model-overview-gap"
        data-gap="component"
        data-gap-id="model-overview-detail-panel"
      >
        <header className="model-overview-header">
          <h3>Model overview</h3>
          <Button
            aria-label="Close model overview"
            className="model-overview-close"
            size="icon-xl"
            type="button"
            variant="outline"
          >
            <XIcon />
          </Button>
        </header>

        <section className="model-overview-identity">
          <span
            aria-label="Temporary Mistral logo approximation"
            className="model-overview-logo-ring model-overview-gap"
            data-gap="icon asset"
            data-gap-id="mistral-logo"
            role="img"
          >
            <MistralApproxMark />
          </span>
          <div className="model-overview-identity__copy">
            <h4>Mistral Large</h4>
            <p>Mistral AI</p>
          </div>
        </section>

        <section className="model-overview-body">
          <p>
            Mistral Large is a powerful language model optimized for reasoning and
            structured data analysis. It delivers strong performance on analytical
            tasks while maintaining efficient latency for large-scale AI workflows.
          </p>
        </section>

        <section
          aria-label="Accuracy metric"
          className="model-overview-accuracy model-overview-gap"
          data-gap="component"
        >
          <div>
            <h5>Accuracy</h5>
            <p>StructuredQA benchmark</p>
          </div>
          <strong>96%</strong>
        </section>

        <section
          aria-label="Model metrics"
          className="model-overview-stat-grid"
        >
          {modelOverviewMetrics.map((metric) => (
            <ModelMetricCard key={metric.label} {...metric} />
          ))}
        </section>

        <dl
          aria-label="Model details"
          className="model-overview-properties model-overview-gap"
          data-gap="component"
        >
          {modelOverviewProperties.map((property) => (
            <ModelPropertyRow key={property.label} {...property} />
          ))}
        </dl>
      </article>
    </div>
  )
}

function ModelCatalogBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="model-overview-backdrop model-overview-gap"
      data-gap="token"
      data-gap-id="modal-over-background-scene"
    >
      <div className="model-overview-catalog">
        <div
          className="model-overview-hero-card model-overview-gap"
          data-gap="image asset"
          data-gap-id="blurred-hero-and-provider-list"
        >
          <div className="model-overview-hero-scene">
            <span className="model-overview-hero-mist" />
            <MistralApproxMark variant="ghost" />
          </div>
        </div>

        <div className="model-overview-search-row model-overview-gap">
          <SearchIcon />
          <span>Search</span>
        </div>

        <div className="model-overview-list-head">
          <span>Model</span>
          <span>Task</span>
        </div>

        <div className="model-overview-list">
          {modelCatalogRows.map((row) => (
            <div className="model-overview-list-row" key={row.model}>
              <span
                className="model-overview-provider-dot model-overview-gap"
                data-accent={row.accent}
              />
              <span>
                <strong>{row.model}</strong>
                <small>{row.provider}</small>
              </span>
              <span>{row.task}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function MistralApproxMark({
  variant = "default",
}: {
  variant?: "default" | "ghost"
}) {
  return (
    <span className="model-overview-mark" data-variant={variant}>
      {mistralMarkPixels.map((pixel) => (
        <span
          className="model-overview-mark__pixel"
          data-color={pixel.color}
          key={`${pixel.x}-${pixel.y}-${pixel.color}`}
          style={{ gridColumn: pixel.x + 1, gridRow: pixel.y }}
        />
      ))}
    </span>
  )
}

function ModelMetricCard({
  label,
  value,
}: {
  label: string
  value: string
}) {
  return (
    <article className="model-overview-stat-card model-overview-gap">
      <span>{label}</span>
      <strong>{value}</strong>
    </article>
  )
}

function ModelPropertyRow({
  label,
  value,
}: {
  label: string
  value: string
}) {
  return (
    <div className="model-overview-property-row">
      <dt>{label}</dt>
      <dd>{value}</dd>
    </div>
  )
}
