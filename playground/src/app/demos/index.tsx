import { demos } from "./catalog"
import {
  DocsAnchorNav,
  DocsDemoCard,
  DocsSection,
} from "../../pages/shared/docs"
import { ComponentPageHeader } from "../../pages/shared/inspector"

export function DemosPage() {
  return (
    <div data-demos-page>
      <ComponentPageHeader
        title="Component demos"
        description="Components composed the way a product screen uses them. Each demo renders in light and dark side by side, switches to Arabic RTL, and shows the exact source on the Code tab."
      />

      <DocsAnchorNav
        items={demos.map((demo) => ({
          href: `#demos-${demo.id}`,
          label: demo.title,
        }))}
      />

      <p className="-mt-4 mb-8 max-w-3xl text-sm leading-6 text-muted-foreground">
        The LTR and RTL switch on each card changes the frame direction and the
        demo copy together. Component behavior in the demos is live.
      </p>

      {demos.map((demo) => (
        <DocsSection
          key={demo.id}
          id={`demos-${demo.id}`}
          title={demo.title}
          description={demo.description}
        >
          <DocsDemoCard
            id={`demos-${demo.id}-card`}
            title={`${demo.title} preview`}
            description={`Built from ${demo.components.join(", ")}.`}
            code={demo.source}
            stacked={demo.wide}
          >
            {(direction) => <demo.Demo direction={direction} />}
          </DocsDemoCard>
        </DocsSection>
      ))}
    </div>
  )
}
