import * as React from "react"

import { cn } from "@/lib/utils"

type SpinnerMotion = "dynamic" | "steady"

type SpinnerProps = React.ComponentProps<"svg">

type DynamicSpinnerProps = SpinnerProps

type SpinnerBaseProps = SpinnerProps & {
  motion: SpinnerMotion
}

function Spinner(props: SpinnerProps) {
  return <SpinnerBase {...props} motion="steady" />
}

function DynamicSpinner(props: DynamicSpinnerProps) {
  return <SpinnerBase {...props} motion="dynamic" />
}

function SpinnerBase({ className, motion, ...props }: SpinnerBaseProps) {
  return (
    <svg
      aria-hidden="true"
      data-motion={motion}
      data-slot="spinner"
      viewBox="0 0 24 24"
      className={cn(
        "size-[var(--bh-spinner-size)] shrink-0 text-current",
        className
      )}
      {...props}
    >
      <circle
        data-slot="spinner-track"
        cx="12"
        cy="12"
        r="10"
        fill="none"
        stroke="currentColor"
        strokeWidth="4"
        opacity="var(--bh-opacity-25)"
      />
      <circle
        data-slot="spinner-arc"
        cx="12"
        cy="12"
        r="10"
        fill="none"
        stroke="currentColor"
        strokeWidth="4"
        strokeLinecap="round"
        pathLength="100"
        strokeDasharray="30 70"
      >
        {motion === "dynamic" ? (
          <DynamicSpinnerMotion />
        ) : (
          <SteadySpinnerMotion />
        )}
      </circle>
    </svg>
  )
}

function DynamicSpinnerMotion() {
  return (
    <>
      <animate
        attributeName="stroke-dasharray"
        calcMode="spline"
        dur="6s"
        keySplines="0.45 0 0.55 1; 0.45 0 0.55 1; 0.45 0 0.55 1; 0.45 0 0.55 1"
        keyTimes="0; 0.25; 0.5; 0.75; 1"
        repeatCount="indefinite"
        values="22 78; 38 62; 30 70; 42 58; 22 78"
      />
      <animate
        attributeName="stroke-dashoffset"
        calcMode="spline"
        dur="6s"
        keySplines="0.45 0 0.55 1; 0.45 0 0.55 1; 0.45 0 0.55 1; 0.45 0 0.55 1"
        keyTimes="0; 0.25; 0.5; 0.75; 1"
        repeatCount="indefinite"
        values="0; -16; -44; -72; -100"
      />
      <animateTransform
        attributeName="transform"
        dur="6s"
        from="0 12 12"
        repeatCount="indefinite"
        to="1080 12 12"
        type="rotate"
      />
    </>
  )
}

function SteadySpinnerMotion() {
  return (
    <animateTransform
      attributeName="transform"
      dur="1.5s"
      from="0 12 12"
      repeatCount="indefinite"
      to="360 12 12"
      type="rotate"
    />
  )
}

export { DynamicSpinner, Spinner }
export type { DynamicSpinnerProps, SpinnerProps }
