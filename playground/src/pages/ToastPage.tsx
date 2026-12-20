import * as React from "react"

import { Button } from "@/components/ui/button"
import { arabicToastMessages, Toaster, toast } from "@/components/ui/toast"
import { ComponentDocPage, type DocAlternative } from "./shared/component-doc-page"
import type { Direction } from "./shared/inspector"

// Rendered through the shared shell, which appends RegistryComponentDocs
// (installation, usage, composition, API reference, RTL, live variants).
//
// Toast is imperative: the page-level Toasters are mounted once by
// ToastDocsProvider, and every example below only fires toasts into them.
//
// The main Toaster has no id, so the examples call toast() exactly as their
// code shows. Only the Right to left example's Toaster has an id, because it
// sits next to the main one, and its code shows that id too.

const baseCode = `import { Button } from "@/components/ui/button"
import { Toaster, toast } from "@/components/ui/toast"

export function ToastBase() {
  return (
    <>
      <Button size="md" onClick={() => toast("Leave request sent")}>
        Show toast
      </Button>
      <Toaster />
    </>
  )
}`

const intentsCode = `<div className="flex flex-wrap items-center gap-[var(--bh-space-md-8)]">
  <Button size="md" variant="soft" onClick={() => toast("Team calendar updated")}>
    Default
  </Button>
  <Button size="md" onClick={() => toast.success("Payroll saved")}>
    Success
  </Button>
  <Button size="md" variant="secondary" onClick={() => toast.warning("Timesheets due Thursday")}>
    Warning
  </Button>
  <Button size="md" variant="danger" onClick={() => toast.danger("Payment failed")}>
    Danger
  </Button>
  <Button size="md" variant="outline" onClick={() => toast.info("Invite sent to Malek")}>
    Info
  </Button>
</div>`

const descriptionCode = `<Button
  size="md"
  variant="secondary"
  onClick={() =>
    toast.success("Payroll saved", {
      description: "Payslips go out to the team on Thursday.",
    })
  }
>
  Save payroll
</Button>`

const actionCode = `<Button
  size="md"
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
  Send invite
</Button>`

const cancelCode = `<Button
  size="md"
  variant="outline"
  onClick={() =>
    toast.warning("3 timesheets missing", {
      cancel: {
        label: "Dismiss",
        onClick: () => {},
      },
    })
  }
>
  Check timesheets
</Button>`

const loadingCode = `<Button
  size="md"
  variant="secondary"
  onClick={() => {
    const id = toast.loading("Generating payroll report")
    window.setTimeout(() => toast.success("Payroll report ready", { id }), 1600)
  }}
>
  Generate report
</Button>`

const promiseCode = `function buildReport() {
  return new Promise<void>((resolve) => {
    window.setTimeout(resolve, 1600)
  })
}

return (
  <Button
    size="md"
    variant="secondary"
    onClick={() =>
      toast.promise(buildReport(), {
        loading: "Generating payroll report",
        success: "Payroll report ready",
        error: "Payroll report failed",
      })
    }
  >
    Generate report
  </Button>
)`

const durationCode = `<div className="flex flex-wrap items-center gap-[var(--bh-space-md-8)]">
  <Button
    size="md"
    variant="soft"
    onClick={() => toast("Dismissing in two seconds", { duration: 2000 })}
  >
    Two seconds
  </Button>
  <Button
    size="md"
    variant="soft"
    onClick={() =>
      toast.warning("Storage almost full", {
        duration: Number.POSITIVE_INFINITY,
      })
    }
  >
    Until dismissed
  </Button>
</div>`

const dismissCode = `<div className="flex flex-wrap items-center gap-[var(--bh-space-md-8)]">
  <Button size="md" variant="soft" onClick={() => toast("Upload in progress")}>
    Show toast
  </Button>
  <Button size="md" variant="ghost" onClick={() => toast.dismiss()}>
    Dismiss all
  </Button>
</div>`

const placementCode = `// side is logical: "end" is top-right in LTR and top-left in RTL.
const [side, setSide] = React.useState<"start" | "end">("end")

return (
  <>
    <div className="flex flex-wrap items-center gap-[var(--bh-space-md-8)]">
      <Button
        size="md"
        variant={side === "start" ? "default" : "outline"}
        onClick={() => {
          setSide("start")
          toast.info("Anchored to the inline start edge")
        }}
      >
        side="start"
      </Button>
      <Button
        size="md"
        variant={side === "end" ? "default" : "outline"}
        onClick={() => {
          setSide("end")
          toast.info("Anchored to the inline end edge")
        }}
      >
        side="end"
      </Button>
    </div>
    <Toaster side={side} />
  </>
)`

const rtlCode = `import { arabicToastMessages, Toaster, toast } from "@/components/ui/toast"

// A second Toaster next to your main one needs its own id.
const rtlToasterId = "rtl-toasts"

return (
  <>
    <div dir="rtl" lang="ar" className="flex flex-wrap items-center gap-[var(--bh-space-md-8)]">
      <Button
        size="md"
        onClick={() =>
          toast.success("تم حفظ الرواتب", {
            toasterId: rtlToasterId,
            description: "تُرسل قسائم الرواتب إلى الفريق يوم الخميس.",
          })
        }
      >
        حفظ الرواتب
      </Button>
      <Button
        size="md"
        variant="danger"
        onClick={() =>
          toast.danger("تعذر الدفع", {
            toasterId: rtlToasterId,
            action: {
              label: "إعادة المحاولة",
              onClick: () => toast("جارٍ إعادة المحاولة", { toasterId: rtlToasterId }),
            },
          })
        }
      >
        تجديد الخطة
      </Button>
      <Button
        size="md"
        variant="soft"
        onClick={() =>
          toast.info("تمت دعوة مالك", {
            toasterId: rtlToasterId,
            action: {
              label: "تراجع",
              onClick: () => toast("تم إلغاء الدعوة", { toasterId: rtlToasterId }),
            },
          })
        }
      >
        دعوة مالك
      </Button>
    </div>
    <Toaster dir="rtl" id={rtlToasterId} messages={arabicToastMessages} />
  </>
)`

// The Right to left example fires into its own RTL Toaster, so the main stack
// keeps the inherited direction for every other example.
const rtlToasterId = "rtl-toasts"

type ToasterSide = "end" | "start"

type ToasterConfigContextValue = {
  side: ToasterSide
  setSide: (next: ToasterSide) => void
}

const ToasterConfigContext = React.createContext<ToasterConfigContextValue>({
  side: "end",
  setSide: () => {},
})

function useToasterConfig() {
  return React.useContext(ToasterConfigContext)
}

/**
 * Mounts the page-level Toasters and shares the main one's logical placement
 * with the placement example. The Toasters live outside the example cards so
 * switching a card to its Code view never unmounts them.
 */
function ToastDocsProvider({ children }: { children: React.ReactNode }) {
  const [side, setSide] = React.useState<ToasterSide>("end")

  const value = React.useMemo<ToasterConfigContextValue>(
    () => ({ side, setSide }),
    [side]
  )

  return (
    <ToasterConfigContext.Provider value={value}>
      {children}
      <Toaster side={side} />
      {/* Its own name, so the two notification landmarks stay distinct. */}
      <Toaster dir="rtl" id={rtlToasterId} messages={arabicToastMessages} />
    </ToasterConfigContext.Provider>
  )
}

export function ToastPage({ direction }: { direction: Direction }) {
  return (
    <ToastDocsProvider>
      <ComponentDocPage
        componentId="toast"
        title="Toast"
        description="A short message that pops up to confirm an action, then goes away."
        base={{
          children: direction === "rtl" ? (
            <Button onClick={() => toast("أُرسل طلب الإجازة", { toasterId: rtlToasterId })}>
              عرض الإشعار
            </Button>
          ) : <ToastBaseDemo />,
          code: direction === "rtl"
            ? `import { Button } from "@/components/ui/button"
import { arabicToastMessages, Toaster, toast } from "@/components/ui/toast"

<>
  <Button onClick={() => toast("أُرسل طلب الإجازة")}>عرض الإشعار</Button>
  <Toaster dir="rtl" messages={arabicToastMessages} />
</>`
            : baseCode,
          description:
            "A default-intent toast fired from a single trigger. One Toaster is mounted for this page and every example below fires into that same stack.",
        }}
        alternatives={toastAlternatives}
      />
    </ToastDocsProvider>
  )
}

function ToastBaseDemo() {
  return (
    <Button size="md" onClick={() => toast("Leave request sent")}>
      Show toast
    </Button>
  )
}

function ToastIntentsDemo() {
  return (
    <div className="flex flex-wrap items-center gap-[var(--bh-space-md-8)]">
      <Button
        size="md"
        variant="soft"
        onClick={() => toast("Team calendar updated")}
      >
        Default
      </Button>
      <Button size="md" onClick={() => toast.success("Payroll saved")}>
        Success
      </Button>
      <Button
        size="md"
        variant="secondary"
        onClick={() => toast.warning("Timesheets due Thursday")}
      >
        Warning
      </Button>
      <Button
        size="md"
        variant="danger"
        onClick={() => toast.danger("Payment failed")}
      >
        Danger
      </Button>
      <Button
        size="md"
        variant="outline"
        onClick={() => toast.info("Invite sent to Malek")}
      >
        Info
      </Button>
    </div>
  )
}

function ToastDescriptionDemo() {
  return (
    <Button
      size="md"
      variant="secondary"
      onClick={() =>
        toast.success("Payroll saved", {
          description: "Payslips go out to the team on Thursday.",
        })
      }
    >
      Save payroll
    </Button>
  )
}

function ToastActionDemo() {
  return (
    <Button
      size="md"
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
      Send invite
    </Button>
  )
}

function ToastCancelDemo() {
  return (
    <Button
      size="md"
      variant="outline"
      onClick={() =>
        toast.warning("3 timesheets missing", {
          cancel: {
            label: "Dismiss",
            onClick: () => {},
          },
        })
      }
    >
      Check timesheets
    </Button>
  )
}

function buildReport() {
  return new Promise<void>((resolve) => {
    window.setTimeout(resolve, 1600)
  })
}

function ToastLoadingDemo() {
  return (
    <Button
      size="md"
      variant="secondary"
      onClick={() => {
        const id = toast.loading("Generating payroll report")
        window.setTimeout(
          () => toast.success("Payroll report ready", { id }),
          1600
        )
      }}
    >
      Generate report
    </Button>
  )
}

function ToastPromiseDemo() {
  return (
    <Button
      size="md"
      variant="secondary"
      onClick={() =>
        toast.promise(buildReport(), {
          loading: "Generating payroll report",
          success: "Payroll report ready",
          error: "Payroll report failed",
        })
      }
    >
      Generate report
    </Button>
  )
}

function ToastDurationDemo() {
  return (
    <div className="flex flex-wrap items-center gap-[var(--bh-space-md-8)]">
      <Button
        size="md"
        variant="soft"
        onClick={() =>
          toast("Dismissing in two seconds", { duration: 2000 })
        }
      >
        Two seconds
      </Button>
      <Button
        size="md"
        variant="soft"
        onClick={() =>
          toast.warning("Storage almost full", {
            duration: Number.POSITIVE_INFINITY,
          })
        }
      >
        Until dismissed
      </Button>
    </div>
  )
}

function ToastDismissDemo() {
  return (
    <div className="flex flex-wrap items-center gap-[var(--bh-space-md-8)]">
      <Button
        size="md"
        variant="soft"
        onClick={() => toast("Upload in progress")}
      >
        Show toast
      </Button>
      <Button size="md" variant="ghost" onClick={() => toast.dismiss()}>
        Dismiss all
      </Button>
    </div>
  )
}

function ToastPlacementDemo() {
  const { side, setSide } = useToasterConfig()

  return (
    <div className="flex flex-wrap items-center gap-[var(--bh-space-md-8)]">
      <Button
        size="md"
        variant={side === "start" ? "default" : "outline"}
        onClick={() => {
          setSide("start")
          toast.info("Anchored to the inline start edge")
        }}
      >
        side=&quot;start&quot;
      </Button>
      <Button
        size="md"
        variant={side === "end" ? "default" : "outline"}
        onClick={() => {
          setSide("end")
          toast.info("Anchored to the inline end edge")
        }}
      >
        side=&quot;end&quot;
      </Button>
    </div>
  )
}

function ToastRtlDemo() {
  return (
    <div dir="rtl" lang="ar" className="flex flex-wrap items-center gap-[var(--bh-space-md-8)]">
      <Button
        size="md"
        onClick={() =>
          toast.success("تم حفظ الرواتب", {
            toasterId: rtlToasterId,
            description: "تُرسل قسائم الرواتب إلى الفريق يوم الخميس.",
          })
        }
      >
        حفظ الرواتب
      </Button>
      <Button
        size="md"
        variant="danger"
        onClick={() =>
          toast.danger("تعذر الدفع", {
            toasterId: rtlToasterId,
            action: {
              label: "إعادة المحاولة",
              onClick: () => toast("جارٍ إعادة المحاولة", { toasterId: rtlToasterId }),
            },
          })
        }
      >
        تجديد الخطة
      </Button>
      <Button
        size="md"
        variant="soft"
        onClick={() =>
          toast.info("تمت دعوة مالك", {
            toasterId: rtlToasterId,
            action: {
              label: "تراجع",
              onClick: () => toast("تم إلغاء الدعوة", { toasterId: rtlToasterId }),
            },
          })
        }
      >
        دعوة مالك
      </Button>
    </div>
  )
}

const toastAlternatives: DocAlternative[] = [
  {
    id: "intents",
    title: "Intents",
    code: intentsCode,
    children: <ToastIntentsDemo />,
  },
  {
    id: "description",
    title: "With description",
    code: descriptionCode,
    children: <ToastDescriptionDemo />,
  },
  {
    id: "actions",
    title: "With action",
    code: actionCode,
    children: <ToastActionDemo />,
  },
  {
    id: "cancel",
    title: "With cancel button",
    code: cancelCode,
    children: <ToastCancelDemo />,
  },
  {
    id: "async",
    title: "Loading",
    code: loadingCode,
    children: <ToastLoadingDemo />,
  },
  {
    id: "promise",
    title: "Promise",
    code: promiseCode,
    children: <ToastPromiseDemo />,
  },
  {
    id: "duration",
    title: "Duration",
    code: durationCode,
    children: <ToastDurationDemo />,
  },
  {
    id: "dismiss",
    title: "Dismiss",
    code: dismissCode,
    children: <ToastDismissDemo />,
  },
  {
    id: "placement",
    title: "Placement",
    code: placementCode,
    children: <ToastPlacementDemo />,
  },
  {
    id: "rtl",
    title: "Right to left",
    code: rtlCode,
    children: <ToastRtlDemo />,
  },
]
