import { useLayoutEffect, useRef, type ReactNode } from "react"

/** The glyph stays on its own layer. Leave this space inside the actual component. */
export function Slot({ size = 42, tile = "" }: { size?: number; tile?: "round" | "square" | "" }) {
  return <span className={`mr-slot ${tile}`} style={{ width: size, height: size }} />
}

/** Move the component, not the logo. Measure again when copy or type metrics change. */
export function Align({ zoom = 1, children }: { zoom?: number; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  useLayoutEffect(() => {
    const group = ref.current!
    const slot = group.querySelector(".mr-slot")!
    const center = () => {
      group.style.translate = "none"
      const rect = slot.getBoundingClientRect()
      const origin = group.getBoundingClientRect()
      const stage = group.parentElement!
      const scale = stage.getBoundingClientRect().width / stage.offsetWidth
      if (!scale) return
      const x = origin.x - rect.x - rect.width / 2
      const y = origin.y - rect.y - rect.height / 2
      group.style.translate = `${x / scale}px ${y / scale}px`
    }
    center()
    const observer = new ResizeObserver(center)
    observer.observe(group)
    document.fonts.addEventListener("loadingdone", center)
    return () => {
      observer.disconnect()
      document.fonts.removeEventListener("loadingdone", center)
    }
  })
  return <div ref={ref} className="mr-align" style={{ transform: `scale(${zoom})` }}>{children}</div>
}

