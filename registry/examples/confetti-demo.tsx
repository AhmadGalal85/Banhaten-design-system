"use client"

import * as React from "react"

import { Button } from "@/components/ui/button"
import { Confetti } from "@/components/ui/confetti"

export function ConfettiDemo() {
  const [burst, setBurst] = React.useState(0)

  return (
    <div className="relative grid min-h-[var(--bh-space-16xl-256)] w-full place-content-center justify-items-center gap-[var(--bh-space-xl-12)]">
      <p role="status">{burst ? "Course complete!" : "All lessons finished"}</p>
      <Button type="button" onClick={() => setBurst((value) => value + 1)}>
        {burst ? "Celebrate again" : "Finish course"}
      </Button>
      <Confetti burst={burst} intensity="lg" />
    </div>
  )
}
