import { InfoIcon } from "lucide-react"

import { ComponentDocPage, type DocAlternative } from "./shared/component-doc-page"
import { Badge } from "@/components/ui/badge"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import {
  accordionSizes,
  accordionVariants,
  type AccordionSize,
  type AccordionVariant,
} from "./shared/specs"

const baseCode = `import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

export function AccordionBase() {
  return (
    <Accordion type="single" collapsible defaultValue="support">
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
    </Accordion>
  )
}`

const variantsCode = `{/* default | bordered | cards | soft */}
<Accordion type="single" collapsible defaultValue="bordered-item" variant="bordered">
  <AccordionItem value="bordered-item">
    <AccordionTrigger>Bordered item</AccordionTrigger>
    <AccordionContent>
      Rendered with the installed Accordion component and the bordered variant
      contract.
    </AccordionContent>
  </AccordionItem>
  <AccordionItem value="bordered-second">
    <AccordionTrigger>Secondary item</AccordionTrigger>
    <AccordionContent>
      The spacing, border, shadow, and content rhythm are measured in the audit
      table.
    </AccordionContent>
  </AccordionItem>
</Accordion>`

const sizesCode = `{/* sm | default | lg */}
<Accordion
  type="single"
  collapsible
  defaultValue="sm-item"
  size="sm"
  variant="bordered"
>
  <AccordionItem value="sm-item">
    <AccordionTrigger>Small</AccordionTrigger>
    <AccordionContent>
      Size sm keeps the same alignment and animation behavior.
    </AccordionContent>
  </AccordionItem>
</Accordion>`

const singleCode = `<Accordion type="single" collapsible defaultValue="support" variant="bordered">
  <AccordionItem value="support">
    <AccordionTrigger>Which support options are available?</AccordionTrigger>
    <AccordionContent>
      Email, chat, and priority escalation are available. Critical production
      issues receive the fastest response window.
    </AccordionContent>
  </AccordionItem>
  <AccordionItem value="billing">
    <AccordionTrigger>Can billing details be changed?</AccordionTrigger>
    <AccordionContent>
      Admins can update billing profiles, tax details, and renewal preferences
      from account settings.
    </AccordionContent>
  </AccordionItem>
  <AccordionItem value="security">
    <AccordionTrigger>How is access controlled?</AccordionTrigger>
    <AccordionContent>
      Role-based permissions, audit logs, and two-step account protection are
      supported by default.
    </AccordionContent>
  </AccordionItem>
</Accordion>`

const multipleCode = `<Accordion
  type="multiple"
  defaultValue={["email", "security"]}
  variant="cards"
>
  <AccordionItem value="email">
    <AccordionTrigger>Email notifications</AccordionTrigger>
    <AccordionContent>
      Product updates and workspace summaries can stay open with other sections.
    </AccordionContent>
  </AccordionItem>
  <AccordionItem value="security">
    <AccordionTrigger>Security alerts</AccordionTrigger>
    <AccordionContent>
      Critical account events remain visible while another panel is expanded.
    </AccordionContent>
  </AccordionItem>
  <AccordionItem value="premium" disabled>
    <AccordionTrigger>Premium workflows</AccordionTrigger>
    <AccordionContent>
      Disabled items keep layout and spacing while preventing interaction.
    </AccordionContent>
  </AccordionItem>
</Accordion>`

const autoDirectionCode = `<Accordion type="single" collapsible defaultValue="support" variant="bordered">
  <AccordionItem value="support">
    <AccordionTrigger>What multilingual support is available?</AccordionTrigger>
    <AccordionContent>
      Email, chat, and priority escalation are available.
    </AccordionContent>
  </AccordionItem>
  <AccordionItem value="arabic">
    <AccordionTrigger>هل يدعم المكون العربية؟</AccordionTrigger>
    <AccordionContent>
      نعم. يرث المكون اتجاه الصفحة، وتستخدم المسافات محاور منطقية لتعمل بشكل
      صحيح في الواجهات العربية والإنجليزية.
    </AccordionContent>
  </AccordionItem>
</Accordion>`

const rtlCode = `<div dir="rtl">
  <Accordion type="single" collapsible defaultValue="reset" variant="soft">
    <AccordionItem value="reset">
      <AccordionTrigger>كيف يمكنني إعادة تعيين كلمة المرور؟</AccordionTrigger>
      <AccordionContent>
        افتح صفحة تسجيل الدخول، اختر نسيت كلمة المرور، ثم اتبع الرابط الذي يصل
        إلى بريدك الإلكتروني.
      </AccordionContent>
    </AccordionItem>
    <AccordionItem value="plan">
      <AccordionTrigger>هل يمكنني تغيير خطة الاشتراك؟</AccordionTrigger>
      <AccordionContent>
        نعم، يمكن للمسؤول تعديل الخطة والفوترة من إعدادات الحساب.
      </AccordionContent>
    </AccordionItem>
  </Accordion>
</div>`

export function AccordionPage({ tokens }: { tokens: Record<string, string> }) {
  return (
    <ComponentDocPage
      componentId="accordion"
      title="Accordion"
      description="Disclosure lists with four surface variants, a three-step size scale, single and multiple expansion, disabled items, automatic per-item text direction, and RTL alignment."
      tokens={tokens}
      base={{
        children: (
          <Accordion
            data-audit-accordion
            data-variant="default"
            data-size="default"
            className="w-full max-w-xl"
            type="single"
            collapsible
            defaultValue="support"
          >
            <AccordionItem value="support">
              <AccordionTrigger>
                What support channels are included?
              </AccordionTrigger>
              <AccordionContent>
                Email, chat, and priority escalation are available. Critical
                production issues receive the fastest response window.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="billing">
              <AccordionTrigger>
                Can billing details be changed?
              </AccordionTrigger>
              <AccordionContent>
                Admins can update billing profiles, tax details, and renewal
                preferences from account settings.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        ),
        code: baseCode,
        description:
          "The default variant at the default size: hairline separators between items, no outer surface, and one panel open at a time.",
      }}
      anatomy={{
        description:
          "Measured from the trigger row, the element that carries the size scale and the variant's inline padding.",
        measureSelector: "[data-slot=accordion-trigger]",
        options: [
          {
            id: "size",
            label: "Size",
            values: accordionSizes.map((size) => ({
              id: size.id,
              label: size.id,
            })),
          },
          {
            id: "variant",
            label: "Variant",
            values: accordionVariants.map((variant) => ({
              id: variant.id,
              label: variant.label,
            })),
          },
        ],
        render: (selection) => (
          <Accordion
            className="w-[320px]"
            type="single"
            collapsible
            size={selection.size as AccordionSize}
            variant={selection.variant as AccordionVariant}
          >
            <AccordionItem value="anatomy">
              <AccordionTrigger>Label</AccordionTrigger>
              <AccordionContent>Content</AccordionContent>
            </AccordionItem>
          </Accordion>
        ),
      }}
      alternatives={accordionAlternatives}
    />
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

const iconBadgeCode = `import { InfoIcon } from "lucide-react"

<Accordion collapsible defaultValue="leave" type="single" variant="boxed">
  <AccordionItem value="leave">
    <AccordionTrigger badge={<Badge size="lg">New</Badge>} icon={<InfoIcon />}>
      How is annual leave calculated?
    </AccordionTrigger>
    <AccordionContent>
      Leave accrues monthly from your start date and rolls over up to ten days.
    </AccordionContent>
  </AccordionItem>
</Accordion>`

const accordionAlternatives: DocAlternative[] = [
  {
    id: "icon-badge",
    title: "Leading icon and badge",
    description:
      "`icon` puts a 24px subtle glyph before the title and indents the panel under the title; `badge` sits 6 after the title. `boxed` is the Figma name for the cards surface.",
    code: iconBadgeCode,
    children: (
      <Accordion className="max-w-[calc(var(--bh-space-19xl-384)+var(--bh-space-12xl-128))]" collapsible defaultValue="leave" type="single" variant="boxed">
        <AccordionItem value="leave">
          <AccordionTrigger badge={<Badge size="lg">New</Badge>} icon={<InfoIcon />}>
            How is annual leave calculated?
          </AccordionTrigger>
          <AccordionContent>
            Leave accrues monthly from your start date and rolls over up to ten days.
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    ),
  },
  {
    id: "variants",
    title: "Variants",
    description:
      "Default separators, a bordered card, individually elevated cards, and a soft tinted tray. Only the surface changes; the trigger rhythm is shared.",
    code: variantsCode,
    children: (
      <div className="grid w-full gap-4 md:grid-cols-2">
        {accordionVariants.map((variant) => (
          <AccordionVariantPreview
            key={variant.id}
            variant={variant.id}
            label={variant.label}
            arabic={variant.arabic}
          />
        ))}
      </div>
    ),
  },
  {
    id: "sizes",
    title: "Sizes",
    description:
      "sm, default, and lg change the trigger padding, content padding, and body type scale while keeping alignment and animation identical.",
    code: sizesCode,
    children: (
      <div className="grid w-full gap-4">
        {accordionSizes.map((size) => (
          <AccordionSizePreview
            key={size.id}
            size={size.id}
            label={size.label}
          />
        ))}
      </div>
    ),
  },
  {
    id: "single",
    title: "Single expansion",
    description:
      "`type=\"single\"` with `collapsible` keeps one panel open at a time and allows closing the last open panel.",
    code: singleCode,
    children: (
      <div className="w-full max-w-xl">
        <Accordion
          data-audit-accordion
          data-variant="bordered"
          data-size="default"
          type="single"
          collapsible
          defaultValue="support"
          variant="bordered"
        >
          <AccordionItem value="support">
            <AccordionTrigger>
              Which support options are available?
            </AccordionTrigger>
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
    ),
  },
  {
    id: "multiple-and-disabled",
    title: "Multiple and disabled",
    description:
      "`type=\"multiple\"` keeps several panels open at once. A disabled item keeps its layout and spacing while blocking pointer and keyboard interaction.",
    code: multipleCode,
    children: (
      <div className="w-full max-w-xl">
        <Accordion
          data-audit-accordion
          data-variant="cards"
          data-size="default"
          type="multiple"
          defaultValue={["email", "security"]}
          variant="cards"
        >
          <AccordionItem value="email">
            <AccordionTrigger>Email notifications</AccordionTrigger>
            <AccordionContent>
              Product updates and workspace summaries can stay open with other
              sections.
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
    ),
  },
  {
    id: "auto-direction",
    title: "Mixed content direction",
    description:
      "Each trigger and panel resolves its own `dir` from its text, so an Arabic question sits correctly inside an otherwise English list.",
    code: autoDirectionCode,
    children: (
      <div className="w-full max-w-xl">
        <Accordion
          data-audit-accordion
          data-variant="bordered"
          data-size="default"
          type="single"
          collapsible
          defaultValue="support"
          variant="bordered"
        >
          <AccordionItem value="support">
            <AccordionTrigger>
              What multilingual support is available?
            </AccordionTrigger>
            <AccordionContent>
              Email, chat, and priority escalation are available.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="arabic">
            <AccordionTrigger>هل يدعم المكون العربية؟</AccordionTrigger>
            <AccordionContent>
              نعم. يرث المكون اتجاه الصفحة، وتستخدم المسافات محاور منطقية لتعمل
              بشكل صحيح في الواجهات العربية والإنجليزية.
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>
    ),
  },
  {
    id: "rtl",
    title: "RTL",
    description:
      "Arabic content on a mirrored layout: the chevron moves to the inline end and the soft tray padding flips without any per-locale override.",
    code: rtlCode,
    children: (
      <div dir="rtl" className="w-full max-w-xl">
        <Accordion
          data-audit-accordion
          data-variant="soft"
          data-size="default"
          type="single"
          collapsible
          defaultValue="reset"
          variant="soft"
        >
          <AccordionItem value="reset">
            <AccordionTrigger>
              كيف يمكنني إعادة تعيين كلمة المرور؟
            </AccordionTrigger>
            <AccordionContent>
              افتح صفحة تسجيل الدخول، اختر نسيت كلمة المرور، ثم اتبع الرابط
              الذي يصل إلى بريدك الإلكتروني.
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
    ),
  },
]
