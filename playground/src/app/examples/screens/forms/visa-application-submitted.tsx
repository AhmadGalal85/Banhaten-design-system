import {
  ArrowBack as ArrowBackIcon,
  Check as CheckIcon,
  CheckCircle as CheckCircleIcon,
  Download as DownloadIcon,
  Help as HelpIcon,
  LocationOn as LocationOnIcon,
} from "@nine-thirty-five/material-symbols-react/rounded/500"

import { Alert } from "@/components/ui/alert"
import { AttributeItem, AttributeList } from "@/components/ui/attribute"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Steps, type StepItem } from "@/components/ui/expanded/Steps"
import { FeaturedIcon } from "@/components/ui/featured-icon"

import { GapMarker } from "../../shared/gap-marker"

export const meta = {
  summary:
    "A visa application after the last step: all five steps done on the left, the submitted confirmation and its reference details on the right.",
  components: ["Steps", "Button", "Featured Icon", "Badge", "Attribute", "Alert"],
}

const steps: StepItem[] = [
  { label: "Personal details", supportText: "2 Mar", caption: "Name, passport and contact" },
  { label: "Trip plan", supportText: "3 Mar", caption: "Dates and where you will stay" },
  { label: "Documents", supportText: "5 Mar", caption: "Bank statement and photos" },
  { label: "Payment", supportText: "8 Mar", caption: "Visa fee and service fee" },
  { label: "Review", supportText: "8 Mar", caption: "Checked and sent to the embassy" },
].map((step, index) => ({ ...step, number: index + 1 }))

const details = [
  { label: "Reference", value: "VS-2027-11823" },
  { label: "Traveller", value: "Malek Adel" },
  { label: "Travel dates", value: "12 – 26 Jul 2027" },
  { label: "Expected answer", value: "By Tue 23 Mar" },
]

export function Screen() {
  return (
    <div className="flex min-h-full flex-1 bg-[var(--bh-bg-default)]">
      <aside
        aria-label="Application steps"
        className="flex w-[384px] shrink-0 flex-col gap-[var(--bh-space-6xl-32)] border-e border-[var(--bh-border-default)] bg-[var(--bh-bg-subtle)] px-[var(--bh-space-6xl-32)] py-[var(--bh-space-7xl-40)]"
      >
        <GapMarker height={32} name="Brand Logo / Logotype (Banha Labs)" width={167} />
        <div className="flex flex-col gap-[var(--bh-space-xxs-2)]">
          <h1 className="m-0 bh-text-heading-md-semibold text-[var(--bh-content-default)]">Visa application</h1>
          <p className="m-0 bh-text-body-sm-regular text-[var(--bh-content-subtle)]">
            Schengen · France · 5 of 5 steps done
          </p>
        </div>
        <Steps className="w-full" color="green" direction="vertical" indicator="number" items={steps} />
        <div className="flex-1" />
        <div className="flex items-center justify-between">
          <Button size="md" variant="ghost">
            <ArrowBackIcon aria-hidden="true" />
            Back to trips
          </Button>
          <Button size="md" variant="ghost">
            <HelpIcon aria-hidden="true" />
            Need help?
          </Button>
        </div>
      </aside>

      <main className="flex flex-1 flex-col items-center justify-center p-[var(--bh-space-10xl-80)]">
        <div className="flex w-[512px] flex-col gap-[var(--bh-space-5xl-24)]">
          <FeaturedIcon color="success" size="xl" variant="circle-light">
            <CheckCircleIcon aria-hidden="true" />
          </FeaturedIcon>
          <div className="flex flex-col items-start gap-[var(--bh-space-md-8)]">
            <Badge badgeStyle="light" color="green" size="sm" type="leading-icon">
              <CheckIcon aria-hidden="true" />
              Submitted · Mon 8 Mar, 11:20 AM
            </Badge>
            <h2 className="m-0 bh-text-heading-lg-medium text-[var(--bh-content-default)]">Application submitted</h2>
            <p className="m-0 bh-text-body-md-regular text-[var(--bh-content-subtle)]">
              We sent everything to the French embassy in Cairo. Most answers arrive within 10 working days, and
              nothing else is needed from you for now.
            </p>
          </div>
          <div className="rounded-[var(--bh-radius-3xl-16)] border border-[var(--bh-border-default)] bg-[var(--bh-bg-default)] px-[var(--bh-space-4xl-20)] py-[var(--bh-space-3xl-16)]">
            <AttributeList>
              {details.map((item) => (
                <AttributeItem key={item.label} label={item.label} valueAlign="end">
                  {item.value}
                </AttributeItem>
              ))}
            </AttributeList>
          </div>
          <Alert className="w-full" status="info" title="We will email you the moment we hear back" />
          <div className="flex items-center gap-[var(--bh-space-md-8)]">
            <Button size="lg">
              <LocationOnIcon aria-hidden="true" />
              Track application
            </Button>
            <Button size="lg" variant="secondary">
              <DownloadIcon aria-hidden="true" />
              Download receipt
            </Button>
          </div>
        </div>
      </main>
    </div>
  )
}
