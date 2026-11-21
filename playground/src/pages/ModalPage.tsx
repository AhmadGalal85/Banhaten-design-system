import * as React from "react"

import {
  arabicModalMessages,
  ConfirmModal,
  Modal,
  ModalActionButton,
  ModalActions,
  ModalBody,
  ModalClose,
  ModalCloseButton,
  ModalDescription,
  ModalDivider,
  ModalFeaturedIcon,
  ModalFooter,
  ModalFooterCheckbox,
  ModalHeader,
  ModalHeaderIcon,
  ModalRoot,
  ModalSurface,
  ModalTitle,
  type ModalFeaturedIconTone,
  type ModalFooterLayout,
  type ModalHeaderLayout,
} from "@/components/ui/modal"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ComponentDocPage, type DocAlternative } from "./shared/component-doc-page"
import { type Direction } from "./shared/inspector"
import { type ModalDirection, type ModalSize } from "./shared/specs"

const baseCode = `import * as React from "react"

import { Button } from "@/components/ui/button"
import { Modal } from "@/components/ui/modal"

export function ModalBase() {
  const [open, setOpen] = React.useState(false)

  return (
    <>
      <Button onClick={() => setOpen(true)}>Discard request</Button>
      <Modal
        description="Your request for 24–25 November isn’t sent yet. If you close now, it will be lost."
        onOpenChange={setOpen}
        open={open}
        primaryActionLabel="Discard"
        secondaryActionLabel="Keep editing"
        size="md"
        title="Discard leave request?"
      />
    </>
  )
}`

export function ModalPage({
  direction,
  tokens,
}: {
  direction: Direction
  tokens: Record<string, string>
}) {
  return (
    <ComponentDocPage
      componentId="modal"
      title="Modal"
      description="A window on top of the page for a focused task or message."
      tokens={tokens}
      base={{
        children: <ModalPreviewSurface size="md" />,
        code: baseCode,
        description:
          "The default modal shell rendered inline for documentation: header icon, title, close affordance, message, divider, checkbox, and two Button actions. Every alternative below varies one axis of this same surface.",
      }}
      alternatives={modalAlternatives}
    />
  )
}

/* ------------------------------------------------------------------ */
/* Live previews: each example opens a real modal from a button        */
/* ------------------------------------------------------------------ */

const modalExampleSizes = [
  { id: "sm", label: "Small" },
  { id: "md", label: "Medium" },
  { id: "lg", label: "Large" },
] as const

function SizesExample() {
  const [size, setSize] = React.useState<"sm" | "md" | "lg">("sm")
  const [open, setOpen] = React.useState(false)

  return (
    <div className="flex flex-wrap gap-3">
      {modalExampleSizes.map((item) => (
        <Button
          key={item.id}
          onClick={() => {
            setSize(item.id)
            setOpen(true)
          }}
          variant="outline"
        >
          {item.label}
        </Button>
      ))}
      <Modal
        description="Your request for 24–25 November isn’t sent yet. If you close now, it will be lost."
        onOpenChange={setOpen}
        open={open}
        primaryActionLabel="Discard"
        secondaryActionLabel="Keep editing"
        size={size}
        title="Discard leave request?"
      />
    </div>
  )
}

function WithoutDividerExample() {
  const [open, setOpen] = React.useState(false)

  return (
    <>
      <Button onClick={() => setOpen(true)} variant="outline">
        Update leave policy
      </Button>
      <Modal
        description="This will update the leave policy for everyone at Atrib Labs."
        onOpenChange={setOpen}
        open={open}
        primaryActionLabel="Update"
        secondaryActionLabel="Cancel"
        showDivider={false}
        size="md"
        title="Update leave policy"
      />
    </>
  )
}

function WithoutCheckboxExample() {
  const [open, setOpen] = React.useState(false)

  return (
    <>
      <Button onClick={() => setOpen(true)} variant="outline">
        Leave the team
      </Button>
      <Modal
        description="You will lose access to the team’s projects and files."
        onOpenChange={setOpen}
        open={open}
        primaryActionLabel="Leave team"
        secondaryActionLabel="Stay"
        showCheckbox={false}
        title="Leave the Design team?"
      />
    </>
  )
}

function WithoutIconExample() {
  const [open, setOpen] = React.useState(false)

  return (
    <>
      <Button onClick={() => setOpen(true)} variant="outline">
        Rename project
      </Button>
      <Modal
        description="Give this project a new name. Everyone on it will see the change."
        onOpenChange={setOpen}
        open={open}
        primaryActionLabel="Rename"
        secondaryActionLabel="Cancel"
        showIcon={false}
        size="md"
        title="Rename project"
      />
    </>
  )
}

function StackedHeaderExample() {
  const [open, setOpen] = React.useState(false)

  return (
    <>
      <Button onClick={() => setOpen(true)} variant="outline">
        Send request
      </Button>
      <Modal
        description="Laila will review your leave for 24–25 November."
        headerLayout="stacked"
        iconTone="success"
        onOpenChange={setOpen}
        open={open}
        primaryActionLabel="Done"
        secondaryActionLabel="View request"
        showCheckbox={false}
        title="Leave request sent"
      />
    </>
  )
}

function CenteredHeaderExample() {
  const [open, setOpen] = React.useState(false)

  return (
    <>
      <Button onClick={() => setOpen(true)} variant="outline">
        Turn on reminders
      </Button>
      <Modal
        description="We’ll text you a day before every booking."
        headerLayout="centered"
        iconTone="brand"
        onOpenChange={setOpen}
        open={open}
        primaryActionLabel="Turn on"
        secondaryActionLabel="Not now"
        showCheckbox={false}
        title="Get booking reminders"
      />
    </>
  )
}

function FooterLayoutsExample() {
  const [layout, setLayout] = React.useState<"stretch" | "vertical">("stretch")
  const [open, setOpen] = React.useState(false)

  return (
    <div className="flex flex-wrap gap-3">
      {(["stretch", "vertical"] as const).map((item) => (
        <Button
          key={item}
          onClick={() => {
            setLayout(item)
            setOpen(true)
          }}
          variant="outline"
        >
          {item === "stretch" ? "Stretched" : "Stacked"}
        </Button>
      ))}
      <Modal
        description="Your card ends in 4242. You can change it any time in Billing."
        footerLayout={layout}
        onOpenChange={setOpen}
        open={open}
        primaryActionLabel="Pay EGP 250"
        secondaryActionLabel="Cancel"
        showCheckbox={false}
        title="Pay for your booking?"
      />
    </div>
  )
}

function FooterActionsExample() {
  const [open, setOpen] = React.useState(false)
  const [status, setStatus] = React.useState("No changes yet.")

  return (
    <div className="grid justify-items-center gap-3">
      <Button onClick={() => setOpen(true)} variant="outline">
        Edit delivery note
      </Button>
      <p className="text-sm text-[var(--bh-content-subtle)]">{status}</p>
      <Modal
        description="Leave the parcel at the pharmacy next door if nobody answers."
        onOpenChange={setOpen}
        onPrimaryAction={() => setStatus("Note saved.")}
        onSecondaryAction={() => setStatus("Kept the old note.")}
        open={open}
        primaryActionLabel="Save note"
        secondaryActionLabel="Cancel"
        showCheckbox={false}
        title="Save the delivery note?"
      />
    </div>
  )
}

function CustomFooterExample() {
  const [open, setOpen] = React.useState(false)

  return (
    <>
      <Button onClick={() => setOpen(true)} variant="outline">
        View approval
      </Button>
      <Modal
        description="Laila approved your leave for 24–25 November. Enjoy your time off."
        footer={
          <ModalFooter layout="center">
            <ModalActions>
              <ModalClose asChild>
                <ModalActionButton>Got it</ModalActionButton>
              </ModalClose>
            </ModalActions>
          </ModalFooter>
        }
        onOpenChange={setOpen}
        open={open}
        title="Leave approved"
      />
    </>
  )
}

function CustomContentExample() {
  const [open, setOpen] = React.useState(false)

  return (
    <>
      <Button onClick={() => setOpen(true)} variant="outline">
        New project
      </Button>
      <Modal
        onOpenChange={setOpen}
        open={open}
        primaryActionLabel="Create"
        secondaryActionLabel="Cancel"
        showCheckbox={false}
        showIcon={false}
        title="New project"
      >
        <div className="grid w-full gap-4">
          <ModalDescription>Projects keep files and tasks in one place.</ModalDescription>
          <Input label="Project name" placeholder="Website redesign" />
        </div>
      </Modal>
    </>
  )
}

function ConfirmExample() {
  const [open, setOpen] = React.useState(false)

  return (
    <>
      <Button onClick={() => setOpen(true)} variant="danger">
        Delete project
      </Button>
      <ConfirmModal
        confirmLabel="Delete project"
        description="This cannot be undone. The project and its reports will be deleted."
        intent="danger"
        onOpenChange={setOpen}
        open={open}
        size="md"
        title="Delete project"
      />
    </>
  )
}

const confirmIntents = [
  {
    id: "default",
    label: "Archive project",
    title: "Archive project?",
    description: "You can restore it from the archive any time.",
  },
  {
    id: "warning",
    label: "Reset balances",
    title: "Reset leave balances?",
    description: "Everyone goes back to 21 days of leave.",
  },
  {
    id: "danger",
    label: "Delete project",
    title: "Delete project?",
    description: "This cannot be undone.",
  },
] as const

function IntentsExample() {
  const [intent, setIntent] = React.useState<(typeof confirmIntents)[number]>(confirmIntents[0])
  const [open, setOpen] = React.useState(false)

  return (
    <div className="flex flex-wrap gap-3">
      {confirmIntents.map((item) => (
        <Button
          key={item.id}
          onClick={() => {
            setIntent(item)
            setOpen(true)
          }}
          variant="outline"
        >
          {item.label}
        </Button>
      ))}
      <ConfirmModal
        confirmLabel={intent.label}
        description={intent.description}
        intent={intent.id}
        showIcon
        onOpenChange={setOpen}
        open={open}
        title={intent.title}
      />
    </div>
  )
}

function LoadingExample() {
  const [open, setOpen] = React.useState(false)
  const [loading, setLoading] = React.useState(false)

  return (
    <>
      <Button onClick={() => setOpen(true)} variant="outline">
        Cancel booking
      </Button>
      <ConfirmModal
        closeOnConfirm={false}
        confirmLabel="Cancel booking"
        confirmLoading={loading}
        confirmLoadingLabel="Cancelling"
        description="We’ll refund EGP 250 to your card within 5 days."
        intent="warning"
        onConfirm={() => {
          setLoading(true)
          window.setTimeout(() => {
            setLoading(false)
            setOpen(false)
          }, 1500)
        }}
        onOpenChange={setOpen}
        open={open}
        title="Cancel your booking?"
      />
    </>
  )
}

function RtlExample() {
  const [open, setOpen] = React.useState<"modal" | "confirm" | null>(null)

  return (
    <div className="flex flex-wrap gap-3" dir="rtl">
      <Button onClick={() => setOpen("modal")} variant="outline">
        تجاهل الطلب
      </Button>
      <Button onClick={() => setOpen("confirm")} variant="outline">
        إعادة ضبط الأرصدة
      </Button>
      <Modal
        checkboxLabel="لا تُظهر هذا مجددًا"
        description="لم يُرسل طلبك ليومي 24 و25 نوفمبر بعد. إذا أغلقت الآن فستفقده."
        dir="rtl"
        messages={arabicModalMessages}
        onOpenChange={(next) => {
          if (!next) setOpen(null)
        }}
        open={open === "modal"}
        primaryActionLabel="تجاهل"
        secondaryActionLabel="متابعة التعديل"
        size="md"
        title="تجاهل طلب الإجازة؟"
      />
      <ConfirmModal
        cancelLabel="إلغاء"
        confirmLabel="تأكيد"
        description="يعود رصيد الإجازات للجميع إلى 21 يومًا. راجع التفاصيل قبل التأكيد."
        dir="rtl"
        intent="danger"
        onOpenChange={(next) => {
          if (!next) setOpen(null)
        }}
        open={open === "confirm"}
        size="md"
        title="إعادة ضبط أرصدة الإجازات؟"
      />
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Examples, one per variation                                         */
/* ------------------------------------------------------------------ */

const modalAlternatives: DocAlternative[] = [
  {
    id: "sizes",
    title: "Sizes",
    code: `const sizes = [
  { id: "sm", label: "Small" },
  { id: "md", label: "Medium" },
  { id: "lg", label: "Large" },
] as const

const [size, setSize] = React.useState<"sm" | "md" | "lg">("sm")
const [open, setOpen] = React.useState(false)

return (
  <div className="flex flex-wrap gap-3">
    {sizes.map((item) => (
      <Button
        key={item.id}
        onClick={() => {
          setSize(item.id)
          setOpen(true)
        }}
        variant="outline"
      >
        {item.label}
      </Button>
    ))}
    <Modal
      description="Your request for 24–25 November isn’t sent yet. If you close now, it will be lost."
      onOpenChange={setOpen}
      open={open}
      primaryActionLabel="Discard"
      secondaryActionLabel="Keep editing"
      size={size}
      title="Discard leave request?"
    />
  </div>
)`,
    children: <SizesExample />,
  },
  {
    id: "options",
    title: "Without divider",
    code: `const [open, setOpen] = React.useState(false)

return (
  <>
    <Button onClick={() => setOpen(true)} variant="outline">
      Update leave policy
    </Button>
    <Modal
      description="This will update the leave policy for everyone at Atrib Labs."
      onOpenChange={setOpen}
      open={open}
      primaryActionLabel="Update"
      secondaryActionLabel="Cancel"
      showDivider={false}
      size="md"
      title="Update leave policy"
    />
  </>
)`,
    children: <WithoutDividerExample />,
  },
  {
    id: "no-checkbox",
    title: "Without checkbox",
    code: `const [open, setOpen] = React.useState(false)

return (
  <>
    <Button onClick={() => setOpen(true)} variant="outline">
      Leave the team
    </Button>
    <Modal
      description="You will lose access to the team’s projects and files."
      onOpenChange={setOpen}
      open={open}
      primaryActionLabel="Leave team"
      secondaryActionLabel="Stay"
      showCheckbox={false}
      title="Leave the Design team?"
    />
  </>
)`,
    children: <WithoutCheckboxExample />,
  },
  {
    id: "no-icon",
    title: "Without icon",
    code: `const [open, setOpen] = React.useState(false)

return (
  <>
    <Button onClick={() => setOpen(true)} variant="outline">
      Rename project
    </Button>
    <Modal
      description="Give this project a new name. Everyone on it will see the change."
      onOpenChange={setOpen}
      open={open}
      primaryActionLabel="Rename"
      secondaryActionLabel="Cancel"
      showIcon={false}
      size="md"
      title="Rename project"
    />
  </>
)`,
    children: <WithoutIconExample />,
  },
  {
    id: "featured-icon",
    title: "Featured icon",
    code: `const [open, setOpen] = React.useState(false)

return (
  <>
    <Button onClick={() => setOpen(true)} variant="outline">
      Send request
    </Button>
    <Modal
      description="Laila will review your leave for 24–25 November."
      headerLayout="stacked"
      iconTone="success"
      onOpenChange={setOpen}
      open={open}
      primaryActionLabel="Done"
      secondaryActionLabel="View request"
      showCheckbox={false}
      title="Leave request sent"
    />
  </>
)`,
    children: <StackedHeaderExample />,
  },
  {
    id: "centered-header",
    title: "Centered header",
    code: `const [open, setOpen] = React.useState(false)

return (
  <>
    <Button onClick={() => setOpen(true)} variant="outline">
      Turn on reminders
    </Button>
    <Modal
      description="We’ll text you a day before every booking."
      headerLayout="centered"
      iconTone="brand"
      onOpenChange={setOpen}
      open={open}
      primaryActionLabel="Turn on"
      secondaryActionLabel="Not now"
      showCheckbox={false}
      title="Get booking reminders"
    />
  </>
)`,
    children: <CenteredHeaderExample />,
  },
  {
    id: "footer-layouts",
    title: "Footer layouts",
    code: `const [layout, setLayout] = React.useState<"stretch" | "vertical">("stretch")
const [open, setOpen] = React.useState(false)

return (
  <div className="flex flex-wrap gap-3">
    {(["stretch", "vertical"] as const).map((item) => (
      <Button
        key={item}
        onClick={() => {
          setLayout(item)
          setOpen(true)
        }}
        variant="outline"
      >
        {item === "stretch" ? "Stretched" : "Stacked"}
      </Button>
    ))}
    <Modal
      description="Your card ends in 4242. You can change it any time in Billing."
      footerLayout={layout}
      onOpenChange={setOpen}
      open={open}
      primaryActionLabel="Pay EGP 250"
      secondaryActionLabel="Cancel"
      showCheckbox={false}
      title="Pay for your booking?"
    />
  </div>
)`,
    children: <FooterLayoutsExample />,
  },
  {
    id: "footer-actions",
    title: "Footer actions",
    code: `const [open, setOpen] = React.useState(false)
const [status, setStatus] = React.useState("No changes yet.")

return (
  <div className="grid justify-items-center gap-3">
    <Button onClick={() => setOpen(true)} variant="outline">
      Edit delivery note
    </Button>
    <p className="text-sm text-[var(--bh-content-subtle)]">{status}</p>
    <Modal
      description="Leave the parcel at the pharmacy next door if nobody answers."
      onOpenChange={setOpen}
      onPrimaryAction={() => setStatus("Note saved.")}
      onSecondaryAction={() => setStatus("Kept the old note.")}
      open={open}
      primaryActionLabel="Save note"
      secondaryActionLabel="Cancel"
      showCheckbox={false}
      title="Save the delivery note?"
    />
  </div>
)`,
    children: <FooterActionsExample />,
  },
  {
    id: "custom-footer",
    title: "Custom footer",
    code: `const [open, setOpen] = React.useState(false)

return (
  <>
    <Button onClick={() => setOpen(true)} variant="outline">
      View approval
    </Button>
    <Modal
      description="Laila approved your leave for 24–25 November. Enjoy your time off."
      footer={
        <ModalFooter layout="center">
          <ModalActions>
            <ModalClose asChild>
              <ModalActionButton>Got it</ModalActionButton>
            </ModalClose>
          </ModalActions>
        </ModalFooter>
      }
      onOpenChange={setOpen}
      open={open}
      title="Leave approved"
    />
  </>
)`,
    children: <CustomFooterExample />,
  },
  {
    id: "custom-content",
    title: "Custom content",
    code: `const [open, setOpen] = React.useState(false)

return (
  <>
    <Button onClick={() => setOpen(true)} variant="outline">
      New project
    </Button>
    <Modal
      onOpenChange={setOpen}
      open={open}
      primaryActionLabel="Create"
      secondaryActionLabel="Cancel"
      showCheckbox={false}
      showIcon={false}
      title="New project"
    >
      <div className="grid w-full gap-4">
        <ModalDescription>Projects keep files and tasks in one place.</ModalDescription>
        <Input label="Project name" placeholder="Website redesign" />
      </div>
    </Modal>
  </>
)`,
    children: <CustomContentExample />,
  },
  {
    id: "confirm",
    title: "Confirm",
    code: `const [open, setOpen] = React.useState(false)

return (
  <>
    <Button onClick={() => setOpen(true)} variant="danger">
      Delete project
    </Button>
    <ConfirmModal
      confirmLabel="Delete project"
      description="This cannot be undone. The project and its reports will be deleted."
      intent="danger"
      onOpenChange={setOpen}
      open={open}
      size="md"
      title="Delete project"
    />
  </>
)`,
    children: <ConfirmExample />,
  },
  {
    id: "intents",
    title: "Confirm intents",
    code: `const intents = [
  {
    id: "default",
    label: "Archive project",
    title: "Archive project?",
    description: "You can restore it from the archive any time.",
  },
  {
    id: "warning",
    label: "Reset balances",
    title: "Reset leave balances?",
    description: "Everyone goes back to 21 days of leave.",
  },
  {
    id: "danger",
    label: "Delete project",
    title: "Delete project?",
    description: "This cannot be undone.",
  },
] as const

const [intent, setIntent] = React.useState<(typeof intents)[number]>(intents[0])
const [open, setOpen] = React.useState(false)

return (
  <div className="flex flex-wrap gap-3">
    {intents.map((item) => (
      <Button
        key={item.id}
        onClick={() => {
          setIntent(item)
          setOpen(true)
        }}
        variant="outline"
      >
        {item.label}
      </Button>
    ))}
    <ConfirmModal
      confirmLabel={intent.label}
      description={intent.description}
      intent={intent.id}
      showIcon
      onOpenChange={setOpen}
      open={open}
      title={intent.title}
    />
  </div>
)`,
    children: <IntentsExample />,
  },
  {
    id: "loading",
    title: "Loading",
    code: `const [open, setOpen] = React.useState(false)
const [loading, setLoading] = React.useState(false)

return (
  <>
    <Button onClick={() => setOpen(true)} variant="outline">
      Cancel booking
    </Button>
    <ConfirmModal
      closeOnConfirm={false}
      confirmLabel="Cancel booking"
      confirmLoading={loading}
      confirmLoadingLabel="Cancelling"
      description="We’ll refund EGP 250 to your card within 5 days."
      intent="warning"
      onConfirm={() => {
        setLoading(true)
        window.setTimeout(() => {
          setLoading(false)
          setOpen(false)
        }, 1500)
      }}
      onOpenChange={setOpen}
      open={open}
      title="Cancel your booking?"
    />
  </>
)`,
    children: <LoadingExample />,
  },
  {
    id: "rtl",
    title: "Right to left",
    code: `import { arabicModalMessages, ConfirmModal, Modal } from "@/components/ui/modal"

const [open, setOpen] = React.useState<"modal" | "confirm" | null>(null)

return (
  <div className="flex flex-wrap gap-3" dir="rtl">
    <Button onClick={() => setOpen("modal")} variant="outline">
      تجاهل الطلب
    </Button>
    <Button onClick={() => setOpen("confirm")} variant="outline">
      إعادة ضبط الأرصدة
    </Button>
    <Modal
      checkboxLabel="لا تُظهر هذا مجددًا"
      description="لم يُرسل طلبك ليومي 24 و25 نوفمبر بعد. إذا أغلقت الآن فستفقده."
      dir="rtl"
      messages={arabicModalMessages}
      onOpenChange={(next) => {
        if (!next) setOpen(null)
      }}
      open={open === "modal"}
      primaryActionLabel="تجاهل"
      secondaryActionLabel="متابعة التعديل"
      size="md"
      title="تجاهل طلب الإجازة؟"
    />
    <ConfirmModal
      cancelLabel="إلغاء"
      confirmLabel="تأكيد"
      description="يعود رصيد الإجازات للجميع إلى 21 يومًا. راجع التفاصيل قبل التأكيد."
      dir="rtl"
      intent="danger"
      onOpenChange={(next) => {
        if (!next) setOpen(null)
      }}
      open={open === "confirm"}
      size="md"
      title="إعادة ضبط أرصدة الإجازات؟"
    />
  </div>
)`,
    children: <RtlExample />,
  },
]

/* ------------------------------------------------------------------ */
/* Inline surface for the lead preview                                 */
/* ------------------------------------------------------------------ */

function ModalPreviewSurface({
  description,
  dir = "ltr",
  footerLayout = "basic",
  headerLayout = "inline",
  iconTone = "default",
  primaryActionLabel,
  secondaryActionLabel,
  showCheckbox = true,
  showDivider = true,
  showIcon = true,
  singleAction = false,
  size = "sm",
  title,
}: {
  description?: React.ReactNode
  dir?: ModalDirection
  footerLayout?: ModalFooterLayout
  headerLayout?: ModalHeaderLayout
  iconTone?: ModalFeaturedIconTone
  primaryActionLabel?: React.ReactNode
  secondaryActionLabel?: React.ReactNode
  showCheckbox?: boolean
  singleAction?: boolean
  showDivider?: boolean
  showIcon?: boolean
  size?: ModalSize
  title?: React.ReactNode
}) {
  const isRtl = dir === "rtl"
  const resolvedTitle =
    title ??
    (isRtl
      ? "تجاهل طلب الإجازة؟"
      : "Discard leave request?")
  const resolvedDescription =
    description ??
    (isRtl
      ? "لم يُرسل طلبك ليومي 24 و25 نوفمبر بعد. إذا أغلقت الآن فستفقده."
      : "Your request for 24–25 November isn’t sent yet. If you close now, it will be lost.")
  const resolvedPrimaryActionLabel =
    primaryActionLabel ?? (isRtl ? "تجاهل" : "Discard")
  const resolvedSecondaryActionLabel =
    secondaryActionLabel ?? (isRtl ? "متابعة التعديل" : "Keep editing")

  // A static, in-page preview: ModalRoot only supplies the dialog context that
  // ModalTitle, ModalDescription and ModalCloseButton need. Nothing opens.
  return (
    <ModalRoot open modal={false}>
    <ModalSurface dir={dir} size={size}>
      <ModalHeader layout={headerLayout}>
        {showIcon ? (
          headerLayout === "inline" ? (
            <ModalHeaderIcon />
          ) : (
            <ModalFeaturedIcon tone={iconTone} />
          )
        ) : null}
        {/* h3 keeps the docs page outline: page h1, sections h2, examples h3. */}
        <ModalTitle asChild>
          <h3>{resolvedTitle}</h3>
        </ModalTitle>
        <ModalCloseButton
          label={isRtl ? arabicModalMessages.closeLabel : undefined}
        />
      </ModalHeader>
      <ModalBody>
        <ModalDescription>{resolvedDescription}</ModalDescription>
      </ModalBody>
      {showDivider ? <ModalDivider /> : null}
      <ModalFooter layout={footerLayout}>
        {showCheckbox ? (
          <ModalFooterCheckbox
            label={
              isRtl
                ? "لا تُظهر هذا مجددًا"
                : "Don't show me again"
            }
          />
        ) : null}
        <ModalActions>
          {singleAction ? null : (
            <ModalActionButton variant="soft">
              {resolvedSecondaryActionLabel}
            </ModalActionButton>
          )}
          <ModalActionButton>
            {resolvedPrimaryActionLabel}
          </ModalActionButton>
        </ModalActions>
      </ModalFooter>
    </ModalSurface>
    </ModalRoot>
  )
}
