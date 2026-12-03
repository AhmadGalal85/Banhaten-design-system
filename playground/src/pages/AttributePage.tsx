import * as React from "react"
import {
  AttachFile as AttachFileIcon,
  Call as CallIcon,
  ContentCopy as ContentCopyIcon,
  Language as LanguageIcon,
  LocationOn as LocationOnIcon,
  OpenInNew as OpenInNewIcon,
} from "@nine-thirty-five/material-symbols-react/rounded/500"

import {
  AttributeCard,
  AttributeHeader,
  AttributeItem,
  AttributeList,
  type AttributeDensity,
  type AttributeLayout,
} from "@/components/ui/attribute"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Skeleton } from "@/components/ui/skeleton"
import { ComponentDocPage, type DocAlternative } from "./shared/component-doc-page"
import { type Direction } from "./shared/inspector"
import { attributeDensities, attributeLayouts } from "./shared/specs"

const baseCode = `import {
  AttributeCard,
  AttributeHeader,
  AttributeItem,
  AttributeList,
} from "@/components/ui/attribute"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

export function AttributeBase() {
  return (
    <AttributeCard>
      <AttributeHeader
        title="Shipment NS-2048"
        description="From Cairo to Banha"
        action={
          <Button size="sm" variant="outline">
            Edit
          </Button>
        }
      />
      <AttributeList>
        <AttributeItem label="Item">Mango crate</AttributeItem>
        <AttributeItem label="From">Cairo</AttributeItem>
        <AttributeItem label="Tracking">
          <Button asChild inline variant="link">
            <a href="https://banhaten.com">Track parcel</a>
          </Button>
        </AttributeItem>
        <AttributeItem label="Service">
          <Badge>Express</Badge>
        </AttributeItem>
      </AttributeList>
    </AttributeCard>
  )
}`

export function AttributePage({
  tokens,
}: {
  direction: Direction
  tokens: Record<string, string>
}) {
  return (
    <ComponentDocPage
      componentId="attribute"
      title="Attribute"
      description="Label and value pairs for showing the details of a record."
      tokens={tokens}
      base={{
        children: <BasicAttributeCard className="w-full max-w-xl" />,
        code: baseCode,
      }}
      anatomy={{
        description:
          "Measured from a single AttributeItem row inside a list. An inline row is 36px: 2px of row padding around 32px label and value cells, a 128px label column and 16px before the value. Rows sit 4px apart at the default density.",
        measureSelector: "[data-slot=attribute-item]",
        options: [
          {
            id: "density",
            label: "Density",
            values: attributeDensities.map((density) => ({
              id: density.id,
              label: density.id,
            })),
          },
          {
            id: "layout",
            label: "Layout",
            values: attributeLayouts.map((layout) => ({
              id: layout.id,
              label: layout.id,
            })),
          },
        ],
        render: (selection) => (
          <div className="w-72">
            <AttributeList
              density={selection.density as AttributeDensity}
             
              layout={selection.layout as AttributeLayout}
            >
              <AttributeItem label="Item" valueAlign="stretch">
                Mango crate
              </AttributeItem>
            </AttributeList>
          </div>
        ),
      }}
      alternatives={attributeAlternatives}
    />
  )
}

function BasicAttributeCard({ className }: { className?: string }) {
  return (
    <AttributeCard className={className}>
      <AttributeHeader
        title="Shipment NS-2048"
        description="From Cairo to Banha"
        action={
          <Button size="sm" variant="outline">
            Edit
          </Button>
        }
      />
      <AttributeList>
        <AttributeItem label="Item">Mango crate</AttributeItem>
        <AttributeItem label="From">Cairo</AttributeItem>
        <AttributeItem label="Tracking">
          <AttributeLink href="https://banhaten.com">Track parcel</AttributeLink>
        </AttributeItem>
        <AttributeItem label="Service">
          <Badge>Express</Badge>
        </AttributeItem>
      </AttributeList>
    </AttributeCard>
  )
}

function AttributeLink({
  children,
  href,
}: {
  children: React.ReactNode
  href: string
}) {
  return (
    <Button asChild inline variant="link">
      <a href={href}>
        <span className="min-w-0 truncate">{children}</span>
        <OpenInNewIcon aria-hidden="true" data-icon="inline-end" />
      </a>
    </Button>
  )
}

/* ------------------------------------------------------------------ */
/* Examples, one per variation                                         */
/* ------------------------------------------------------------------ */

const rows = [
  ["Item", "Mango crate"],
  ["From", "Cairo"],
  ["To", "Naguib Fawzy"],
  ["Weight", "20 kg"],
  ["Shipped", "18 August"],
] as const

const rowsSource = `const rows = [
  ["Item", "Mango crate"],
  ["From", "Cairo"],
  ["To", "Naguib Fawzy"],
  ["Weight", "20 kg"],
  ["Shipped", "18 August"],
] as const`

const layouts = ["inline", "end", "stacked", "two-column"] as const

const densities = ["compact", "default", "comfortable"] as const

const attributeAlternatives: DocAlternative[] = [
  {
    id: "layouts",
    title: "Layouts",
    code: `${rowsSource}

const layouts = ["inline", "end", "stacked", "two-column"] as const

return (
  <div className="grid w-full gap-4 lg:grid-cols-2">
    {layouts.map((layout) => (
      <div key={layout} className="grid content-start gap-2">
        <p className="text-sm text-[var(--bh-content-subtle)]">{layout}</p>
        <AttributeCard>
          <AttributeList layout={layout}>
            {rows.map(([label, value]) => (
              <AttributeItem key={label} label={label}>
                {value}
              </AttributeItem>
            ))}
          </AttributeList>
        </AttributeCard>
      </div>
    ))}
  </div>
)`,
    children: (
      <div className="grid w-full gap-4 lg:grid-cols-2">
        {layouts.map((layout) => (
          <div key={layout} className="grid content-start gap-2">
            <p className="text-sm text-[var(--bh-content-subtle)]">{layout}</p>
            <AttributeCard>
              <AttributeList layout={layout}>
                {rows.map(([label, value]) => (
                  <AttributeItem key={label} label={label}>
                    {value}
                  </AttributeItem>
                ))}
              </AttributeList>
            </AttributeCard>
          </div>
        ))}
      </div>
    ),
  },
  {
    id: "density",
    title: "Density",
    code: `${rowsSource}

const densities = ["compact", "default", "comfortable"] as const

return (
  <div className="grid w-full gap-4 lg:grid-cols-2">
    {densities.map((density) => (
      <div key={density} className="grid content-start gap-2">
        <p className="text-sm text-[var(--bh-content-subtle)]">{density}</p>
        <AttributeCard>
          <AttributeList density={density}>
            {rows.map(([label, value]) => (
              <AttributeItem key={label} label={label}>
                {value}
              </AttributeItem>
            ))}
          </AttributeList>
        </AttributeCard>
      </div>
    ))}
  </div>
)`,
    children: (
      <div className="grid w-full gap-4 lg:grid-cols-2">
        {densities.map((density) => (
          <div key={density} className="grid content-start gap-2">
            <p className="text-sm text-[var(--bh-content-subtle)]">{density}</p>
            <AttributeCard>
              <AttributeList density={density}>
                {rows.map(([label, value]) => (
                  <AttributeItem key={label} label={label}>
                    {value}
                  </AttributeItem>
                ))}
              </AttributeList>
            </AttributeCard>
          </div>
        ))}
      </div>
    ),
  },
  {
    id: "framing",
    title: "Dividers",
    code: `<AttributeCard className="w-full max-w-xl">
  <AttributeList dividers>
    <AttributeItem label="Item">Mango crate</AttributeItem>
    <AttributeItem label="From">Cairo</AttributeItem>
    <AttributeItem label="To">Naguib Fawzy</AttributeItem>
  </AttributeList>
</AttributeCard>`,
    children: (
      <AttributeCard className="w-full max-w-xl">
        <AttributeList dividers>
          <AttributeItem label="Item">Mango crate</AttributeItem>
          <AttributeItem label="From">Cairo</AttributeItem>
          <AttributeItem label="To">Naguib Fawzy</AttributeItem>
        </AttributeList>
      </AttributeCard>
    ),
  },
  {
    id: "bordered",
    title: "Bordered",
    code: `<AttributeCard className="w-full max-w-xl">
  <AttributeList bordered>
    <AttributeItem label="Item">Mango crate</AttributeItem>
    <AttributeItem label="From">Cairo</AttributeItem>
    <AttributeItem label="To">Naguib Fawzy</AttributeItem>
  </AttributeList>
</AttributeCard>`,
    children: (
      <AttributeCard className="w-full max-w-xl">
        <AttributeList bordered>
          <AttributeItem label="Item">Mango crate</AttributeItem>
          <AttributeItem label="From">Cairo</AttributeItem>
          <AttributeItem label="To">Naguib Fawzy</AttributeItem>
        </AttributeList>
      </AttributeCard>
    ),
  },
  {
    id: "header",
    title: "With header",
    code: `import { Button } from "@/components/ui/button"

<AttributeCard className="w-full max-w-xl">
  <AttributeHeader
    title="Shipment NS-2048"
    description="From Cairo to Banha"
    action={
      <Button size="sm" variant="outline">
        Edit
      </Button>
    }
  />
  <AttributeList>
    <AttributeItem label="Item">Mango crate</AttributeItem>
    <AttributeItem label="Weight">20 kg</AttributeItem>
  </AttributeList>
</AttributeCard>`,
    children: (
      <AttributeCard className="w-full max-w-xl">
        <AttributeHeader
          title="Shipment NS-2048"
          description="From Cairo to Banha"
          action={
            <Button size="sm" variant="outline">
              Edit
            </Button>
          }
        />
        <AttributeList>
          <AttributeItem label="Item">Mango crate</AttributeItem>
          <AttributeItem label="Weight">20 kg</AttributeItem>
        </AttributeList>
      </AttributeCard>
    ),
  },
  {
    id: "compact",
    title: "Compact card",
    code: `<AttributeCard className="w-full max-w-xl" padding="compact">
  <AttributeHeader
    size="compact"
    title="Shipment NS-2048"
    description="From Cairo to Banha"
  />
  <AttributeList density="compact">
    <AttributeItem label="Item">Mango crate</AttributeItem>
    <AttributeItem label="Weight">20 kg</AttributeItem>
  </AttributeList>
</AttributeCard>`,
    children: (
      <AttributeCard className="w-full max-w-xl" padding="compact">
        <AttributeHeader
          size="compact"
          title="Shipment NS-2048"
          description="From Cairo to Banha"
        />
        <AttributeList density="compact">
          <AttributeItem label="Item">Mango crate</AttributeItem>
          <AttributeItem label="Weight">20 kg</AttributeItem>
        </AttributeList>
      </AttributeCard>
    ),
  },
  {
    id: "rich-values",
    title: "With badges",
    code: `<AttributeCard className="w-full max-w-xl">
  <AttributeList>
    <AttributeItem label="Subscription">
      <Badge color="green" type="dot">Active</Badge>
    </AttributeItem>
    <AttributeItem label="Priority">
      <Badge color="amber">Medium</Badge>
    </AttributeItem>
    <AttributeItem label="Service">
      <Badge>Express</Badge>
    </AttributeItem>
  </AttributeList>
</AttributeCard>`,
    children: (
      <AttributeCard className="w-full max-w-xl">
        <AttributeList>
          <AttributeItem label="Subscription">
            <Badge color="green" type="dot">Active</Badge>
          </AttributeItem>
          <AttributeItem label="Priority">
            <Badge color="amber">Medium</Badge>
          </AttributeItem>
          <AttributeItem label="Service">
            <Badge>Express</Badge>
          </AttributeItem>
        </AttributeList>
      </AttributeCard>
    ),
  },
  {
    id: "icons",
    title: "Labels with icons",
    code: `import {
  Language as LanguageIcon,
  LocationOn as LocationOnIcon,
} from "@nine-thirty-five/material-symbols-react/rounded/500"

<AttributeCard className="w-full max-w-xl">
  <AttributeList>
    <AttributeItem
      label={
        <span className="inline-flex items-center gap-[var(--bh-space-md-8)]">
          <LocationOnIcon className="m-[var(--bh-icon-slot-inset-default)] size-[var(--bh-icon-size-default)]" />
          Location
        </span>
      }
    >
      Farid Nada Street, Banha
    </AttributeItem>
    <AttributeItem
      label={
        <span className="inline-flex items-center gap-[var(--bh-space-md-8)]">
          <LanguageIcon className="m-[var(--bh-icon-slot-inset-default)] size-[var(--bh-icon-size-default)]" />
          Website
        </span>
      }
    >
      atriblabs.com
    </AttributeItem>
  </AttributeList>
</AttributeCard>`,
    children: (
      <AttributeCard className="w-full max-w-xl">
        <AttributeList>
          <AttributeItem
            label={
              <span className="inline-flex items-center gap-[var(--bh-space-md-8)]">
                <LocationOnIcon className="m-[var(--bh-icon-slot-inset-default)] size-[var(--bh-icon-size-default)]" />
                Location
              </span>
            }
          >
            Farid Nada Street, Banha
          </AttributeItem>
          <AttributeItem
            label={
              <span className="inline-flex items-center gap-[var(--bh-space-md-8)]">
                <LanguageIcon className="m-[var(--bh-icon-slot-inset-default)] size-[var(--bh-icon-size-default)]" />
                Website
              </span>
            }
          >
            atriblabs.com
          </AttributeItem>
        </AttributeList>
      </AttributeCard>
    ),
  },
  {
    id: "copyable",
    title: "With copy button",
    code: `import { ContentCopy as ContentCopyIcon } from "@nine-thirty-five/material-symbols-react/rounded/500"

<AttributeCard className="w-full max-w-xl">
  <AttributeList>
    {[
      ["Order ID", "ord_3H9kLm2nPq"],
      ["Invoice", "INV-2026-00123"],
    ].map(([label, value]) => (
      <AttributeItem key={label} label={label}>
        {value}
        <Button aria-label={\`Copy \${label}\`} size="icon-sm" variant="ghost">
          <ContentCopyIcon />
        </Button>
      </AttributeItem>
    ))}
  </AttributeList>
</AttributeCard>`,
    children: (
      <AttributeCard className="w-full max-w-xl">
        <AttributeList>
          {[
            ["Order ID", "ord_3H9kLm2nPq"],
            ["Invoice", "INV-2026-00123"],
          ].map(([label, value]) => (
            <AttributeItem key={label} label={label}>
              {value}
              <Button aria-label={`Copy ${label}`} size="icon-sm" variant="ghost">
                <ContentCopyIcon />
              </Button>
            </AttributeItem>
          ))}
        </AttributeList>
      </AttributeCard>
    ),
  },
  {
    id: "truncation",
    title: "Truncate",
    code: `<AttributeCard className="w-full max-w-sm">
  <AttributeList>
    <AttributeItem label="Description" truncate>
      Live parcel tracking for an online shop, from the warehouse to your door.
    </AttributeItem>
    <AttributeItem label="File path" truncate>
      /Users/menna/Documents/Projects/parcel-tracker/src
    </AttributeItem>
    <AttributeItem label="URL" truncate>
      https://app.atriblabs.com/projects/parcel-tracker/details
    </AttributeItem>
  </AttributeList>
</AttributeCard>`,
    children: (
      <AttributeCard className="w-full max-w-sm">
        <AttributeList>
          <AttributeItem label="Description" truncate>
            Live parcel tracking for an online shop, from the warehouse to your door.
          </AttributeItem>
          <AttributeItem label="File path" truncate>
            /Users/menna/Documents/Projects/parcel-tracker/src
          </AttributeItem>
          <AttributeItem label="URL" truncate>
            https://app.atriblabs.com/projects/parcel-tracker/details
          </AttributeItem>
        </AttributeList>
      </AttributeCard>
    ),
  },
  {
    id: "empty",
    title: "Empty values",
    code: `<AttributeCard className="w-full max-w-xl">
  <AttributeList>
    {["Middle name", "Phone number", "Notes"].map((label) => (
      <AttributeItem key={label} label={label} />
    ))}
  </AttributeList>
</AttributeCard>`,
    children: (
      <AttributeCard className="w-full max-w-xl">
        <AttributeList>
          {["Middle name", "Phone number", "Notes"].map((label) => (
            <AttributeItem key={label} label={label} />
          ))}
        </AttributeList>
      </AttributeCard>
    ),
  },
  {
    id: "empty-and-loading",
    title: "Loading",
    code: `import { Skeleton } from "@/components/ui/skeleton"

<AttributeCard className="w-full max-w-xl">
  <AttributeList>
    {["Item", "From", "To"].map((label) => (
      <AttributeItem key={label} label={label}>
        <Skeleton className="w-32" shape="text" />
      </AttributeItem>
    ))}
  </AttributeList>
</AttributeCard>`,
    children: (
      <AttributeCard className="w-full max-w-xl">
        <AttributeList>
          {["Item", "From", "To"].map((label) => (
            <AttributeItem key={label} label={label}>
              <Skeleton className="w-32" shape="text" />
            </AttributeItem>
          ))}
        </AttributeList>
      </AttributeCard>
    ),
  },
  {
    id: "attachments",
    title: "Full-width value",
    code: `import { AttachFile as AttachFileIcon } from "@nine-thirty-five/material-symbols-react/rounded/500"

import { Button } from "@/components/ui/button"

<AttributeCard className="w-full max-w-xl">
  <AttributeHeader title="Attachments" description="Papers for shipment NS-2048." />
  <AttributeList layout="stacked">
    <AttributeItem label="Files" valueAlign="stretch">
      <div className="grid w-full gap-[var(--bh-space-md-8)]">
        {["Waybill.pdf", "Delivery note.pdf"].map((name) => (
          <div key={name} className="flex items-center justify-between gap-[var(--bh-space-xl-12)]">
            <span className="flex min-w-0 items-center gap-[var(--bh-space-md-8)]">
              <AttachFileIcon
                aria-hidden="true"
                className="m-[var(--bh-icon-slot-inset-default)] size-[var(--bh-icon-size-default)] shrink-0 text-[var(--bh-content-muted)]"
              />
              <span className="min-w-0 truncate">{name}</span>
            </span>
            <Button asChild inline variant="link">
              <a href="#attribute">Download</a>
            </Button>
          </div>
        ))}
      </div>
    </AttributeItem>
  </AttributeList>
</AttributeCard>`,
    children: (
      <AttributeCard className="w-full max-w-xl">
        <AttributeHeader title="Attachments" description="Papers for shipment NS-2048." />
        <AttributeList layout="stacked">
          <AttributeItem label="Files" valueAlign="stretch">
            <div className="grid w-full gap-[var(--bh-space-md-8)]">
              {["Waybill.pdf", "Delivery note.pdf"].map((name) => (
                <div key={name} className="flex items-center justify-between gap-[var(--bh-space-xl-12)]">
                  <span className="flex min-w-0 items-center gap-[var(--bh-space-md-8)]">
                    <AttachFileIcon
                      aria-hidden="true"
                      className="m-[var(--bh-icon-slot-inset-default)] size-[var(--bh-icon-size-default)] shrink-0 text-[var(--bh-content-muted)]"
                    />
                    <span className="min-w-0 truncate">{name}</span>
                  </span>
                  <Button asChild inline variant="link">
                    <a href="#attribute">Download</a>
                  </Button>
                </div>
              ))}
            </div>
          </AttributeItem>
        </AttributeList>
      </AttributeCard>
    ),
  },
  {
    id: "full-span",
    title: "Full-span row",
    code: `<AttributeCard className="w-full">
  <AttributeList layout="two-column">
    <AttributeItem label="Item">Mango crate</AttributeItem>
    <AttributeItem label="Weight">20 kg</AttributeItem>
    <AttributeItem label="From">Cairo</AttributeItem>
    <AttributeItem label="To">Banha</AttributeItem>
    <AttributeItem fullSpan label="Notes">
      Please call before you arrive. The gate is on the side street.
    </AttributeItem>
  </AttributeList>
</AttributeCard>`,
    children: (
      <AttributeCard className="w-full">
        <AttributeList layout="two-column">
          <AttributeItem label="Item">Mango crate</AttributeItem>
          <AttributeItem label="Weight">20 kg</AttributeItem>
          <AttributeItem label="From">Cairo</AttributeItem>
          <AttributeItem label="To">Banha</AttributeItem>
          <AttributeItem fullSpan label="Notes">
            Please call before you arrive. The gate is on the side street.
          </AttributeItem>
        </AttributeList>
      </AttributeCard>
    ),
  },
  {
    id: "value-direction",
    title: "Value direction",
    code: `import { Call as CallIcon } from "@nine-thirty-five/material-symbols-react/rounded/500"

<AttributeCard className="w-full max-w-xl" dir="rtl">
  <AttributeList>
    <AttributeItem label="الاسم">منة</AttributeItem>
    <AttributeItem
      label={
        <span className="inline-flex items-center gap-[var(--bh-space-md-8)]">
          <CallIcon className="m-[var(--bh-icon-slot-inset-default)] size-[var(--bh-icon-size-default)]" />
          الهاتف
        </span>
      }
      valueDir="ltr"
    >
      +20 100 123 4567
    </AttributeItem>
  </AttributeList>
</AttributeCard>`,
    children: (
      <AttributeCard className="w-full max-w-xl" dir="rtl">
        <AttributeList>
          <AttributeItem label="الاسم">منة</AttributeItem>
          <AttributeItem
            label={
              <span className="inline-flex items-center gap-[var(--bh-space-md-8)]">
                <CallIcon className="m-[var(--bh-icon-slot-inset-default)] size-[var(--bh-icon-size-default)]" />
                الهاتف
              </span>
            }
            valueDir="ltr"
          >
            +20 100 123 4567
          </AttributeItem>
        </AttributeList>
      </AttributeCard>
    ),
  },
  {
    id: "rtl",
    title: "Right to left",
    code: `<AttributeCard className="w-full max-w-xl" dir="rtl">
  <AttributeList>
    <AttributeItem label="الصنف">صندوق مانجو</AttributeItem>
    <AttributeItem label="من">القاهرة</AttributeItem>
    <AttributeItem label="إلى">نجيب فوزي</AttributeItem>
    <AttributeItem label="الوزن">20 كجم</AttributeItem>
    <AttributeItem label="تاريخ الشحن">18 أغسطس</AttributeItem>
  </AttributeList>
</AttributeCard>`,
    children: (
      <AttributeCard className="w-full max-w-xl" dir="rtl">
        <AttributeList>
          <AttributeItem label="الصنف">صندوق مانجو</AttributeItem>
          <AttributeItem label="من">القاهرة</AttributeItem>
          <AttributeItem label="إلى">نجيب فوزي</AttributeItem>
          <AttributeItem label="الوزن">20 كجم</AttributeItem>
          <AttributeItem label="تاريخ الشحن">18 أغسطس</AttributeItem>
        </AttributeList>
      </AttributeCard>
    ),
  },
]
