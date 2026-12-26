import * as React from "react"

import { cn } from "@/lib/utils"

// Docs examples keep their tooltips and popovers open. Portalled to the page,
// they sit at position: fixed and Radix moves them back after every scroll
// event, so they lag a frame behind their trigger and shake while you scroll.
// They also float over the sticky header and flip sides near a viewport edge.
// A PinnedStage is the overlays' containing block (contain: layout) and portal
// target, so they scroll and layer with their card. Overlay content inside a
// stage should also turn collision flipping off, so each keeps the side the
// example sets.
const PinnedStageContext = React.createContext<HTMLElement | null | undefined>(
  undefined
)

export function PinnedStage({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) {
  const [stage, setStage] = React.useState<HTMLDivElement | null>(null)
  // Overlays that are open from the start appear in place, without an entrance. Once someone clicks or presses a
  // key, they open and close with the component's own motion.
  const [still, setStill] = React.useState(true)
  const wake = still ? () => setStill(false) : undefined

  return (
    <div
      ref={setStage}
      className={cn(
        "relative w-full [contain:layout] data-[still]:[&_.bh-popup-motion]:[animation-duration:0s] data-[still]:[&_.bh-tooltip-motion]:[animation-duration:0s]",
        className
      )}
      data-pinned-stage=""
      data-still={still ? "" : undefined}
      onClickCapture={wake}
      onKeyDownCapture={wake}
    >
      <PinnedStageContext.Provider value={stage}>
        {children}
      </PinnedStageContext.Provider>
    </div>
  )
}

/**
 * The stage element: undefined outside a PinnedStage (use the normal overlay),
 * null for the first render inside one (render nothing, so the overlay never
 * flashes on document.body), then the element.
 */
export function usePinnedStage() {
  return React.useContext(PinnedStageContext)
}
