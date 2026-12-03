import * as React from "react"
import {
  ArrowBack as ArrowBackIcon,
  ArrowForward as ArrowForwardIcon,
  Check as CheckIcon,
  Code as CodeIcon,
  ContentCopy as ContentCopyIcon,
  GridView as GridViewIcon,
  ViewQuilt as ViewQuiltIcon,
  Visibility as VisibilityIcon,
} from "@nine-thirty-five/material-symbols-react/rounded/500"

import { Breadcrumbs } from "@/banban-components/Breadcrumbs"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { CardSurface } from "@/components/ui/card"
import {
  SegmentedControl,
  SegmentedControlItem,
} from "@/components/ui/segmented-control"

import { templates, type TemplateDefinition } from "./catalog"
import { TemplateCanvas } from "./template-canvas"
import { getTemplateCode } from "./template-code"
import { getTemplateHref } from "./template-route"

type DetailMode = "preview" | "code"

export function TemplateDetailPage({ template }: { template: TemplateDefinition }) {
  const [mode, setMode] = React.useState<DetailMode>("preview")
  const [copied, setCopied] = React.useState(false)
  const templateIndex = templates.findIndex((item) => item.id === template.id)
  const previousTemplate = templates[templateIndex - 1]
  const nextTemplate = templates[templateIndex + 1]

  React.useEffect(() => {
    setMode("preview")
    setCopied(false)
  }, [template.id])

  async function copyCode() {
    await copyText(getTemplateCode(template))
    setCopied(true)
    window.setTimeout(() => setCopied(false), 1800)
  }

  return (
    <article className="bh-template-detail">
      <Breadcrumbs
        aria-label="Template breadcrumb"
        items={[
          { label: "Templates", href: "#templates" },
          { label: template.category },
          { label: template.title, current: true },
        ]}
        maxItems={3}
        overflowLabel="More"
        separator="chevron"
      />

      <header className="bh-template-detail__header">
        <div className="bh-template-detail__heading">
          <div className="bh-template-detail__eyebrow">
            <Badge badgeStyle="light" color="purple">
              {template.category}
            </Badge>
            <Badge badgeStyle="outline" color="neutral">
              {template.kind}
            </Badge>
            <span>
              Template {templateIndex + 1} of {templates.length}
            </span>
          </div>
          <h1 dir="auto">{template.title}</h1>
          <p dir="auto">{template.description}</p>
        </div>
        <div className="bh-template-detail__header-actions">
          <Button asChild variant="secondary">
            <a href="#templates">
              <GridViewIcon aria-hidden="true" />
              All templates
            </a>
          </Button>
          <Button onClick={copyCode}>
            {copied ? <CheckIcon aria-hidden="true" /> : <ContentCopyIcon aria-hidden="true" />}
            {copied ? "Copied" : "Copy starter"}
          </Button>
        </div>
      </header>

      <nav aria-label="Move between templates" className="bh-template-detail__pager">
        {previousTemplate ? (
          <Button asChild size="md" variant="ghost">
            <a href={getTemplateHref(previousTemplate.id)}>
              <ArrowBackIcon aria-hidden="true" data-rtl-flip="true" />
              <span className="bh-template-detail__pager-copy">
                <small>Previous</small>
                <strong>{previousTemplate.title}</strong>
              </span>
            </a>
          </Button>
        ) : (
          <span />
        )}
        {nextTemplate ? (
          <Button asChild size="md" variant="ghost">
            <a href={getTemplateHref(nextTemplate.id)}>
              <span className="bh-template-detail__pager-copy bh-template-detail__pager-copy--end">
                <small>Next</small>
                <strong>{nextTemplate.title}</strong>
              </span>
              <ArrowForwardIcon aria-hidden="true" data-rtl-flip="true" />
            </a>
          </Button>
        ) : (
          <span />
        )}
      </nav>

      <section aria-label={`${template.title} preview`} className="bh-template-detail__showcase">
        <div className="bh-template-detail__toolbar">
          <div>
            <span className="bh-template-detail__toolbar-icon">
              <ViewQuiltIcon aria-hidden="true" />
            </span>
            <div>
              <strong>{mode === "preview" ? "Full template" : "Starter code"}</strong>
              <span>
                {mode === "preview"
                  ? "One design, shown at full content width"
                  : "A minimal Banhaten composition to adapt"}
              </span>
            </div>
          </div>
          <SegmentedControl
            aria-label="Template view"
            density="compact"
            onValueChange={(value) => {
              if (value === "preview" || value === "code") setMode(value)
            }}
            type="single"
            value={mode}
          >
            <SegmentedControlItem value="preview">
              <VisibilityIcon aria-hidden="true" />
              Preview
            </SegmentedControlItem>
            <SegmentedControlItem value="code">
              <CodeIcon aria-hidden="true" />
              Code
            </SegmentedControlItem>
          </SegmentedControl>
        </div>

        {mode === "preview" ? (
          <div className="bh-template-detail__viewport" data-kind={template.kind}>
            <TemplateCanvas expanded template={template} />
          </div>
        ) : (
          <div className="bh-template-detail__code-wrap">
            <Button onClick={copyCode} size="sm" variant="secondary">
              {copied ? <CheckIcon aria-hidden="true" /> : <ContentCopyIcon aria-hidden="true" />}
              {copied ? "Copied" : "Copy code"}
            </Button>
            <pre className="bh-template-code" tabIndex={0}>
              <code>{getTemplateCode(template)}</code>
            </pre>
          </div>
        )}
      </section>

      <section aria-label="Template details" className="bh-template-detail__notes">
        <CardSurface className="bh-template-detail__note">
          <h2>Built with</h2>
          <p>Existing Banhaten components used in this composition.</p>
          <div className="bh-template-detail__badges">
            {template.components.map((component) => (
              <Badge badgeStyle="light" color="neutral" key={component}>
                {component}
              </Badge>
            ))}
          </div>
        </CardSurface>
        <CardSurface className="bh-template-detail__note">
          <h2>Included sections</h2>
          <p>The content structure represented by this starting point.</p>
          <ol className="bh-template-detail__items">
            {template.items.map((item, index) => (
              <li key={item}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <strong dir="auto">{item}</strong>
              </li>
            ))}
          </ol>
        </CardSurface>
        <CardSurface className="bh-template-detail__note">
          <h2>Research references</h2>
          <p>Pattern libraries studied for this template’s task and anatomy.</p>
          <div className="bh-template-detail__badges">
            {template.references.map((reference) => (
              <Badge badgeStyle="outline" color="neutral" key={reference}>
                {reference}
              </Badge>
            ))}
          </div>
        </CardSurface>
      </section>
    </article>
  )
}

async function copyText(value: string) {
  if (navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(value)
    return
  }

  const textarea = document.createElement("textarea")
  textarea.value = value
  textarea.setAttribute("readonly", "")
  textarea.style.position = "fixed"
  textarea.style.opacity = "0"
  document.body.append(textarea)
  textarea.select()
  document.execCommand("copy")
  textarea.remove()
}
