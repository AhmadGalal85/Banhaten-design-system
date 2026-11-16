import * as React from "react"

import { Button } from "@/components/ui/button"
import { Toaster, toast } from "@/components/ui/toast"
import { ComponentDocPage, type DocAlternative } from "./shared/component-doc-page"

// Rendered through the shared shell, which appends RegistryComponentDocs
// (installation, usage, composition, API reference, RTL, live variants).
//
// Toast is imperative: a single <Toaster /> is mounted once for the whole page
// by ToastDocsProvider, and every example below only fires toasts into it.
//
// That Toaster carries a `docsToasterId`, and every toast fired from this page
// carries the matching `toasterId`, because the Live Variants section further
// down mounts a second Toaster from the registry example. Sonner renders an
// unscoped toast in every unscoped Toaster, so without the id each example
// would paint two overlapping stacks. This is a documentation-page concern
// only, so the code snippets below stay canonical and omit it.

const baseCode = `import { Button } from "@/components/ui/button"
import { Toaster, toast } from "@/components/ui/toast"

export function ToastBase() {
  return (
    <>
      <Button size="sm" onClick={() => toast("Leave request sent")}>
        Show toast
      </Button>
      <Toaster />
    </>
  )
}`

const intentsCode = `<div className="flex flex-wrap items-center gap-[var(--bh-space-md-8)]">
  <Button size="sm" variant="soft" onClick={() => toast("Team calendar updated")}>
    Default
  </Button>
  <Button size="sm" onClick={() => toast.success("Payroll saved")}>
    Success
  </Button>
  <Button size="sm" variant="secondary" onClick={() => toast.warning("Timesheets due Thursday")}>
    Warning
  </Button>
  <Button size="sm" variant="danger" onClick={() => toast.danger("Payment failed")}>
    Danger
  </Button>
  <Button size="sm" variant="outline" onClick={() => toast.info("Invite sent to Malek")}>
    Info
  </Button>
</div>`

const descriptionCode = `<div className="flex flex-wrap items-center gap-[var(--bh-space-md-8)]">
  <Button
    size="sm"
    variant="secondary"
    onClick={() =>
      toast.success("Payroll saved", {
        description: "Payslips go out to the team on Thursday.",
      })
    }
  >
    Title and description
  </Button>
  <Button
    size="sm"
    variant="secondary"
    onClick={() =>
      toast.danger("Payment failed", {
        description: "The EGP 2,400 Atrib Labs plan renewal was declined.",
      })
    }
  >
    Danger with detail
  </Button>
</div>`

const actionsCode = `<div className="flex flex-wrap items-center gap-[var(--bh-space-md-8)]">
  <Button
    size="sm"
    variant="outline"
    onClick={() =>
      toast.info("Invite sent to Malek", {
        action: {
          label: "Undo",
          onClick: () => toast("Invite cancelled"),
        },
      })
    }
  >
    Action slot
  </Button>
  <Button
    size="sm"
    variant="outline"
    onClick={() =>
      toast.warning("3 timesheets missing", {
        action: {
          label: "View",
          onClick: () => toast("Opening November timesheets"),
        },
        cancel: {
          label: "Dismiss",
          onClick: () => toast.dismiss(),
        },
      })
    }
  >
    Action and cancel
  </Button>
</div>`

const asyncCode = `<div className="flex flex-wrap items-center gap-[var(--bh-space-md-8)]">
  <Button
    size="sm"
    variant="secondary"
    onClick={() => {
      const id = toast.loading("Generating payroll report")
      window.setTimeout(() => toast.success("Payroll report ready", { id }), 1600)
    }}
  >
    Loading then resolve
  </Button>
  <Button
    size="sm"
    variant="secondary"
    onClick={() =>
      toast.promise(buildReport(), {
        loading: "Generating payroll report",
        success: "Payroll report ready",
        error: "Payroll report failed",
      })
    }
  >
    toast.promise
  </Button>
</div>`

const durationCode = `<div className="flex flex-wrap items-center gap-[var(--bh-space-md-8)]">
  <Button
    size="sm"
    variant="soft"
    onClick={() =>
      toast.warning("Storage almost full", {
        duration: Number.POSITIVE_INFINITY,
      })
    }
  >
    Persistent
  </Button>
  <Button
    size="sm"
    variant="soft"
    onClick={() => toast("Dismissing in two seconds", { duration: 2000 })}
  >
    Two seconds
  </Button>
  <Button size="sm" variant="ghost" onClick={() => toast.dismiss()}>
    Dismiss all
  </Button>
</div>`

const placementCode = `// side is logical: "end" is top-right in LTR and top-left in RTL.
<Toaster side={side} />

<div className="flex flex-wrap items-center gap-[var(--bh-space-md-8)]">
  <Button
    size="sm"
    variant={side === "start" ? "default" : "outline"}
    onClick={() => {
      setSide("start")
      toast.info("Anchored to the inline start edge")
    }}
  >
    side="start"
  </Button>
  <Button
    size="sm"
    variant={side === "end" ? "default" : "outline"}
    onClick={() => {
      setSide("end")
      toast.info("Anchored to the inline end edge")
    }}
  >
    side="end"
  </Button>
</div>`

const rtlCode = `<Toaster dir="rtl" />

<div dir="rtl" className="flex flex-wrap items-center gap-[var(--bh-space-md-8)]">
  <Button
    size="sm"
    onClick={() =>
      toast.success("تم حفظ الرواتب", {
        description: "تُرسل قسائم الرواتب إلى الفريق يوم الخميس.",
      })
    }
  >
    حفظ الرواتب
  </Button>
  <Button
    size="sm"
    variant="danger"
    onClick={() =>
      toast.danger("تعذر الدفع", {
        action: {
          label: "إعادة المحاولة",
          onClick: () => toast("جارٍ إعادة المحاولة"),
        },
      })
    }
  >
    تجديد الخطة
  </Button>
  <Button
    size="sm"
    variant="soft"
    onClick={() =>
      toast.info("تمت دعوة مالك", {
        action: {
          label: "تراجع",
          onClick: () => toast("تم إلغاء الدعوة"),
        },
      })
    }
  >
    دعوة مالك
  </Button>
</div>`

/** Docs-only scoping. See the note at the top of this file. */
const docsToasterId = "banhaten-docs-toaster"
const docsToast = { toasterId: docsToasterId }

type ToasterDirectionMode = "auto" | "ltr" | "rtl"
type ToasterSide = "end" | "start"

type ToasterConfig = {
  dir: ToasterDirectionMode
  side: ToasterSide
}

type ToasterConfigContextValue = {
  config: ToasterConfig
  setConfig: (next: Partial<ToasterConfig>) => void
}

const defaultToasterConfig: ToasterConfig = { dir: "auto", side: "end" }

const ToasterConfigContext = React.createContext<ToasterConfigContextValue>({
  config: defaultToasterConfig,
  setConfig: () => {},
})

function useToasterConfig() {
  return React.useContext(ToasterConfigContext)
}

/**
 * Mounts the single page-level Toaster and shares its logical placement with
 * the placement and RTL alternatives. The Toaster lives outside the example
 * cards so switching a card to its Code view never unmounts it.
 */
function ToastDocsProvider({ children }: { children: React.ReactNode }) {
  const [config, setConfigState] =
    React.useState<ToasterConfig>(defaultToasterConfig)

  const value = React.useMemo<ToasterConfigContextValue>(
    () => ({
      config,
      setConfig: (next) =>
        setConfigState((current) => ({ ...current, ...next })),
    }),
    [config]
  )

  return (
    <ToasterConfigContext.Provider value={value}>
      {children}
      <Toaster
        dir={config.dir === "auto" ? undefined : config.dir}
        id={docsToasterId}
        side={config.side}
      />
    </ToasterConfigContext.Provider>
  )
}

export function ToastPage() {
  return (
    <ToastDocsProvider>
      <ComponentDocPage
        componentId="toast"
        title="Toast"
        description="Sonner-style transient feedback primitive with semantic intents, title and description slots, action and cancel affordances, loading and promise states, duration control, token styling, and logical LTR or RTL placement."
        base={{
          children: <ToastBaseDemo />,
          code: baseCode,
          description:
            "A default-intent toast fired from a single trigger. One Toaster is mounted for this page and every alternative below fires into that same stack, so the snippets omit the toasterId this page uses to keep its toasts out of the registry demo further down.",
        }}
        alternatives={toastAlternatives}
      />
    </ToastDocsProvider>
  )
}

function ToastBaseDemo() {
  return (
    <Button size="sm" onClick={() => toast("Leave request sent", docsToast)}>
      Show toast
    </Button>
  )
}

function ToastIntentsDemo() {
  return (
    <div className="flex flex-wrap items-center gap-[var(--bh-space-md-8)]">
      <Button
        size="sm"
        variant="soft"
        onClick={() => toast("Team calendar updated", docsToast)}
      >
        Default
      </Button>
      <Button size="sm" onClick={() => toast.success("Payroll saved", docsToast)}>
        Success
      </Button>
      <Button
        size="sm"
        variant="secondary"
        onClick={() => toast.warning("Timesheets due Thursday", docsToast)}
      >
        Warning
      </Button>
      <Button
        size="sm"
        variant="danger"
        onClick={() => toast.danger("Payment failed", docsToast)}
      >
        Danger
      </Button>
      <Button
        size="sm"
        variant="outline"
        onClick={() => toast.info("Invite sent to Malek", docsToast)}
      >
        Info
      </Button>
    </div>
  )
}

function ToastDescriptionDemo() {
  return (
    <div className="flex flex-wrap items-center gap-[var(--bh-space-md-8)]">
      <Button
        size="sm"
        variant="secondary"
        onClick={() =>
          toast.success("Payroll saved", {
            ...docsToast,
            description: "Payslips go out to the team on Thursday.",
          })
        }
      >
        Title and description
      </Button>
      <Button
        size="sm"
        variant="secondary"
        onClick={() =>
          toast.danger("Payment failed", {
            ...docsToast,
            description: "The EGP 2,400 Atrib Labs plan renewal was declined.",
          })
        }
      >
        Danger with detail
      </Button>
    </div>
  )
}

function ToastActionsDemo() {
  return (
    <div className="flex flex-wrap items-center gap-[var(--bh-space-md-8)]">
      <Button
        size="sm"
        variant="outline"
        onClick={() =>
          toast.info("Invite sent to Malek", {
            ...docsToast,
            action: {
              label: "Undo",
              onClick: () => toast("Invite cancelled", docsToast),
            },
          })
        }
      >
        Action slot
      </Button>
      <Button
        size="sm"
        variant="outline"
        onClick={() =>
          toast.warning("3 timesheets missing", {
            ...docsToast,
            action: {
              label: "View",
              onClick: () => toast("Opening November timesheets", docsToast),
            },
            cancel: {
              label: "Dismiss",
              onClick: () => toast.dismiss(),
            },
          })
        }
      >
        Action and cancel
      </Button>
    </div>
  )
}

function buildReport() {
  return new Promise<void>((resolve) => {
    window.setTimeout(resolve, 1600)
  })
}

function ToastAsyncDemo() {
  return (
    <div className="flex flex-wrap items-center gap-[var(--bh-space-md-8)]">
      <Button
        size="sm"
        variant="secondary"
        onClick={() => {
          const id = toast.loading("Generating payroll report", docsToast)
          window.setTimeout(
            () => toast.success("Payroll report ready", { ...docsToast, id }),
            1600
          )
        }}
      >
        Loading then resolve
      </Button>
      <Button
        size="sm"
        variant="secondary"
        onClick={() =>
          toast.promise(buildReport(), {
            ...docsToast,
            loading: "Generating payroll report",
            success: "Payroll report ready",
            error: "Payroll report failed",
          })
        }
      >
        toast.promise
      </Button>
    </div>
  )
}

function ToastDurationDemo() {
  return (
    <div className="flex flex-wrap items-center gap-[var(--bh-space-md-8)]">
      <Button
        size="sm"
        variant="soft"
        onClick={() =>
          toast.warning("Storage almost full", {
            ...docsToast,
            duration: Number.POSITIVE_INFINITY,
          })
        }
      >
        Persistent
      </Button>
      <Button
        size="sm"
        variant="soft"
        onClick={() =>
          toast("Dismissing in two seconds", { ...docsToast, duration: 2000 })
        }
      >
        Two seconds
      </Button>
      <Button size="sm" variant="ghost" onClick={() => toast.dismiss()}>
        Dismiss all
      </Button>
    </div>
  )
}

function ToastPlacementDemo() {
  const { config, setConfig } = useToasterConfig()

  return (
    <div className="grid gap-[var(--bh-space-lg-10)]">
      <div className="flex flex-wrap items-center gap-[var(--bh-space-md-8)]">
        <Button
          size="sm"
          variant={config.side === "start" ? "default" : "outline"}
          onClick={() => {
            setConfig({ side: "start" })
            toast.info("Anchored to the inline start edge", docsToast)
          }}
        >
          side=&quot;start&quot;
        </Button>
        <Button
          size="sm"
          variant={config.side === "end" ? "default" : "outline"}
          onClick={() => {
            setConfig({ side: "end" })
            toast.info("Anchored to the inline end edge", docsToast)
          }}
        >
          side=&quot;end&quot;
        </Button>
      </div>
      <p className="text-sm leading-6 text-muted-foreground">
        The Toaster resolves <code>side</code> against the inherited direction:{" "}
        <code>end</code> is top-right in LTR and top-left in RTL. No per-locale
        position override is needed.
      </p>
    </div>
  )
}

function ToastRtlDemo() {
  const { config, setConfig } = useToasterConfig()

  return (
    <div className="grid gap-[var(--bh-space-lg-10)]">
      <div
        dir="rtl"
        className="flex flex-wrap items-center gap-[var(--bh-space-md-8)]"
      >
        <Button
          dir="rtl"
          size="sm"
          onClick={() => {
            setConfig({ dir: "rtl" })
            toast.success("تم حفظ الرواتب", {
              ...docsToast,
              description: "تُرسل قسائم الرواتب إلى الفريق يوم الخميس.",
            })
          }}
        >
          حفظ الرواتب
        </Button>
        <Button
          dir="rtl"
          size="sm"
          variant="danger"
          onClick={() => {
            setConfig({ dir: "rtl" })
            toast.danger("تعذر الدفع", {
              ...docsToast,
              action: {
                label: "إعادة المحاولة",
                onClick: () => toast("جارٍ إعادة المحاولة", docsToast),
              },
            })
          }}
        >
          تجديد الخطة
        </Button>
        <Button
          dir="rtl"
          size="sm"
          variant="soft"
          onClick={() => {
            setConfig({ dir: "rtl" })
            toast.info("تمت دعوة مالك", {
              ...docsToast,
              action: {
                label: "تراجع",
                onClick: () => toast("تم إلغاء الدعوة", docsToast),
              },
            })
          }}
        >
          دعوة مالك
        </Button>
      </div>
      <div className="flex flex-wrap items-center gap-[var(--bh-space-md-8)]">
        <Button
          size="sm"
          variant="ghost"
          onClick={() => setConfig({ dir: "auto" })}
        >
          Reset to inherited direction
        </Button>
        <span className="text-sm leading-6 text-muted-foreground">
          Current Toaster direction: <code>{config.dir}</code>
        </span>
      </div>
    </div>
  )
}

const toastAlternatives: DocAlternative[] = [
  {
    id: "intents",
    title: "Intents",
    description:
      "Default, success, warning, danger, and info shortcuts. Each one swaps the accent and accent background tokens on the same raised surface.",
    code: intentsCode,
    children: <ToastIntentsDemo />,
  },
  {
    id: "description",
    title: "Title and description",
    description:
      "A second line of supporting copy rendered with the tokenized description type ramp under the semibold title.",
    code: descriptionCode,
    children: <ToastDescriptionDemo />,
  },
  {
    id: "actions",
    title: "Action and cancel",
    description:
      "The action slot renders a brand-filled button and the cancel slot a neutral one; both sit inline with the close affordance.",
    code: actionsCode,
    children: <ToastActionsDemo />,
  },
  {
    id: "async",
    title: "Loading and promise",
    description:
      "A loading toast can be resolved in place by reusing its id, or driven end to end by toast.promise.",
    code: asyncCode,
    children: <ToastAsyncDemo />,
  },
  {
    id: "duration",
    title: "Duration and dismissal",
    description:
      "Duration is per toast: an infinite duration pins the toast until it is dismissed, and toast.dismiss clears the stack.",
    code: durationCode,
    children: <ToastDurationDemo />,
  },
  {
    id: "placement",
    title: "Placement",
    description:
      "side is logical rather than physical, so one value places the stack correctly in both directions.",
    code: placementCode,
    children: <ToastPlacementDemo />,
  },
  {
    id: "rtl",
    title: "RTL",
    description:
      "Arabic content with the Toaster in RTL: the stack moves to the inline end edge and the action button mirrors without any per-locale overrides.",
    code: rtlCode,
    children: <ToastRtlDemo />,
  },
]
