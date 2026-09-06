import { templates, type TemplateKind } from "./catalog"
import { TemplateThumbnail } from "./template-thumbnail"

export function TemplateDirectory({ kind = "page" }: { kind?: TemplateKind }) {
  return (
    <section
      aria-label={`${kind === "page" ? "Pages" : kind === "flow" ? "Flows" : "Widgets"} templates`}
      className="bh-template-directory bh-template-directory__grid"
    >
      {templates.filter((template) => template.kind === kind).map((template) => (
        <TemplateThumbnail key={template.id} template={template} />
      ))}
    </section>
  )
}
