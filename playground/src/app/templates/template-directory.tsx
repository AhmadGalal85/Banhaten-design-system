import * as React from "react"
import {
  ArrowRightIcon,
  LayoutTemplateIcon,
  SearchIcon,
  SearchXIcon,
  SparklesIcon,
} from "lucide-react"

import { EmptyState } from "@/banban-components/EmptyState"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { CardSurface } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Select, SelectMenuItem } from "@/components/ui/select"

import {
  getTemplateCountByCategory,
  templateCategories,
  templates,
  type TemplateCategory,
  type TemplateDefinition,
  type TemplateKind,
} from "./catalog"
import { getTemplateHref } from "./template-route"

const kindFilters = ["all", "page", "flow", "widget"] as const
type KindFilter = (typeof kindFilters)[number]

export function TemplateDirectory() {
  const [category, setCategory] = React.useState<TemplateCategory | "All">("All")
  const [kind, setKind] = React.useState<KindFilter>("all")
  const [query, setQuery] = React.useState("")

  const filteredTemplates = React.useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase()

    return templates.filter((template) => {
      if (category !== "All" && template.category !== category) return false
      if (kind !== "all" && template.kind !== kind) return false
      if (!normalizedQuery) return true

      return [
        template.title,
        template.description,
        template.category,
        template.kind,
        ...template.components,
        ...template.items,
      ]
        .join(" ")
        .toLowerCase()
        .includes(normalizedQuery)
    })
  }, [category, kind, query])

  const groupedTemplates = React.useMemo(
    () =>
      templateCategories
        .map((groupCategory) => ({
          category: groupCategory,
          templates: filteredTemplates.filter(
            (template) => template.category === groupCategory
          ),
        }))
        .filter((group) => group.templates.length > 0),
    [filteredTemplates]
  )

  function resetFilters() {
    setCategory("All")
    setKind("all")
    setQuery("")
  }

  return (
    <div className="bh-template-directory">
      <header className="bh-template-directory__hero">
        <Badge badgeStyle="light" color="purple" type="leading-icon">
          <SparklesIcon aria-hidden="true" />
          Templates
        </Badge>
        <div className="bh-template-directory__title-row">
          <div>
            <h1 dir="auto">Choose a template</h1>
            <p dir="auto">
              Browse the catalog by name, then open one design on its own page at
              a readable size.
            </p>
          </div>
          <div aria-label="Catalog summary" className="bh-template-directory__summary">
            <strong>{templates.length}</strong>
            <span>templates across {templateCategories.length} categories</span>
          </div>
        </div>
      </header>

      <CardSurface className="bh-template-directory__filters">
        <Input
          aria-label="Search templates"
          className="bh-template-directory__search"
          hasLabel={false}
          leadingIcon={<SearchIcon aria-hidden="true" />}
          onChange={(event) => setQuery(event.currentTarget.value)}
          placeholder="Search by template or component"
          value={query}
        />
        <Select
          aria-label="Template category"
          className="bh-template-directory__select"
          hasLabel={false}
          onValueChange={(value) => {
            if (value === "All" || isTemplateCategory(value)) setCategory(value)
          }}
          placeholder="All categories"
          selectValue={category}
          value={category === "All" ? "All categories" : category}
        >
          <SelectMenuItem label="All categories" value="All" />
          {templateCategories.map((item) => (
            <SelectMenuItem
              addonText={String(getTemplateCountByCategory(item))}
              key={item}
              label={item}
              value={item}
            />
          ))}
        </Select>
        <Select
          aria-label="Template type"
          className="bh-template-directory__select"
          hasLabel={false}
          onValueChange={(value) => {
            if (isKindFilter(value)) setKind(value)
          }}
          placeholder="All types"
          selectValue={kind}
          value={kind === "all" ? "All types" : capitalize(kind)}
        >
          {kindFilters.map((item) => (
            <SelectMenuItem
              key={item}
              label={item === "all" ? "All types" : capitalize(item)}
              value={item}
            />
          ))}
        </Select>
      </CardSurface>

      <div className="bh-template-directory__result-bar">
        <p aria-live="polite" dir="auto">
          <strong>{filteredTemplates.length}</strong> matching templates
        </p>
        {category !== "All" || kind !== "all" || query ? (
          <Button onClick={resetFilters} size="xs" variant="ghost-primary">
            Clear filters
          </Button>
        ) : null}
      </div>

      {groupedTemplates.length ? (
        <div className="bh-template-directory__groups">
          {groupedTemplates.map((group) => (
            <section
              aria-labelledby={`template-category-${slugify(group.category)}`}
              className="bh-template-directory__group"
              key={group.category}
            >
              <header className="bh-template-directory__group-heading">
                <div>
                  <h2 id={`template-category-${slugify(group.category)}`}>
                    {group.category}
                  </h2>
                  <p>{categoryDescriptions[group.category]}</p>
                </div>
                <Badge badgeStyle="light" color="neutral">
                  {group.templates.length}
                </Badge>
              </header>
              <CardSurface className="bh-template-directory__list">
                {group.templates.map((template) => (
                  <TemplateCatalogRow key={template.id} template={template} />
                ))}
              </CardSurface>
            </section>
          ))}
        </div>
      ) : (
        <CardSurface className="bh-template-directory__empty">
          <EmptyState
            actions={[{ label: "Clear filters", onAction: resetFilters }]}
            description="Try a broader category, type, or component name."
            icon={<SearchXIcon aria-hidden="true" />}
            title="No templates match"
          />
        </CardSurface>
      )}
    </div>
  )
}

function TemplateCatalogRow({ template }: { template: TemplateDefinition }) {
  const catalogIndex = templates.findIndex((item) => item.id === template.id) + 1

  return (
    <article className="bh-template-directory__row">
      <span aria-hidden="true" className="bh-template-directory__row-index">
        {String(catalogIndex).padStart(2, "0")}
      </span>
      <span aria-hidden="true" className="bh-template-directory__row-icon">
        <LayoutTemplateIcon />
      </span>
      <div className="bh-template-directory__row-copy">
        <h3 dir="auto">{template.title}</h3>
        <p dir="auto">{template.description}</p>
      </div>
      <div className="bh-template-directory__row-meta">
        <Badge badgeStyle="light" color="blue">
          {template.kind}
        </Badge>
        <span>{template.components.length} components</span>
      </div>
      <Button asChild size="sm" variant="secondary">
        <a href={getTemplateHref(template.id)}>
          View template
          <ArrowRightIcon aria-hidden="true" data-icon="inline-end" data-rtl-flip="true" />
        </a>
      </Button>
    </article>
  )
}

const categoryDescriptions: Record<TemplateCategory, string> = {
  Authentication: "Account access, invitations, registration, and recovery.",
  Dashboards: "High-level product, sales, team, and system overviews.",
  Finance: "Money movement, cards, wallets, rates, and savings flows.",
  Commerce: "Products, carts, checkout, orders, and storefront management.",
  Data: "Indexes, detail views, imports, logs, and review queues.",
  Collaboration: "Teams, conversations, projects, and shared work.",
  Operations: "Schedules, incidents, hiring, shipments, and planning.",
  "Settings & Admin": "Profile, security, billing, members, and integrations.",
  "Marketing & Content": "Campaigns, publishing, assets, and launch work.",
  Widgets: "Focused metrics and status modules for larger pages.",
}

function isTemplateCategory(value: string): value is TemplateCategory {
  return templateCategories.includes(value as TemplateCategory)
}

function isKindFilter(value: string): value is KindFilter {
  return kindFilters.includes(value as KindFilter)
}

function capitalize(value: TemplateKind) {
  return `${value.charAt(0).toUpperCase()}${value.slice(1)}`
}

function slugify(value: string) {
  return value.toLowerCase().replaceAll(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")
}
