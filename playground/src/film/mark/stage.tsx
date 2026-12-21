import { memo, useLayoutEffect, useRef } from "react"
import { inertProps } from "@/lib/inert-props"
import { Mark } from "../../covers/parts"
import { designs } from "./designs"
import type { Shot } from "./cut"
import { formats, type Aspect } from "./formats"
import "./stage.css"

export const Stage = memo(function Stage({ shot, aspect = "landscape" }: { shot: Shot; aspect?: Aspect }) {
  const { stageWidth, stageHeight } = formats[aspect]
  const ref = useRef<HTMLDivElement>(null)
  useLayoutEffect(() => {
    const view = ref.current!
    const fit = () => view.style.setProperty("--fit", String(view.getBoundingClientRect().width / stageWidth))
    fit()
    const observer = new ResizeObserver(fit)
    observer.observe(view)
    return () => observer.disconnect()
  }, [stageWidth])
  const Design = designs[shot.id]
  return (
    <div ref={ref} className="mr-view" aria-hidden="true" {...inertProps} style={{ aspectRatio: `${stageWidth}/${stageHeight}` }}>
      <div className={`mr-stage ${shot.dark ? "dark" : ""}`} data-theme={shot.brand} data-cut={shot.id}
        data-aspect={aspect} style={{ width: stageWidth, height: stageHeight }}>
        <Design label={shot.label} aspect={aspect} />
        <span data-locked-mark=""><Mark size={42} /></span>
      </div>
    </div>
  )
})
