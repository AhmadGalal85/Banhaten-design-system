import {
  AttachFile as AttachFileIcon,
  ContentCopy as ContentCopyIcon,
  OpenInNew as OpenInNewIcon,
} from "@nine-thirty-five/material-symbols-react/rounded/500"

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
              <a href="https://banhaten.com">
                Track parcel
                <OpenInNewIcon aria-hidden="true" data-icon="inline-end" />
              </a>
            </Button>
          </AttributeItem>
          <AttributeItem label="Service">
            <Badge>Express</Badge>
          </AttributeItem>
          <AttributeItem label="Notes">
            Keep the box in the shade. Please call before you arrive.
          </AttributeItem>
        </AttributeList>
      </AttributeCard>

      <AttributeCard>
        <AttributeHeader
          title="Order details"
          description="Pro plan, billed monthly."
        />
        <AttributeList>
          <AttributeItem label="Subscription">
            <Badge color="green" type="dot">
              Active
            </Badge>
          </AttributeItem>
          <AttributeItem label="API key" truncate>
            sk_live_************1234
            <Button aria-label="Copy API key" size="icon-sm" variant="ghost">
              <ContentCopyIcon />
            </Button>
          </AttributeItem>
          <AttributeItem label="Invoice">
            <span className="inline-flex min-w-0 items-center gap-[var(--bh-space-md-8)]">
              <AttachFileIcon className="m-[var(--bh-icon-slot-inset-default)] size-[var(--bh-icon-size-default)] shrink-0 text-[var(--bh-content-muted)]" />
              INV-2026-00123.pdf
            </span>
          </AttributeItem>
          <AttributeItem label="Coupon" />
        </AttributeList>
      </AttributeCard>
    </div>
  )
}
