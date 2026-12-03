import * as React from "react"
import { Info as InfoIcon } from "@nine-thirty-five/material-symbols-react/rounded/500"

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
        <AccordionTrigger>How do I reset my password?</AccordionTrigger>
        <AccordionContent>
          Open Settings, then Security. We'll email you a link.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="billing">
        <AccordionTrigger>Can I change my plan?</AccordionTrigger>
        <AccordionContent>
          Yes. Pick a new plan in Billing. It starts next month.
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  )
}`

export function AccordionPage({ tokens }: { tokens: Record<string, string> }) {
  return (
    <ComponentDocPage
      componentId="accordion"
      title="Accordion"
      description="A stack of headings that each expand to show their content."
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
                How do I reset my password?
              </AccordionTrigger>
              <AccordionContent>
                Open Settings, then Security. We'll email you a link.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="billing">
              <AccordionTrigger>
                Can I change my plan?
              </AccordionTrigger>
              <AccordionContent>
                Yes. Pick a new plan in Billing. It starts next month.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        ),
        code: baseCode,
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
              <AccordionTrigger>Opening hours</AccordionTrigger>
              <AccordionContent>Open daily, 9 AM to 5 PM.</AccordionContent>
            </AccordionItem>
          </Accordion>
        ),
      }}
      alternatives={accordionAlternatives}
    />
  )
}

/* ------------------------------------------------------------------ */
/* Live previews that need state                                       */
/* ------------------------------------------------------------------ */

function ControlledExample() {
  const [open, setOpen] = React.useState("delivery")

  return (
    <div className="grid w-full max-w-xl gap-3">
      <Accordion
        data-audit-accordion
        type="single"
        collapsible
        value={open}
        onValueChange={setOpen}
        variant="bordered"
      >
        <AccordionItem value="delivery">
          <AccordionTrigger>When will my order arrive?</AccordionTrigger>
          <AccordionContent>
            Orders arrive in two to three working days.
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="returns">
          <AccordionTrigger>Can I return an item?</AccordionTrigger>
          <AccordionContent>
            Yes, within 14 days. Keep the box and the receipt.
          </AccordionContent>
        </AccordionItem>
      </Accordion>
      <p className="text-sm text-[var(--bh-content-subtle)]">
        Open: {open || "none"}
      </p>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Examples, one per variation                                         */
/* ------------------------------------------------------------------ */

const variants = ["default", "bordered", "cards", "soft"] as const

const sizes = ["sm", "default", "lg"] as const

const accordionAlternatives: DocAlternative[] = [
  {
    id: "variants",
    title: "Variants",
    code: `const variants = ["default", "bordered", "cards", "soft"] as const

return (
  <div className="grid w-full gap-4 md:grid-cols-2">
    {variants.map((variant) => (
      <div key={variant} className="grid gap-2">
        <p className="text-sm text-[var(--bh-content-subtle)]">{variant}</p>
        <Accordion type="single" collapsible defaultValue="hours" variant={variant}>
          <AccordionItem value="hours">
            <AccordionTrigger>Opening hours</AccordionTrigger>
            <AccordionContent>
              We're open Sunday to Thursday, 9 AM to 5 PM.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="delivery">
            <AccordionTrigger>Delivery</AccordionTrigger>
            <AccordionContent>
              Orders arrive in two to three working days.
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>
    ))}
  </div>
)`,
    children: (
      <div className="grid w-full gap-4 md:grid-cols-2">
        {variants.map((variant) => (
          <div key={variant} className="grid gap-2">
            <p className="text-sm text-[var(--bh-content-subtle)]">{variant}</p>
            <Accordion data-audit-accordion type="single" collapsible defaultValue="hours" variant={variant}>
              <AccordionItem value="hours">
                <AccordionTrigger>Opening hours</AccordionTrigger>
                <AccordionContent>
                  We're open Sunday to Thursday, 9 AM to 5 PM.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="delivery">
                <AccordionTrigger>Delivery</AccordionTrigger>
                <AccordionContent>
                  Orders arrive in two to three working days.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        ))}
      </div>
    ),
  },
  {
    id: "sizes",
    title: "Sizes",
    code: `const sizes = ["sm", "default", "lg"] as const

return (
  <div className="grid w-full gap-4">
    {sizes.map((size) => (
      <div key={size} className="grid gap-2">
        <p className="text-sm text-[var(--bh-content-subtle)]">{size}</p>
        <Accordion
          type="single"
          collapsible
          defaultValue="reset"
          size={size}
          variant="bordered"
        >
          <AccordionItem value="reset">
            <AccordionTrigger>How do I reset my password?</AccordionTrigger>
            <AccordionContent>
              Open Settings, then Security. We'll email you a link.
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>
    ))}
  </div>
)`,
    children: (
      <div className="grid w-full gap-4">
        {sizes.map((size) => (
          <div key={size} className="grid gap-2">
            <p className="text-sm text-[var(--bh-content-subtle)]">{size}</p>
            <Accordion
              data-audit-accordion
              type="single"
              collapsible
              defaultValue="reset"
              size={size}
              variant="bordered"
            >
              <AccordionItem value="reset">
                <AccordionTrigger>How do I reset my password?</AccordionTrigger>
                <AccordionContent>
                  Open Settings, then Security. We'll email you a link.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        ))}
      </div>
    ),
  },
  {
    id: "single",
    title: "Single expansion",
    code: `<Accordion
  className="w-full max-w-xl"
  type="single"
  collapsible
  defaultValue="support"
  variant="bordered"
>
  <AccordionItem value="support">
    <AccordionTrigger>How do I reset my password?</AccordionTrigger>
    <AccordionContent>
      Open Settings, then Security. We'll email you a link.
    </AccordionContent>
  </AccordionItem>
  <AccordionItem value="billing">
    <AccordionTrigger>Can I change my plan?</AccordionTrigger>
    <AccordionContent>
      Yes. Pick a new plan in Billing. It starts next month.
    </AccordionContent>
  </AccordionItem>
  <AccordionItem value="office">
    <AccordionTrigger>Where is your office?</AccordionTrigger>
    <AccordionContent>
      We're on Farid Nada Street in Banha, open 9 AM to 5 PM.
    </AccordionContent>
  </AccordionItem>
</Accordion>`,
    children: (
      <Accordion
        data-audit-accordion
        className="w-full max-w-xl"
        type="single"
        collapsible
        defaultValue="support"
        variant="bordered"
      >
        <AccordionItem value="support">
          <AccordionTrigger>How do I reset my password?</AccordionTrigger>
          <AccordionContent>
            Open Settings, then Security. We'll email you a link.
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="billing">
          <AccordionTrigger>Can I change my plan?</AccordionTrigger>
          <AccordionContent>
            Yes. Pick a new plan in Billing. It starts next month.
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="office">
          <AccordionTrigger>Where is your office?</AccordionTrigger>
          <AccordionContent>
            We're on Farid Nada Street in Banha, open 9 AM to 5 PM.
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    ),
  },
  {
    id: "multiple",
    title: "Multiple expansion",
    code: `<Accordion
  className="w-full max-w-xl"
  type="multiple"
  defaultValue={["email", "addresses"]}
  variant="cards"
>
  <AccordionItem value="email">
    <AccordionTrigger>Email alerts</AccordionTrigger>
    <AccordionContent>
      Get an email when your order ships.
    </AccordionContent>
  </AccordionItem>
  <AccordionItem value="addresses">
    <AccordionTrigger>Saved addresses</AccordionTrigger>
    <AccordionContent>
      Your home and work addresses stay at the top.
    </AccordionContent>
  </AccordionItem>
  <AccordionItem value="payments">
    <AccordionTrigger>Payment methods</AccordionTrigger>
    <AccordionContent>
      Pay by card or cash on delivery.
    </AccordionContent>
  </AccordionItem>
</Accordion>`,
    children: (
      <Accordion
        data-audit-accordion
        className="w-full max-w-xl"
        type="multiple"
        defaultValue={["email", "addresses"]}
        variant="cards"
      >
        <AccordionItem value="email">
          <AccordionTrigger>Email alerts</AccordionTrigger>
          <AccordionContent>
            Get an email when your order ships.
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="addresses">
          <AccordionTrigger>Saved addresses</AccordionTrigger>
          <AccordionContent>
            Your home and work addresses stay at the top.
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="payments">
          <AccordionTrigger>Payment methods</AccordionTrigger>
          <AccordionContent>
            Pay by card or cash on delivery.
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    ),
  },
  {
    id: "disabled",
    title: "Disabled",
    code: `<Accordion
  className="w-full max-w-xl"
  type="single"
  collapsible
  defaultValue="email"
  variant="bordered"
>
  <AccordionItem value="email">
    <AccordionTrigger>Email alerts</AccordionTrigger>
    <AccordionContent>
      Get an email when your order ships.
    </AccordionContent>
  </AccordionItem>
  <AccordionItem value="gift-cards" disabled>
    <AccordionTrigger>Gift cards</AccordionTrigger>
    <AccordionContent>
      Gift cards are not available yet.
    </AccordionContent>
  </AccordionItem>
</Accordion>`,
    children: (
      <Accordion
        data-audit-accordion
        className="w-full max-w-xl"
        type="single"
        collapsible
        defaultValue="email"
        variant="bordered"
      >
        <AccordionItem value="email">
          <AccordionTrigger>Email alerts</AccordionTrigger>
          <AccordionContent>
            Get an email when your order ships.
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="gift-cards" disabled>
          <AccordionTrigger>Gift cards</AccordionTrigger>
          <AccordionContent>
            Gift cards are not available yet.
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    ),
  },
  {
    id: "controlled",
    title: "Controlled",
    code: `const [open, setOpen] = React.useState("delivery")

return (
  <div className="grid w-full max-w-xl gap-3">
    <Accordion
      type="single"
      collapsible
      value={open}
      onValueChange={setOpen}
      variant="bordered"
    >
      <AccordionItem value="delivery">
        <AccordionTrigger>When will my order arrive?</AccordionTrigger>
        <AccordionContent>
          Orders arrive in two to three working days.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="returns">
        <AccordionTrigger>Can I return an item?</AccordionTrigger>
        <AccordionContent>
          Yes, within 14 days. Keep the box and the receipt.
        </AccordionContent>
      </AccordionItem>
    </Accordion>
    <p className="text-sm text-[var(--bh-content-subtle)]">
      Open: {open || "none"}
    </p>
  </div>
)`,
    children: <ControlledExample />,
  },
  {
    id: "icon",
    title: "With icon",
    code: `import { Info as InfoIcon } from "@nine-thirty-five/material-symbols-react/rounded/500"

<Accordion
  className="w-full max-w-xl"
  type="single"
  collapsible
  defaultValue="picnic"
  variant="boxed"
>
  <AccordionItem value="picnic">
    <AccordionTrigger icon={<InfoIcon />}>Team picnic</AccordionTrigger>
    <AccordionContent>
      We're off to the park on Sham El-Nessim. The bus leaves at 9 AM.
    </AccordionContent>
  </AccordionItem>
</Accordion>`,
    children: (
      <Accordion
        data-audit-accordion
        className="w-full max-w-xl"
        type="single"
        collapsible
        defaultValue="picnic"
        variant="boxed"
      >
        <AccordionItem value="picnic">
          <AccordionTrigger icon={<InfoIcon />}>Team picnic</AccordionTrigger>
          <AccordionContent>
            We're off to the park on Sham El-Nessim. The bus leaves at 9 AM.
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    ),
  },
  {
    id: "badge",
    title: "With badge",
    code: `<Accordion
  className="w-full max-w-xl"
  type="single"
  collapsible
  defaultValue="updates"
  variant="boxed"
>
  <AccordionItem value="updates">
    <AccordionTrigger badge={<Badge size="lg">New</Badge>}>
      What's new this month
    </AccordionTrigger>
    <AccordionContent>
      You can now pay with a wallet and track orders on a map.
    </AccordionContent>
  </AccordionItem>
</Accordion>`,
    children: (
      <Accordion
        data-audit-accordion
        className="w-full max-w-xl"
        type="single"
        collapsible
        defaultValue="updates"
        variant="boxed"
      >
        <AccordionItem value="updates">
          <AccordionTrigger badge={<Badge size="lg">New</Badge>}>
            What's new this month
          </AccordionTrigger>
          <AccordionContent>
            You can now pay with a wallet and track orders on a map.
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    ),
  },
  {
    id: "auto-direction",
    title: "Mixed direction",
    code: `<Accordion
  className="w-full max-w-xl"
  type="single"
  collapsible
  defaultValue="english"
  variant="bordered"
>
  <AccordionItem value="english">
    <AccordionTrigger>Is the app in English too?</AccordionTrigger>
    <AccordionContent>
      Yes. Every screen is available in both languages.
    </AccordionContent>
  </AccordionItem>
  <AccordionItem value="arabic">
    <AccordionTrigger>هل التطبيق متاح بالعربية؟</AccordionTrigger>
    <AccordionContent>
      نعم. كل الشاشات متاحة باللغتين، ويمكنك التبديل من الإعدادات.
    </AccordionContent>
  </AccordionItem>
</Accordion>`,
    children: (
      <Accordion
        data-audit-accordion
        className="w-full max-w-xl"
        type="single"
        collapsible
        defaultValue="english"
        variant="bordered"
      >
        <AccordionItem value="english">
          <AccordionTrigger>Is the app in English too?</AccordionTrigger>
          <AccordionContent>
            Yes. Every screen is available in both languages.
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="arabic">
          <AccordionTrigger>هل التطبيق متاح بالعربية؟</AccordionTrigger>
          <AccordionContent>
            نعم. كل الشاشات متاحة باللغتين، ويمكنك التبديل من الإعدادات.
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    ),
  },
  {
    id: "rtl",
    title: "Right to left",
    code: `<div dir="rtl" className="w-full max-w-xl">
  <Accordion type="single" collapsible defaultValue="reset" variant="soft">
    <AccordionItem value="reset">
      <AccordionTrigger>كيف أعيد تعيين كلمة المرور؟</AccordionTrigger>
      <AccordionContent>
        افتح الإعدادات ثم الأمان، وسنرسل لك رابطاً بالبريد.
      </AccordionContent>
    </AccordionItem>
    <AccordionItem value="plan">
      <AccordionTrigger>هل يمكنني تغيير خطتي؟</AccordionTrigger>
      <AccordionContent>
        نعم. اختر خطة جديدة من الفوترة، وتبدأ من الشهر القادم.
      </AccordionContent>
    </AccordionItem>
  </Accordion>
</div>`,
    children: (
      <div dir="rtl" className="w-full max-w-xl">
        <Accordion
          data-audit-accordion
          type="single"
          collapsible
          defaultValue="reset"
          variant="soft"
        >
          <AccordionItem value="reset">
            <AccordionTrigger>كيف أعيد تعيين كلمة المرور؟</AccordionTrigger>
            <AccordionContent>
              افتح الإعدادات ثم الأمان، وسنرسل لك رابطاً بالبريد.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="plan">
            <AccordionTrigger>هل يمكنني تغيير خطتي؟</AccordionTrigger>
            <AccordionContent>
              نعم. اختر خطة جديدة من الفوترة، وتبدأ من الشهر القادم.
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>
    ),
  },
]
