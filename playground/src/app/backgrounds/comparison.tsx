import {
  React,
  Badge,
  ButtonGroup,
  ButtonGroupItem,
  cn,
  type BackgroundFrame,
  type BackgroundGap,
  type BackgroundReviewMode,
  type BackgroundTest,
  type GapKind,
} from "./shared"
import { getGapAlternative } from "./gap-alternatives"
import { reviewModes } from "./review-modes"
import { translateBackgroundText } from "./rtl-translations"

export function BackgroundComparison({
  mode,
  test,
}: {
  mode: BackgroundReviewMode
  test: BackgroundTest
}) {
  if (mode === "reference") {
    return (
      <ReferenceFrame
        alt={`${test.title} original reference`}
        frame={test.frame}
        src={test.referenceImage}
      />
    )
  }

  if (mode === "split") {
    return <SplitComparisonFrame test={test} />
  }

  return (
    <ImplementationFrame
      closeEnough={mode === "close-enough"}
      inspection={mode === "inspection"}
      test={test}
      variant={mode === "rtl" ? "rtl" : "implementation"}
    />
  )
}

function SplitComparisonFrame({ test }: { test: BackgroundTest }) {
  const [splitPosition, setSplitPosition] = React.useState(50)
  const [isDragging, setIsDragging] = React.useState(false)
  const Implementation = test.Implementation

  const updateSplitFromPointer = (event: React.PointerEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect()
    const rawPercent = ((event.clientX - rect.left) / rect.width) * 100
    const nextPercent = Math.min(95, Math.max(5, Math.round(rawPercent)))

    setSplitPosition(nextPercent)
  }

  return (
    <div
      className="background-slider-frame"
      data-background-inspection="false"
      data-split-position={splitPosition}
      onPointerDown={(event) => {
        event.currentTarget.setPointerCapture(event.pointerId)
        setIsDragging(true)
        updateSplitFromPointer(event)
      }}
      onPointerMove={(event) => {
        if (isDragging) updateSplitFromPointer(event)
      }}
      onPointerUp={(event) => {
        event.currentTarget.releasePointerCapture(event.pointerId)
        setIsDragging(false)
      }}
      onPointerCancel={() => setIsDragging(false)}
      style={
        {
          ...getFrameStyle(test.frame),
          "--background-split-position": `${splitPosition}%`,
        } as React.CSSProperties
      }
    >
      <div className="background-slider-layer background-slider-reference">
        <img alt={`${test.title} original reference`} src={test.referenceImage} />
      </div>

      <div className="background-slider-layer background-slider-implementation">
        <Implementation rtl={false} />
      </div>

      <div className="background-slider-divider" aria-hidden="true">
        <span />
      </div>
      <label className="sr-only" htmlFor={`${test.id}-split-slider`}>
        Compare original and Banhaten background
      </label>
      <input
        aria-label="Compare original and Banhaten background"
        className="background-slider-input"
        id={`${test.id}-split-slider`}
        max={95}
        min={5}
        onChange={(event) => setSplitPosition(Number(event.currentTarget.value))}
        type="range"
        value={splitPosition}
      />
    </div>
  )
}

function ReferenceFrame({
  alt,
  compact = false,
  frame,
  src,
}: {
  alt: string
  compact?: boolean
  frame: BackgroundFrame
  src: string
}) {
  return (
    <div
      className={cn(
        "background-reference-frame",
        compact && "background-reference-frame--compact"
      )}
      style={getFrameStyle(frame)}
    >
      <img alt={alt} src={src} />
    </div>
  )
}

function ImplementationFrame({
  closeEnough = false,
  compact = false,
  inspection = false,
  test,
  variant = "implementation",
}: {
  closeEnough?: boolean
  compact?: boolean
  inspection?: boolean
  test: BackgroundTest
  variant?: "implementation" | "rtl"
}) {
  const isRtl = variant === "rtl"
  const Implementation =
    isRtl ? test.RtlImplementation || test.Implementation : test.Implementation
  const frameRef = React.useRef<HTMLDivElement>(null)
  const scaleRef = React.useRef<HTMLDivElement>(null)

  React.useLayoutEffect(() => {
    if (!isRtl || !scaleRef.current) return

    translateBackgroundText(scaleRef.current)
  }, [isRtl, test.id])

  React.useLayoutEffect(() => {
    if (compact || !frameRef.current) return

    const frame = frameRef.current
    const centerFrame = () => centerScrollableFrame(frame)

    centerFrame()

    if (typeof ResizeObserver === "undefined") return

    const observer = new ResizeObserver(centerFrame)
    observer.observe(frame)

    if (frame.firstElementChild) {
      observer.observe(frame.firstElementChild)
    }

    return () => observer.disconnect()
  }, [compact, test.id, variant])

  return (
    <div
      className={cn(
        "background-preview-frame",
        compact && "background-preview-frame--compact"
      )}
      data-background-close-enough={closeEnough ? "true" : "false"}
      data-background-direction={isRtl ? "rtl" : "ltr"}
      data-background-inspection={inspection ? "true" : "false"}
      data-background-rtl={isRtl ? "true" : "false"}
      dir={isRtl ? "rtl" : "ltr"}
      ref={frameRef}
      style={getFrameStyle(test.frame)}
    >
      <div
        className="background-preview-scale"
        dir={isRtl ? "rtl" : "ltr"}
        key={`${test.id}-${variant}`}
        lang={isRtl ? "ar" : "en"}
        ref={scaleRef}
      >
        <Implementation rtl={isRtl} />
      </div>
    </div>
  )
}

function CloseEnoughDetails({ test }: { test: BackgroundTest }) {
  return (
    <section className="background-close-enough-card">
      <div className="background-close-enough-card__header">
        <div>
          <h3>Close enough replacement map</h3>
          <p>
            This version keeps the visual target, removes the missing-item audit
            treatment, and uses the nearest Banhaten primitives or foundation
            tokens listed below.
          </p>
        </div>
        <BackgroundTabsPreview activeMode="close-enough" />
        <Badge badgeStyle="light" color="blue">
          {test.gaps.length} mapped
        </Badge>
      </div>

      <div className="background-close-enough-list">
        {test.gaps.map((gap) => (
          <CloseEnoughRow gap={gap} key={`${test.id}-${gap.kind}-${gap.label}`} />
        ))}
      </div>
    </section>
  )
}

function BackgroundTabsPreview({
  activeMode,
}: {
  activeMode: BackgroundReviewMode
}) {
  return (
    <div className="background-tabs-preview" aria-label="Comparison tabs preview">
      {reviewModes.map((mode) => (
        <span
          data-active={activeMode === mode.id ? "true" : "false"}
          key={mode.id}
        >
          {mode.label}
        </span>
      ))}
    </div>
  )
}

function CloseEnoughRow({ gap }: { gap: BackgroundGap }) {
  return (
    <article className="background-close-enough-row">
      <div>
        <Badge badgeStyle="light" color={getCloseEnoughBadgeColor(gap.kind)}>
          {gap.kind}
        </Badge>
        <h4>{gap.label}</h4>
      </div>
      <p>{getGapAlternative(gap)}</p>
    </article>
  )
}

function getCloseEnoughBadgeColor(gapKind: GapKind) {
  if (gapKind === "component") return "blue"
  if (gapKind === "layout/composition pattern") return "purple"
  if (gapKind === "token") return "sky"
  return "neutral"
}

export function getFrameStyle(frame: BackgroundFrame) {
  return {
    "--background-compact-scale": frame.compactScale ?? 0.58,
    "--background-frame-height": `${frame.height}px`,
    "--background-frame-width": `${frame.width}px`,
  } as React.CSSProperties
}

function centerScrollableFrame(frame: HTMLDivElement) {
  const centeredScrollLeft = Math.max(
    0,
    Math.round((frame.scrollWidth - frame.clientWidth) / 2)
  )

  if (centeredScrollLeft === 0) return

  if (frame.dir === "rtl") {
    frame.scrollLeft = -centeredScrollLeft

    if (Math.abs(frame.scrollLeft) < centeredScrollLeft - 1) {
      frame.scrollLeft = centeredScrollLeft
    }

    return
  }

  frame.scrollLeft = centeredScrollLeft
}
