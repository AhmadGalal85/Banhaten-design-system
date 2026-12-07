import {
  Check as CheckIcon,
  CheckCircle as CheckCircleIcon,
  Close as CloseIcon,
  KeyboardArrowDown as KeyboardArrowDownIcon,
} from "@nine-thirty-five/material-symbols-react/rounded/500"
import * as React from "react"

import type { Icon } from "../parts"
import { useDismiss } from "../parts"
import type { Option } from "./settings-data"

/**
 * The small kit every Settings page is built from: rows, buttons, a switch,
 * a segmented control, selects and menus that open a floating list, a dialog
 * and the toast. Styles: settings.css (`omt-se-` classes).
 */

/* ---------- Toast ---------- */

export type ToastInput = { message: React.ReactNode; undo?: () => void }
type ToastState = ToastInput & { id: number }

const ToastContext = React.createContext<(toast: ToastInput) => void>(() => {})
export const useToast = () => React.useContext(ToastContext)

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toast, setToast] = React.useState<ToastState | null>(null)
  const [shown, setShown] = React.useState(false)
  const show = React.useCallback((next: ToastInput) => {
    setToast({ ...next, id: Date.now() })
    setShown(true)
  }, [])
  React.useEffect(() => {
    if (!toast) return
    const timer = window.setTimeout(() => setShown(false), 4000)
    return () => window.clearTimeout(timer)
  }, [toast])
  return (
    <ToastContext.Provider value={show}>
      {children}
      <div className="omt-se-toast" data-shown={shown ? "" : undefined} role="status" aria-live="polite">
        {toast ? (
          <>
            <CheckCircleIcon className="omt-icon omt-icon--sm omt-se-toast-tick" aria-hidden="true" />
            <span className="omt-se-toast-msg">{toast.message}</span>
            {toast.undo ? (
              <button
                type="button"
                className="omt-se-toast-btn"
                onClick={() => {
                  toast.undo?.()
                  setShown(false)
                }}
              >
                Undo
              </button>
            ) : null}
          </>
        ) : null}
      </div>
    </ToastContext.Provider>
  )
}

/* ---------- Layout ---------- */

export function PageHead({ title, sub, children }: { title: string; sub: string; children?: React.ReactNode }) {
  return (
    <header className="omt-se-head">
      <div className="omt-se-head-text">
        <h1 className="omt-se-h1">{title}</h1>
        <p className="omt-se-sub">{sub}</p>
      </div>
      {children}
    </header>
  )
}

export function Section({ title, tools, children, className }: { title?: string; tools?: React.ReactNode; children: React.ReactNode; className?: string }) {
  return (
    <section className={className ? `omt-se-sec ${className}` : "omt-se-sec"}>
      {tools ? (
        <div className="omt-se-tools">
          {title ? <h2 className="omt-se-h2">{title}</h2> : null}
          {tools}
        </div>
      ) : title ? (
        <h2 className="omt-se-h2">{title}</h2>
      ) : null}
      {children}
    </section>
  )
}

export function Row({ label, hint, children, lead }: { label: React.ReactNode; hint?: React.ReactNode; children?: React.ReactNode; lead?: React.ReactNode }) {
  return (
    <div className="omt-se-row">
      {lead}
      <div className="omt-se-row-text">
        <b className="omt-se-row-label">{label}</b>
        {hint ? <p className="omt-se-row-hint">{hint}</p> : null}
      </div>
      {children !== undefined ? <div className="omt-se-row-control">{children}</div> : null}
    </div>
  )
}

/* ---------- Controls ---------- */

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  icon?: Icon
  tone?: "default" | "danger" | "primary"
  size?: "md" | "sm"
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { icon: Glyph, tone = "default", size = "md", className, children, type = "button", ...rest },
  ref,
) {
  return (
    <button
      ref={ref}
      type={type}
      className={`omt-se-btn${className ? ` ${className}` : ""}`}
      data-tone={tone}
      data-size={size}
      data-icon={Glyph ? "" : undefined}
      {...rest}
    >
      {Glyph ? <Glyph className="omt-icon omt-icon--sm" aria-hidden="true" /> : null}
      {children}
    </button>
  )
})

export function Switch({ checked, onChange, label }: { checked: boolean; onChange: (next: boolean) => void; label: string }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      className="omt-se-switch"
      onClick={() => onChange(!checked)}
    />
  )
}

export function Segmented<T extends string>({
  value,
  options,
  onChange,
  label,
}: {
  value: T
  options: { value: T; label: React.ReactNode }[]
  onChange: (value: T) => void
  label: string
}) {
  return (
    <div className="omt-se-seg" role="group" aria-label={label}>
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          className="omt-se-seg-btn"
          aria-pressed={option.value === value}
          onClick={() => onChange(option.value)}
        >
          {option.label}
        </button>
      ))}
    </div>
  )
}

/* ---------- Floating lists ---------- */

/**
 * Places a fixed list under its trigger (left edges aligned, 4 apart) and
 * flips it above when it would run off the bottom of the window, like the
 * reference. The position is handed to CSS as unitless numbers.
 */
function usePlacement(open: boolean, trigger: React.RefObject<HTMLElement | null>, list: React.RefObject<HTMLElement | null>) {
  const [place, setPlace] = React.useState<{ x: number; y: number } | null>(null)
  React.useLayoutEffect(() => {
    if (!open) {
      setPlace(null)
      return
    }
    const measure = () => {
      const anchor = trigger.current?.getBoundingClientRect()
      const box = list.current?.getBoundingClientRect()
      if (!anchor || !box) return
      const gap = 4
      const edge = 8
      let y = anchor.bottom + gap
      if (y + box.height > window.innerHeight - edge && anchor.top - gap - box.height >= edge) y = anchor.top - gap - box.height
      const x = Math.min(anchor.left, window.innerWidth - edge - box.width)
      setPlace({ x: Math.round(x * 10) / 10, y: Math.round(y * 10) / 10 })
    }
    measure()
    window.addEventListener("scroll", measure, true)
    window.addEventListener("resize", measure)
    return () => {
      window.removeEventListener("scroll", measure, true)
      window.removeEventListener("resize", measure)
    }
  }, [open, trigger, list])
  return place
}

function moveFocus(event: React.KeyboardEvent<HTMLElement>) {
  if (event.key !== "ArrowDown" && event.key !== "ArrowUp" && event.key !== "Home" && event.key !== "End") return
  event.preventDefault()
  const items = [...event.currentTarget.querySelectorAll<HTMLElement>("[role^='menuitem']")]
  const index = items.indexOf(document.activeElement as HTMLElement)
  const next =
    event.key === "Home" ? 0 : event.key === "End" ? items.length - 1 : event.key === "ArrowDown" ? (index + 1) % items.length : (index - 1 + items.length) % items.length
  items[next]?.focus()
}

/** A trigger plus its floating list. `renderTrigger` gets the props to spread. */
export function Popover({
  label,
  renderTrigger,
  children,
  wide = false,
}: {
  label: string
  renderTrigger: (props: { ref: React.Ref<HTMLButtonElement>; open: boolean; onClick: () => void; "aria-haspopup": "menu"; "aria-expanded": boolean }) => React.ReactNode
  children: (close: () => void) => React.ReactNode
  wide?: boolean
}) {
  const [open, setOpen] = React.useState(false)
  const wrap = React.useRef<HTMLSpanElement>(null)
  const trigger = React.useRef<HTMLButtonElement>(null)
  const list = React.useRef<HTMLDivElement>(null)
  const close = React.useCallback(() => setOpen(false), [])
  const closeAndFocus = React.useCallback(() => {
    setOpen(false)
    trigger.current?.focus()
  }, [])
  useDismiss(wrap, open, close)
  const place = usePlacement(open, trigger, list)

  React.useEffect(() => {
    if (!open || !place) return
    const items = list.current?.querySelectorAll<HTMLElement>("[role^='menuitem']")
    const checked = list.current?.querySelector<HTMLElement>("[aria-checked='true']")
    ;(checked ?? items?.[0])?.focus({ preventScroll: true })
  }, [open, place])

  return (
    <span className="omt-se-pop-wrap" ref={wrap}>
      {renderTrigger({ ref: trigger, open, onClick: () => setOpen((value) => !value), "aria-haspopup": "menu", "aria-expanded": open })}
      {open ? (
        <div
          ref={list}
          role="menu"
          aria-label={label}
          className="omt-se-pop"
          data-wide={wide ? "" : undefined}
          data-placed={place ? "" : undefined}
          style={place ? ({ "--omt-se-x": place.x, "--omt-se-y": place.y } as React.CSSProperties) : undefined}
          onKeyDown={moveFocus}
        >
          {children(closeAndFocus)}
        </div>
      ) : null}
    </span>
  )
}

export function MenuItem({
  label,
  hint,
  checked,
  icon: Glyph,
  tone,
  onSelect,
}: {
  label: React.ReactNode
  hint?: React.ReactNode
  checked?: boolean
  icon?: Icon
  tone?: "danger"
  onSelect: () => void
}) {
  const radio = checked !== undefined
  return (
    <button
      type="button"
      role={radio ? "menuitemradio" : "menuitem"}
      aria-checked={radio ? checked : undefined}
      tabIndex={-1}
      className="omt-se-item"
      data-tone={tone}
      onClick={onSelect}
    >
      {Glyph ? <Glyph className="omt-icon omt-icon--sm" aria-hidden="true" /> : null}
      <span className="omt-se-item-text">
        <b className="omt-se-item-label">{label}</b>
        {hint ? <span className="omt-se-item-hint">{hint}</span> : null}
      </span>
      {radio ? (
        <span className="omt-se-item-check" aria-hidden="true">
          {checked ? <CheckIcon className="omt-icon omt-icon--sm" /> : null}
        </span>
      ) : null}
    </button>
  )
}

/** Select trigger (white, chevron at the end) with the reference's custom list. */
export function Select({
  value,
  options,
  onChange,
  label,
  className,
}: {
  value: string
  options: Option[]
  onChange: (value: string) => void
  label: string
  className?: string
}) {
  return (
    <Popover
      label={label}
      renderTrigger={({ ref, open, onClick, ...aria }) => (
        <button
          ref={ref}
          type="button"
          className={`omt-se-select${className ? ` ${className}` : ""}`}
          aria-label={`${label}: ${value}`}
          onClick={onClick}
          {...aria}
        >
          <span className="omt-se-select-value">{value}</span>
          <KeyboardArrowDownIcon className="omt-icon omt-icon--sm omt-se-chevron" data-open={open ? "" : undefined} aria-hidden="true" />
        </button>
      )}
    >
      {(close) =>
        options.map((option) => (
          <MenuItem
            key={option.value}
            label={option.value}
            hint={option.hint}
            checked={option.value === value}
            onSelect={() => {
              close()
              if (option.value !== value) onChange(option.value)
            }}
          />
        ))
      }
    </Popover>
  )
}

/* ---------- Dialog ---------- */

export function Dialog({ title, onClose, children }: { title: string; onClose: () => void; children: React.ReactNode }) {
  const id = React.useId()
  const box = React.useRef<HTMLDivElement>(null)
  React.useEffect(() => {
    const opener = document.activeElement as HTMLElement | null
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose()
    }
    document.addEventListener("keydown", onKey)
    box.current?.querySelector<HTMLElement>("input, button:not([data-close])")?.focus()
    return () => {
      document.removeEventListener("keydown", onKey)
      opener?.focus({ preventScroll: true })
    }
  }, [onClose])
  return (
    <>
      <div className="omt-se-scrim" onClick={onClose} />
      <div ref={box} className="omt-se-dialog" role="dialog" aria-modal="true" aria-labelledby={id}>
        <button type="button" className="omt-se-icon-btn omt-se-dialog-x" data-close="" aria-label="Close" onClick={onClose}>
          <CloseIcon className="omt-icon omt-icon--sm" aria-hidden="true" />
        </button>
        <h2 id={id} className="omt-se-dialog-title">
          {title}
        </h2>
        {children}
      </div>
    </>
  )
}

/** Meter bar; `pct` is a 0–100 number handed to CSS as a percentage. */
export function Meter({ pct, tone, size = "md", label }: { pct: number; tone?: "warn"; size?: "md" | "sm"; label?: string }) {
  const value = Math.max(0, Math.min(100, Math.round(pct)))
  return (
    <span
      className="omt-se-meter"
      data-tone={tone}
      data-size={size}
      role={label ? "meter" : undefined}
      aria-label={label}
      aria-valuenow={label ? value : undefined}
      aria-valuemin={label ? 0 : undefined}
      aria-valuemax={label ? 100 : undefined}
      aria-hidden={label ? undefined : true}
      style={{ "--omt-se-pct": `${value}%` } as React.CSSProperties}
    >
      <i className="omt-se-meter-fill" />
    </span>
  )
}

/** Hidden file picker opened by a button (Replace logo, Upload photo). */
export function useFilePicker(onPick: (url: string) => void) {
  const input = React.useRef<HTMLInputElement>(null)
  const element = (
    <input
      ref={input}
      type="file"
      accept="image/png,image/jpeg"
      hidden
      onChange={(event) => {
        const file = event.currentTarget.files?.[0]
        if (file) onPick(URL.createObjectURL(file))
        event.currentTarget.value = ""
      }}
    />
  )
  return { open: () => input.current?.click(), element }
}
