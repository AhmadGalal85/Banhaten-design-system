/**
 * Marks a spot where the Figma design uses a library part that code does not
 * have yet. Red dotted, like the gap markers on the Figma AI demo page, so a
 * missing component is visible instead of being faked with a lookalike.
 * Every use is listed in the examples review report.
 */
export function GapMarker({
  name,
  width,
  height,
  className,
}: {
  /** The Figma library component that is missing, e.g. "Social Icon / Google". */
  name: string
  width?: number | string
  height?: number | string
  className?: string
}) {
  return (
    <span
      aria-label={`Missing component: ${name}`}
      className={`inline-flex shrink-0 items-center justify-center overflow-hidden rounded-[var(--bh-radius-sm-4)] border border-dotted border-[var(--bh-border-danger-strong)] px-[var(--bh-space-xs-4)] text-center text-[10px] leading-3 text-[var(--bh-content-danger-default)] ${className ?? ""}`}
      data-example-gap={name}
      role="img"
      style={{ height, minHeight: 16, minWidth: 16, width }}
      title={`Missing component: ${name}`}
    >
      {name}
    </span>
  )
}
