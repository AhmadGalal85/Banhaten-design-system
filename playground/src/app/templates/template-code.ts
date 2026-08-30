import type { TemplateDefinition } from "./catalog"

export function getTemplateCode(template: TemplateDefinition) {
  const componentName = `${toPascalCase(template.title)}Template`
  const items = JSON.stringify(template.items)
  const title = JSON.stringify(template.title)
  const description = JSON.stringify(template.description)
  const category = JSON.stringify(template.category)
  const action = JSON.stringify(template.action)
  const primaryValue = JSON.stringify(template.primaryValue)
  const secondaryValue = JSON.stringify(template.secondaryValue)

  if (template.kind === "widget") {
    return `import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { CardSurface } from "@/components/ui/card"

const items = ${items} as const

export function ${componentName}() {
  return (
    <CardSurface
      aria-label={${title}}
      className="grid w-full max-w-[var(--bh-popover-lg-width)] gap-[var(--bh-space-xl-12)] p-[var(--bh-space-3xl-16)]"
    >
      {/* Preview composition: ${template.components.join(", ")} */}
      <div className="flex items-center justify-between gap-[var(--bh-space-md-8)]">
        <strong>${template.title}</strong>
        <Badge badgeStyle="light" color="sky">${template.category}</Badge>
      </div>
      <div>
        <strong className="block text-[length:var(--bh-text-heading-md-semibold-font-size)]">
          ${template.primaryValue}
        </strong>
        <span className="text-[length:var(--bh-text-body-xs-regular-font-size)] text-[var(--bh-content-subtle)]">
          ${template.secondaryValue}
        </span>
      </div>
      <div className="grid gap-[var(--bh-space-md-8)]">
        {items.map((item) => <span key={item}>{item}</span>)}
      </div>
      <Button className="justify-self-start" size="sm">${template.action}</Button>
    </CardSurface>
  )
}`
  }

  return `import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { CardSurface } from "@/components/ui/card"

const template = {
  action: ${action},
  category: ${category},
  description: ${description},
  items: ${items},
  primaryValue: ${primaryValue},
  secondaryValue: ${secondaryValue},
  title: ${title},
} as const

export function ${componentName}() {
  return (
    <section
      aria-labelledby="${template.id}-title"
      className="grid gap-[var(--bh-space-5xl-24)]"
    >
      {/* Preview composition: ${template.components.join(", ")} */}
      <header className="grid justify-items-start gap-[var(--bh-space-md-8)]">
        <Badge badgeStyle="light" color="blue">{template.category}</Badge>
        <h1
          className="m-0 text-[length:var(--bh-text-heading-lg-semibold-font-size)]"
          id="${template.id}-title"
        >
          {template.title}
        </h1>
        <p className="m-0 text-[var(--bh-content-subtle)]">
          {template.description}
        </p>
      </header>

      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,var(--bh-space-13xl-160)),1fr))] gap-[var(--bh-space-xl-12)]">
        {template.items.map((item, index) => (
          <CardSurface
            className="grid gap-[var(--bh-space-xs-4)] p-[var(--bh-space-3xl-16)]"
            key={item}
          >
            <span className="text-[length:var(--bh-text-body-xs-medium-font-size)]">
              {item}
            </span>
            <strong>{index === 0 ? template.primaryValue : template.secondaryValue}</strong>
          </CardSurface>
        ))}
      </div>

      <Button className="justify-self-start" size="sm">{template.action}</Button>
    </section>
  )
}`
}

function toPascalCase(value: string) {
  return value
    .replace(/[^a-zA-Z0-9]+(.)/g, (_, character: string) => character.toUpperCase())
    .replace(/^[a-z]/, (character) => character.toUpperCase())
}
