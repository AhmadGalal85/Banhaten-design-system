import { PopoverDemo } from "../../../registry/examples/popover-demo"
import {
  popoverAlignments,
  popoverOffsets,
  popoverSides,
  popoverSizes,
  popoverTokenNames,
  popoverUseCases,
} from "./shared/specs"
import {
  ComponentPageHeader,
  SectionHeader,
  TokenReadout,
  type Direction,
} from "./shared/inspector"
import { RegistryComponentDocs } from "./shared/registry-docs"

export function PopoverPage({
  direction,
  tokens,
}: {
  direction: Direction
  tokens: Record<string, string>
}) {
  return (
    <section id="popover" data-direction={direction} className="pb-8">
      <ComponentPageHeader
        title="Popover"
        description="Token-built floating content primitive for filters, settings, actions, small and large contextual surfaces, text and icon triggers, focus behavior, arrow alignment, offsets, and RTL."
      />

      <RegistryComponentDocs componentId="popover" omitSections={["visualReference"]} />

      <section id="popover-reference-matrix" className="border-b border-border py-8">
        <SectionHeader
          title="Reference Matrix"
          description="Every requested reference case is rendered with the Popover primitive and existing Banhaten Button, Input, Checkbox, Select, Toggle, Menu, and Badge components."
        />
        <div className="mt-5 overflow-auto rounded-md border border-border bg-card p-4">
          <PopoverDemo />
        </div>
      </section>

      <section id="popover-contract" className="grid gap-5 border-b border-border py-8 lg:grid-cols-3">
        <CapabilityCard
          title="Placement"
          items={[...popoverSides, ...popoverAlignments]}
        />
        <CapabilityCard title="Sizing" items={[...popoverSizes, ...popoverOffsets]} />
        <div className="rounded-md border border-border bg-card p-4">
          <h3 className="text-sm font-semibold">Use Cases</h3>
          <div className="mt-3 flex flex-wrap gap-2">
            {popoverUseCases.map((item) => (
              <span
                className="rounded-md border border-border bg-background px-2 py-1 text-xs font-medium"
                key={item}
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section id="popover-tokens" className="pt-8">
        <SectionHeader
          title="Token Contract"
          description="Popover surfaces, arrows, widths, gaps, and offsets resolve through Banhaten component aliases."
        />
        <div className="mt-5 rounded-md border border-border bg-card p-4">
          <TokenReadout
            rows={popoverTokenNames.map((tokenName) => [
              tokenName,
              tokens[tokenName] || "-",
            ])}
          />
        </div>
      </section>
    </section>
  )
}

function CapabilityCard({
  items,
  title,
}: {
  items: {
    description: string
    id: string
    label: string
  }[]
  title: string
}) {
  return (
    <div className="rounded-md border border-border bg-card p-4">
      <h3 className="text-sm font-semibold">{title}</h3>
      <div className="mt-3 grid gap-3">
        {items.map((item) => (
          <div className="rounded-md border border-border bg-background p-3" key={item.id}>
            <p className="text-sm font-medium">{item.label}</p>
            <p className="mt-1 text-xs leading-5 text-muted-foreground">
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}
