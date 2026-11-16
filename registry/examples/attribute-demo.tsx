import { CopyIcon, ExternalLinkIcon, PaperclipIcon } from "lucide-react"

import {
  AttributeCard,
  AttributeHeader,
  AttributeItem,
  AttributeList,
} from "@/components/ui/attribute"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

export function AttributeDemo() {
  return (
    <div className="grid max-w-5xl gap-[var(--bh-space-3xl-16)] lg:grid-cols-2">
      <AttributeCard>
        <AttributeHeader
          title="Shipment NS-2048"
          description="Nile Shipping · Toukh to Banha"
        />
        <AttributeList>
          <AttributeItem label="Item">Mango crate</AttributeItem>
          <AttributeItem label="From">Toukh</AttributeItem>
          <AttributeItem label="Tracking">
            <a
              className="inline-flex items-center gap-[var(--bh-space-xxs-2)] text-[var(--bh-content-link)] hover:text-[var(--bh-content-link-hover)]"
              href="https://banhaten.com"
            >
              Track parcel
              <ExternalLinkIcon className="size-[var(--bh-space-3xl-16)]" />
            </a>
          </AttributeItem>
          <AttributeItem label="Service">
            <Badge>Express</Badge>
          </AttributeItem>
        </AttributeList>
      </AttributeCard>

      <AttributeCard>
        <AttributeHeader
          title="Order details"
          description="Atrib Labs workspace on the Pro plan, billed in EGP."
        />
        <AttributeList dividers>
          <AttributeItem label="Subscription">
            <Badge color="green" type="dot">
              Active
            </Badge>
          </AttributeItem>
          <AttributeItem label="API key" truncate>
            sk_live_************1234
            <Button aria-label="Copy API key" size="icon-xs" variant="outline">
              <CopyIcon />
            </Button>
          </AttributeItem>
          <AttributeItem label="Invoice">
            <span className="inline-flex min-w-0 items-center gap-[var(--bh-space-md-8)]">
              <PaperclipIcon className="m-[var(--bh-icon-slot-inset-default)] size-[var(--bh-icon-size-default)] shrink-0 text-[var(--bh-content-muted)]" />
              INV-2026-00123.pdf
            </span>
          </AttributeItem>
        </AttributeList>
      </AttributeCard>
    </div>
  )
}
