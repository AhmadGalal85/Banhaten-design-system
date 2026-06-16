import * as React from "react"

import { Button } from "@/components/ui/button"
import { Tabs, type TabsSize, type TabsVariant } from "@/banban-components/Tabs"
import {
  PropertySection,
  SectionHeader,
} from "../../playground/shared"
import { DemoCard } from "./shared"

const tabVariants: TabsVariant[] = ["underline", "segment", "rounded"]
const tabSizes: TabsSize[] = ["md", "sm", "xs"]

export function TabsPage() {
  return (
    <div className="grid min-w-0 grid-cols-[minmax(0,1fr)] gap-8">
      
      <section>
        <SectionHeader
          title="Tabs Matrix"
          description="Underline, segmented, and rounded tab treatments across size, width, and direction variants."
        />
        <div className="mt-5 grid gap-5">
          {tabVariants.map((variant) => (
            <DemoCard key={variant} title={`${variant} variants`}>
              <div className="grid gap-4">
                {tabSizes.map((size) => (
                  <div key={`${variant}-${size}`} className="grid gap-3">
                    <p className="text-xs font-medium uppercase tracking-[0.08em] text-muted-foreground">
                      {size}
                    </p>
                    <p className="text-xs font-medium text-muted-foreground">
                      LTR / hug
                    </p>
                    <Tabs
                      ariaLabel={`${variant} ${size} tabs`}
                      items={["Overview", "Orders", "Customers", "Billing", "Settings"]}
                      size={size}
                      variant={variant}
                    />
                    <p className="text-xs font-medium text-muted-foreground">
                      RTL / full width
                    </p>
                    <Tabs
                      ariaLabel={`${variant} ${size} full-width RTL tabs`}
                      dir="rtl"
                      fullWidth
                      items={["Item", "Item", "Item", "Item"]}
                      size={size}
                      variant={variant}
                    />
                  </div>
                ))}
              </div>
            </DemoCard>
          ))}
        </div>
      </section>
    </div>
  )
}
