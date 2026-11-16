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
        <AccordionTrigger>How do I get to Banha from Cairo?</AccordionTrigger>
        <AccordionContent>
          Take the train from Ramses station. Express trains reach Banha in
          about 45 minutes and run all day.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="billing">
        <AccordionTrigger>Where can I park near Farid Nada Street?</AccordionTrigger>
        <AccordionContent>
          Use the public lot on Saad Zaghloul Street. It opens at 7 AM and
          costs EGP 10 an hour.
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  )
}`

const variantsCode = `{/* default | bordered | cards | soft */}
<Accordion type="single" collapsible defaultValue="bordered-item" variant="bordered">
  <AccordionItem value="bordered-item">
    <AccordionTrigger>Trains to Cairo</AccordionTrigger>
    <AccordionContent>
      Trains leave Banha station every 20 to 30 minutes, from early morning
      until late at night.
    </AccordionContent>
  </AccordionItem>
  <AccordionItem value="bordered-second">
    <AccordionTrigger>Food and cafés</AccordionTrigger>
    <AccordionContent>
      Koshary on Farid Nada Street, fiteer in Atrib and Turkish coffee on the
      corniche.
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
    <AccordionTrigger>How do I get to Banha from Cairo?</AccordionTrigger>
    <AccordionContent>
      Take the train from Ramses station. Express trains reach Banha in about
      45 minutes and run all day.
    </AccordionContent>
  </AccordionItem>
  <AccordionItem value="billing">
    <AccordionTrigger>Where can I park near Farid Nada Street?</AccordionTrigger>
    <AccordionContent>
      Use the public lot on Saad Zaghloul Street. It opens at 7 AM and costs
      EGP 10 an hour.
    </AccordionContent>
  </AccordionItem>
  <AccordionItem value="security">
    <AccordionTrigger>When is Tell Atrib open to visitors?</AccordionTrigger>
    <AccordionContent>
      The site is open daily from 9 AM to 4 PM. Bring water and good shoes for
      the walk.
    </AccordionContent>
  </AccordionItem>
</Accordion>`

const multipleCode = `<Accordion
  type="multiple"
  defaultValue={["email", "security"]}
  variant="cards"
>
  <AccordionItem value="email">
    <AccordionTrigger>Train delay alerts</AccordionTrigger>
    <AccordionContent>
      Get a message when your train to Cairo or Alexandria runs late.
    </AccordionContent>
  </AccordionItem>
  <AccordionItem value="security">
    <AccordionTrigger>Saved stations</AccordionTrigger>
    <AccordionContent>
      Banha, Ramses and Qalyub stay pinned to the top of your search.
    </AccordionContent>
  </AccordionItem>
  <AccordionItem value="premium" disabled>
    <AccordionTrigger>Seat booking</AccordionTrigger>
    <AccordionContent>
      Booking seats on express trains is not open yet.
    </AccordionContent>
  </AccordionItem>
</Accordion>`

const autoDirectionCode = `<Accordion type="single" collapsible defaultValue="support" variant="bordered">
  <AccordionItem value="support">
    <AccordionTrigger>Is the timetable in English too?</AccordionTrigger>
    <AccordionContent>
      Yes. Every train, platform and stop is listed in both languages.
    </AccordionContent>
  </AccordionItem>
  <AccordionItem value="arabic">
    <AccordionTrigger>هل الجدول متاح بالعربية؟</AccordionTrigger>
    <AccordionContent>
      نعم. تظهر مواعيد القطارات والأرصفة والمحطات بالعربية والإنجليزية،
      ويمكنك التبديل بينهما من الإعدادات.
    </AccordionContent>
  </AccordionItem>
</Accordion>`

const rtlCode = `<div dir="rtl">
  <Accordion type="single" collapsible defaultValue="reset" variant="soft">
    <AccordionItem value="reset">
      <AccordionTrigger>كيف أصل إلى بنها من القاهرة؟</AccordionTrigger>
      <AccordionContent>
        اركب القطار من محطة رمسيس. يصل القطار السريع إلى بنها في نحو 45 دقيقة،
        والقطارات تعمل طوال اليوم.
      </AccordionContent>
    </AccordionItem>
    <AccordionItem value="plan">
      <AccordionTrigger>أين أركن قرب شارع فريد ندا؟</AccordionTrigger>
      <AccordionContent>
        الموقف العام في شارع سعد زغلول يفتح في السابعة صباحاً، ورسوم الساعة 10 ج.م.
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
                How do I get to Banha from Cairo?
              </AccordionTrigger>
              <AccordionContent>
                Take the train from Ramses station. Express trains reach Banha
                in about 45 minutes and run all day.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="billing">
              <AccordionTrigger>
                Where can I park near Farid Nada Street?
              </AccordionTrigger>
              <AccordionContent>
                Use the public lot on Saad Zaghloul Street. It opens at 7 AM
                and costs EGP 10 an hour.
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
              <AccordionTrigger>Trains to Cairo</AccordionTrigger>
              <AccordionContent>Trains leave every 20 to 30 minutes.</AccordionContent>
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
          <AccordionTrigger>Trains to Cairo</AccordionTrigger>
          <AccordionContent>
            Trains leave Banha station every 20 to 30 minutes, from early
            morning until late at night.
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value={`${variant}-second`}>
          <AccordionTrigger>Food and cafés</AccordionTrigger>
          <AccordionContent>
            Koshary on Farid Nada Street, fiteer in Atrib and Turkish coffee on
            the corniche.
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
      Sham El-Nessim picnic
    </AccordionTrigger>
    <AccordionContent>
      The team picnic is at Al-Qanater gardens. The bus leaves Farid Nada Street at 9 AM.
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
            Sham El-Nessim picnic
          </AccordionTrigger>
          <AccordionContent>
            The team picnic is at Al-Qanater gardens. The bus leaves Farid Nada Street at 9 AM.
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
              How do I get to Banha from Cairo?
            </AccordionTrigger>
            <AccordionContent>
              Take the train from Ramses station. Express trains reach Banha in
              about 45 minutes and run all day.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="billing">
            <AccordionTrigger>Where can I park near Farid Nada Street?</AccordionTrigger>
            <AccordionContent>
              Use the public lot on Saad Zaghloul Street. It opens at 7 AM and
              costs EGP 10 an hour.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="security">
            <AccordionTrigger>When is Tell Atrib open to visitors?</AccordionTrigger>
            <AccordionContent>
              The site is open daily from 9 AM to 4 PM. Bring water and good
              shoes for the walk.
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
            <AccordionTrigger>Train delay alerts</AccordionTrigger>
            <AccordionContent>
              Get a message when your train to Cairo or Alexandria runs late.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="security">
            <AccordionTrigger>Saved stations</AccordionTrigger>
            <AccordionContent>
              Banha, Ramses and Qalyub stay pinned to the top of your search.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="premium" disabled>
            <AccordionTrigger>Seat booking</AccordionTrigger>
            <AccordionContent>
              Booking seats on express trains is not open yet.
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
              Is the timetable in English too?
            </AccordionTrigger>
            <AccordionContent>
              Yes. Every train, platform and stop is listed in both languages.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="arabic">
            <AccordionTrigger>هل الجدول متاح بالعربية؟</AccordionTrigger>
            <AccordionContent>
              نعم. تظهر مواعيد القطارات والأرصفة والمحطات بالعربية والإنجليزية،
              ويمكنك التبديل بينهما من الإعدادات.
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
              كيف أصل إلى بنها من القاهرة؟
            </AccordionTrigger>
            <AccordionContent>
              اركب القطار من محطة رمسيس. يصل القطار السريع إلى بنها في نحو 45
              دقيقة، والقطارات تعمل طوال اليوم.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="plan">
            <AccordionTrigger>أين أركن قرب شارع فريد ندا؟</AccordionTrigger>
            <AccordionContent>
              الموقف العام في شارع سعد زغلول يفتح في السابعة صباحاً، ورسوم الساعة 10 ج.م.
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>
    ),
  },
]
