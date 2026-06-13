import * as React from "react"
import {
  ComponentInspector,
  ComponentPageHeader,
  ControlGroup,
  InspectorPropertyRows,
  PropertySection,
  SectionHeader,
  ZoomControl,
  ZoomStage,
} from "./shared/inspector"
import { RegistryComponentDocs } from "./shared/registry-docs"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Button } from "@/components/ui/button"
import {
  accordionSizes,
  accordionVariants,
  type AccordionSize,
  type AccordionVariant,
} from "./shared/specs"

export function AccordionPage({ tokens }: { tokens: Record<string, string> }) {
  return (
    <section id="accordion" className="border-b border-border py-8">
                <ComponentPageHeader
                  title="Accordion"
                  description="Focused inspection page for disclosure variants, spacing, trigger rhythm, content padding, and RTL alignment."
                />

      <RegistryComponentDocs componentId="accordion" />
                <AccordionZoomInspector tokens={tokens} />
    
                <SectionHeader
                  title="Accordion"
                  description="Single, multiple, disabled, bordered, card, soft, compact, large, and RTL disclosure patterns."
                />
    
                <div className="mt-5 grid gap-5 xl:grid-cols-[minmax(0,0.9fr)_minmax(0,1fr)]">
                  <div className="rounded-md border border-border bg-card p-4">
                    <h3 className="text-sm font-semibold">Single</h3>
                    <Accordion
                      data-audit-accordion
                      data-variant="bordered"
                      data-size="default"
                      className="mt-4"
                      type="single"
                      collapsible
                      defaultValue="support"
                      variant="bordered"
                    >
                      <AccordionItem value="support">
                        <AccordionTrigger>What support channels are included?</AccordionTrigger>
                        <AccordionContent>
                          Email, chat, and priority escalation are available. Critical
                          production issues receive the fastest response window.
                        </AccordionContent>
                      </AccordionItem>
                      <AccordionItem value="billing">
                        <AccordionTrigger>Can billing details be changed?</AccordionTrigger>
                        <AccordionContent>
                          Admins can update billing profiles, tax details, and renewal
                          preferences from account settings.
                        </AccordionContent>
                      </AccordionItem>
                      <AccordionItem value="security">
                        <AccordionTrigger>How is access controlled?</AccordionTrigger>
                        <AccordionContent>
                          Role-based permissions, audit logs, and two-step account
                          protection are supported by default.
                        </AccordionContent>
                      </AccordionItem>
                    </Accordion>
                  </div>
    
                  <div className="rounded-md border border-border bg-card p-4">
                    <h3 className="text-sm font-semibold">Variants</h3>
                    <div className="mt-4 grid gap-4 md:grid-cols-2">
                      {accordionVariants.map((variant) => (
                        <AccordionVariantPreview
                          key={variant.id}
                          variant={variant.id}
                          label={variant.label}
                          arabic={variant.arabic}
                        />
                      ))}
                    </div>
                  </div>
                </div>
    
                <div className="mt-5 grid gap-5 xl:grid-cols-3">
                  <div className="rounded-md border border-border bg-card p-4">
                    <h3 className="text-sm font-semibold">Sizes</h3>
                    <div className="mt-4 grid gap-4">
                      {accordionSizes.map((size) => (
                        <AccordionSizePreview key={size.id} size={size.id} label={size.label} />
                      ))}
                    </div>
                  </div>
    
                  <div className="rounded-md border border-border bg-card p-4">
                    <h3 className="text-sm font-semibold">Multiple And Disabled</h3>
                    <Accordion
                      data-audit-accordion
                      data-variant="cards"
                      data-size="default"
                      className="mt-4"
                      type="multiple"
                      defaultValue={["email", "security"]}
                      variant="cards"
                    >
                      <AccordionItem value="email">
                        <AccordionTrigger>Email notifications</AccordionTrigger>
                        <AccordionContent>
                          Product updates and workspace summaries can stay open with
                          other sections.
                        </AccordionContent>
                      </AccordionItem>
                      <AccordionItem value="security">
                        <AccordionTrigger>Security alerts</AccordionTrigger>
                        <AccordionContent>
                          Critical account events remain visible while another panel is
                          expanded.
                        </AccordionContent>
                      </AccordionItem>
                      <AccordionItem value="premium" disabled>
                        <AccordionTrigger>Premium workflows</AccordionTrigger>
                        <AccordionContent>
                          Disabled items keep layout and spacing while preventing
                          interaction.
                        </AccordionContent>
                      </AccordionItem>
                    </Accordion>
                  </div>
    
                  <div dir="rtl" className="rounded-md border border-border bg-card p-4">
                    <h3 className="text-sm font-semibold">RTL</h3>
                    <Accordion
                      data-audit-accordion
                      data-variant="soft"
                      data-size="default"
                      className="mt-4"
                      type="single"
                      collapsible
                      defaultValue="reset"
                      variant="soft"
                    >
                      <AccordionItem value="reset">
                        <AccordionTrigger>كيف يمكنني إعادة تعيين كلمة المرور؟</AccordionTrigger>
                        <AccordionContent>
                          افتح صفحة تسجيل الدخول، اختر نسيت كلمة المرور، ثم اتبع
                          الرابط الذي يصل إلى بريدك الإلكتروني.
                        </AccordionContent>
                      </AccordionItem>
                      <AccordionItem value="plan">
                        <AccordionTrigger>هل يمكنني تغيير خطة الاشتراك؟</AccordionTrigger>
                        <AccordionContent>
                          نعم، يمكن للمسؤول تعديل الخطة والفوترة من إعدادات الحساب.
                        </AccordionContent>
                      </AccordionItem>
                    </Accordion>
                  </div>
                </div>
              </section>
  )
}

function AccordionZoomInspector({ tokens }: { tokens: Record<string, string> }) {
  const [variant, setVariant] = React.useState<AccordionVariant>("bordered")
  const [size, setSize] = React.useState<AccordionSize>("default")
  const [zoom, setZoom] = React.useState(1.4)
  const selectedVariant =
    accordionVariants.find((item) => item.id === variant) || accordionVariants[0]
  const selectedSize =
    accordionSizes.find((item) => item.id === size) || accordionSizes[1]

  return (
    <ComponentInspector
      id="accordion-inspector"
      description="Inspect one accordion variant at a larger scale with trigger height, content padding, borders, and item shadow."
      canvasTitle="Accordion Canvas"
      canvasSummary={`${selectedVariant.label} / ${selectedSize.label}`}
      selectedNode="Accordion"
      controls={
        <>
          <ControlGroup label="Variant">
            {accordionVariants.map((item) => (
              <Button
                key={item.id}
                type="button"
                variant={variant === item.id ? "default" : "outline"}
                size="sm"
                onClick={() => setVariant(item.id)}
              >
                {item.label}
              </Button>
            ))}
          </ControlGroup>
          <ControlGroup label="Size">
            {accordionSizes.map((item) => (
              <Button
                key={item.id}
                type="button"
                variant={size === item.id ? "default" : "outline"}
                size="sm"
                onClick={() => setSize(item.id)}
              >
                {item.label}
              </Button>
            ))}
          </ControlGroup>
          <ZoomControl value={zoom} onChange={setZoom} min={1} max={2.5} />
        </>
      }
      properties={
        <>
          <PropertySection title="Component">
            <InspectorPropertyRows
              rows={[
                ["Variant", selectedVariant.label],
                ["Size", selectedSize.label],
                ["Type", "Single / collapsible"],
              ]}
            />
          </PropertySection>

          <PropertySection title="Geometry">
            <InspectorPropertyRows
              rows={[
                ["Trigger padding", selectedSize.expectedTriggerPadding],
                ["Border", tokens["--border"] || "-"],
                ["Surface", tokens["--card"] || "-"],
                ["Muted fill", tokens["--muted"] || "-"],
              ]}
            />
          </PropertySection>

          <PropertySection title="Effects">
            <InspectorPropertyRows
              rows={[
                ["Item shadow", tokens["--shadow-accordion-item"] || "-"],
                ["Focus ring", tokens["--ring"] || "-"],
              ]}
            />
          </PropertySection>
        </>
      }
    >
      <ZoomStage zoom={zoom} baseWidth={360} baseHeight={210}>
        <Accordion
          data-audit-accordion
          data-variant={variant}
          data-size={size}
          type="single"
          collapsible
          defaultValue="zoom-item"
          variant={variant}
          size={size}
          className="w-[320px]"
        >
          <AccordionItem value="zoom-item">
            <AccordionTrigger>{selectedVariant.label} item</AccordionTrigger>
            <AccordionContent>
              The preview keeps the real installed spacing, shadow, and
              content rhythm.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="second">
            <AccordionTrigger>Secondary item</AccordionTrigger>
            <AccordionContent>
              A second item shows separation and collapsed rhythm.
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </ZoomStage>
    </ComponentInspector>
  )
}

function AccordionVariantPreview({
  variant,
  label,
  arabic,
}: {
  variant: AccordionVariant
  label: string
  arabic: string
}) {
  return (
    <div>
      <div className="mb-2 flex items-center justify-between gap-3">
        <p className="text-sm font-medium">{label}</p>
        <p dir="rtl" className="text-xs text-muted-foreground">
          {arabic}
        </p>
      </div>
      <Accordion
        data-audit-accordion
        data-variant={variant}
        data-size="default"
        type="single"
        collapsible
        defaultValue={`${variant}-item`}
        variant={variant}
      >
        <AccordionItem value={`${variant}-item`}>
          <AccordionTrigger>{label} item</AccordionTrigger>
          <AccordionContent>
            Rendered with the installed Accordion component and the{" "}
            {variant} variant contract.
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value={`${variant}-second`}>
          <AccordionTrigger>Secondary item</AccordionTrigger>
          <AccordionContent>
            The spacing, border, shadow, and content rhythm are measured in the
            audit table.
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  )
}

function AccordionSizePreview({
  size,
  label,
}: {
  size: AccordionSize
  label: string
}) {
  return (
    <Accordion
      data-audit-accordion
      data-variant="bordered"
      data-size={size}
      type="single"
      collapsible
      defaultValue={`${size}-item`}
      variant="bordered"
      size={size}
    >
      <AccordionItem value={`${size}-item`}>
        <AccordionTrigger>{label}</AccordionTrigger>
        <AccordionContent>
          Size {size} keeps the same alignment and animation behavior.
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  )
}
