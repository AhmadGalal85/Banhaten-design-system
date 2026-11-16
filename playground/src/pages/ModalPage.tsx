import * as React from "react"
import { TriangleAlertIcon, XIcon } from "lucide-react"

import {
  ModalActionButton,
  ModalActions,
  ModalBody,
  ModalDivider,
  ModalFeaturedIcon,
  ModalFooter,
  ModalFooterCheckbox,
  ModalHeader,
  ModalHeaderIcon,
  ModalSurface,
  type ModalFeaturedIconTone,
  type ModalFooterLayout,
  type ModalHeaderLayout,
} from "@/components/ui/modal"
import { ComponentDocPage, type DocAlternative } from "./shared/component-doc-page"
import { type Direction } from "./shared/inspector"
import {
  modalIntentRows,
  modalMatrixItems,
  modalSizes,
  type ModalDirection,
  type ModalIntent,
  type ModalSize,
} from "./shared/specs"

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
        size="default"
        title="Discard leave request?"
      />
    </>
  )
}`

const sizesCode = `<div className="grid gap-6">
  <Modal open size="sm" title="Small" />
  <Modal open size="default" title="Default" />
  <Modal open size="lg" title="Large" />
</div>`

const optionsCode = `<Modal
  description="This will update the leave policy for everyone at Atrib Labs."
  primaryActionLabel="Update"
  secondaryActionLabel="Cancel"
  showCheckbox={false}
  showDivider={false}
  size="default"
  title="Update leave policy"
/>`

const noIconCode = `<Modal
  description="Give the Atrib Clinics app a new name. Everyone on the project will see it."
  primaryActionLabel="Rename"
  secondaryActionLabel="Cancel"
  showIcon={false}
  size="default"
  title="Rename project"
/>`

const featuredIconCode = `<div className="grid gap-6">
  <Modal
    description="Laila Mansour will review your leave for 24–25 November."
    headerLayout="stacked"
    iconTone="success"
    open
    primaryActionLabel="Done"
    secondaryActionLabel="View request"
    showCheckbox={false}
    title="Leave request sent"
  />
  <ConfirmModal
    confirmLabel="Delete project"
    description="This cannot be undone. All Atrib Clinics app files will be deleted."
    headerLayout="centered"
    intent="danger"
    open
    title="Delete project"
  />
</div>

// Composed: <ModalHeader layout="stacked"><ModalFeaturedIcon tone="success" /><ModalTitle>…</ModalTitle></ModalHeader>`

const footerLayoutsCode = `<Modal footerLayout="stretch" showCheckbox={false} title="Stretched actions" open />
<Modal footerLayout="vertical" showCheckbox={false} title="Stacked actions" open />
<Modal
  footer={
    <ModalFooter layout="center">
      <ModalActions>
        <ModalActionButton>Got it</ModalActionButton>
      </ModalActions>
    </ModalFooter>
  }
  title="One centered action"
  open
/>`

const confirmCode = `<ConfirmModal
  closeOnConfirm={false}
  confirmLabel="Delete project"
  description="This cannot be undone. The Atrib Clinics app and its saved reports will be deleted."
  intent="danger"
  onConfirm={onDeleteProject}
  size="default"
  title="Delete project"
/>`

const intentsCode = `<div className="grid gap-6">
  <ConfirmModal intent="default" open size="sm" title="Archive project?" />
  <ConfirmModal intent="warning" open size="sm" title="Reset leave balances?" />
  <ConfirmModal intent="danger" open size="sm" title="Delete project?" />
</div>`

const matrixCode = `<div className="relative" data-modal-matrix>
  {modalMatrixItems.map((item) => (
    <div
      key={item.id}
      className="absolute"
      data-dir={item.dir}
      data-modal-matrix-item={item.id}
      data-size={item.size}
      style={{ height: item.height, left: item.x, top: item.y, width: item.width }}
    >
      <Modal dir={item.dir} open size={item.size} title="Discard leave request?" />
    </div>
  ))}
</div>`

const rtlCode = `import { arabicModalMessages, ConfirmModal, Modal } from "@/components/ui/modal"

<div className="grid gap-6">
  <Modal
    checkboxLabel="لا تُظهر هذا مجددًا"
    description="لم يُرسل طلبك ليومي 24 و25 نوفمبر بعد. إذا أغلقت الآن فستفقده."
    dir="rtl"
    messages={arabicModalMessages}
    open
    primaryActionLabel="تجاهل"
    secondaryActionLabel="متابعة التعديل"
    size="default"
    title="تجاهل طلب الإجازة؟"
  />
  <ConfirmModal
    description="يعود رصيد الإجازات لكل فريق أتريب لابز إلى 21 يومًا. راجع التفاصيل قبل التأكيد."
    dir="rtl"
    intent="danger"
    open
    size="default"
    title="إعادة ضبط أرصدة الإجازات؟"
  />
</div>`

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
      description="Radix Dialog-backed modal primitive: Figma Small, Default, and Large sizes on a tokenized raised surface, header/body/footer anatomy with an optional divider and checkbox opt-out, ConfirmModal intents and guardrails, and full RTL coverage."
      tokens={tokens}
      base={{
        children: <ModalPreviewSurface size="default" />,
        code: baseCode,
        description:
          "The default modal shell rendered inline for documentation: header icon, title, close affordance, message, divider, checkbox, and two Button actions. Every alternative below varies one axis of this same surface.",
      }}
      alternatives={modalAlternatives}
    />
  )
}

const modalAlternatives: DocAlternative[] = [
  {
    id: "sizes",
    title: "Sizes",
    description:
      "Small, Default, and Large match the Figma widths of 440, 560, and 700 pixels while keeping the same tokenized padding and type.",
    code: sizesCode,
    children: (
      <div className="grid w-full gap-6">
        {modalSizes.map((size) => (
          <ModalPreviewSurface key={size.id} size={size.id} />
        ))}
      </div>
    ),
  },
  {
    id: "options",
    title: "Optional anatomy",
    description:
      "The divider and the checkbox opt-out can be turned off while the header, body, and footer construction stays stable.",
    code: optionsCode,
    children: (
      <ModalPreviewSurface
        description="This will update the leave policy for everyone at Atrib Labs."
        primaryActionLabel="Update"
        secondaryActionLabel="Cancel"
        showCheckbox={false}
        showDivider={false}
        size="default"
        title="Update leave policy"
      />
    ),
  },
  {
    id: "no-icon",
    title: "Header without icon",
    description:
      "With `showIcon={false}` the header collapses to title and close, and the title keeps its logical start alignment.",
    code: noIconCode,
    children: (
      <ModalPreviewSurface
        description="Give the Atrib Clinics app a new name. Everyone on the project will see it."
        primaryActionLabel="Rename"
        secondaryActionLabel="Cancel"
        showIcon={false}
        size="default"
        title="Rename project"
      />
    ),
  },
  {
    id: "featured-icon",
    title: "Featured icon header",
    description:
      "`headerLayout=\"stacked\"` puts a 48px featured icon (status-tinted subtle fill, 24px glyph) above a full-width title, and `centered` centers both. `iconTone` picks default, brand, success, info, warning, or danger; ConfirmModal defaults it to its intent. The close button pins to the top corner. Headers stay inline unless you opt in.",
    code: featuredIconCode,
    children: (
      <div className="grid w-full gap-6">
        <ModalPreviewSurface
          description="Laila Mansour will review your leave for 24–25 November."
          headerLayout="stacked"
          iconTone="success"
          primaryActionLabel="Done"
          secondaryActionLabel="View request"
          showCheckbox={false}
          size="sm"
          title="Leave request sent"
        />
        <ModalPreviewSurface
          description="This cannot be undone. All Atrib Clinics app files will be deleted."
          headerLayout="centered"
          iconTone="danger"
          primaryActionLabel="Delete project"
          secondaryActionLabel="Cancel"
          showCheckbox={false}
          size="sm"
          title="Delete project"
        />
      </div>
    ),
  },
  {
    id: "footer-layouts",
    title: "Footer layouts",
    description:
      "`ModalFooter layout` (or `footerLayout` on Modal and ConfirmModal) follows the Figma footer types: `basic` end-aligns the actions, `stretch` splits the row between them 12 apart, `vertical` stacks full-width buttons, and `center` centers a single 200px action.",
    code: footerLayoutsCode,
    children: (
      <div className="grid w-full gap-6">
        <ModalPreviewSurface footerLayout="stretch" showCheckbox={false} size="sm" title="Stretched actions" />
        <ModalPreviewSurface footerLayout="vertical" showCheckbox={false} size="sm" title="Stacked actions" />
        <ModalPreviewSurface
          description="Laila Mansour approved your leave for 24–25 November. Good luck with your exams!"
          footerLayout="center"
          primaryActionLabel="Got it"
          showCheckbox={false}
          singleAction
          size="sm"
          title="One centered action"
        />
      </div>
    ),
  },
  {
    id: "confirm",
    title: "Confirm",
    description:
      "ConfirmModal adds alert-dialog semantics, danger and warning intent, safe initial focus on cancel, guarded outside dismissal, and loading or disabled confirm states.",
    code: confirmCode,
    children: (
      <ConfirmModalPreviewSurface
        confirmLabel="Delete project"
        description="This cannot be undone. The Atrib Clinics app and its saved reports will be deleted."
        intent="danger"
        size="default"
        title="Delete project"
      />
    ),
  },
  {
    id: "intents",
    title: "Confirm intents",
    description:
      "Each intent sets both the header icon tone and the confirm Button variant, so the decision weight reads the same in copy and color.",
    code: intentsCode,
    children: (
      <div className="grid w-full gap-6">
        {modalIntentRows.map((intent) => (
          <ConfirmModalPreviewSurface
            key={intent.id}
            intent={intent.id as ModalIntent}
            size="sm"
            title={`${intent.label} confirmation`}
          />
        ))}
      </div>
    ),
  },
  {
    id: "matrix",
    title: "Figma matrix",
    description:
      "The six-node Figma modal matrix reproduced from the installed component surface: every size in both directions at its published frame size.",
    code: matrixCode,
    children: (
      <div className="min-w-0 overflow-auto rounded-lg border border-border bg-muted/20 p-4">
        <div
          className="relative shrink-0 bg-background"
          data-modal-matrix
          style={{
            height: 1128,
            width: 2006,
          }}
        >
          {modalMatrixItems.map((item) => (
            <div
              key={item.id}
              className="absolute"
              data-dir={item.dir}
              data-modal-matrix-item={item.id}
              data-size={item.size}
              style={{
                height: item.height,
                left: item.x,
                top: item.y,
                width: item.width,
              }}
            >
              <ModalPreviewSurface dir={item.dir} size={item.size} />
            </div>
          ))}
        </div>
      </div>
    ),
  },
  {
    id: "rtl",
    title: "RTL",
    description:
      "Arabic copy mirrors close placement, title alignment, and footer order through logical properties alone; the checkbox stays on the reading start side while actions stay grouped at the opposite edge.",
    code: rtlCode,
    children: (
      <div className="grid w-full gap-6">
        <ModalPreviewSurface dir="rtl" size="default" />
        <ConfirmModalPreviewSurface dir="rtl" intent="danger" size="default" />
      </div>
    ),
  },
]

function ConfirmModalPreviewSurface({
  confirmLabel,
  description,
  dir = "ltr",
  intent = "danger",
  size = "sm",
  title,
}: {
  confirmLabel?: React.ReactNode
  description?: React.ReactNode
  dir?: ModalDirection
  intent?: ModalIntent
  size?: ModalSize
  title?: React.ReactNode
}) {
  const isRtl = dir === "rtl"
  const resolvedTitle =
    title ??
    (isRtl ? "إعادة ضبط أرصدة الإجازات؟" : "Reset leave balances?")
  const resolvedDescription =
    description ??
    (isRtl
      ? "يعود رصيد الإجازات لكل فريق أتريب لابز إلى 21 يومًا. راجع التفاصيل قبل التأكيد."
      : "Everyone at Atrib Labs goes back to 21 days of leave. Review before you confirm.")
  const resolvedCancelLabel = isRtl ? "إلغاء" : "Cancel"
  const resolvedConfirmLabel =
    confirmLabel ?? (isRtl ? "تأكيد" : "Confirm")

  return (
    <ModalSurface data-intent={intent} dir={dir} size={size}>
      <ModalHeader>
        <ModalHeaderIcon intent={intent}>
          {intent === "default" ? null : (
            <TriangleAlertIcon
              aria-hidden="true"
              className="size-[var(--bh-space-3xl-16)]"
              strokeWidth={2}
            />
          )}
        </ModalHeaderIcon>
        <h3
          dir="auto"
          className="min-w-0 flex-1 text-start text-[length:var(--bh-text-heading-sm-semibold-font-size)] font-[var(--bh-text-heading-sm-semibold-font-weight)] leading-[var(--bh-text-heading-sm-semibold-line-height)] tracking-[var(--bh-text-heading-sm-semibold-letter-spacing)] text-[var(--bh-content-default)]"
        >
          {resolvedTitle}
        </h3>
      </ModalHeader>
      <ModalBody>
        <p
          dir="auto"
          className="min-w-0 flex-1 text-start text-[length:var(--bh-text-body-md-regular-font-size)] font-[var(--bh-text-body-md-regular-font-weight)] leading-[var(--bh-text-body-md-regular-line-height)] tracking-[var(--bh-text-body-md-regular-letter-spacing)] text-[var(--bh-content-subtle)]"
        >
          {resolvedDescription}
        </p>
      </ModalBody>
      <ModalDivider />
      <ModalFooter>
        <ModalActions>
          <ModalActionButton variant="soft">{resolvedCancelLabel}</ModalActionButton>
          <ModalActionButton variant={getConfirmPreviewButtonVariant(intent)}>
            {resolvedConfirmLabel}
          </ModalActionButton>
        </ModalActions>
      </ModalFooter>
    </ModalSurface>
  )
}

function getConfirmPreviewButtonVariant(intent: ModalIntent) {
  return intent === "danger" ? "danger" : "default"
}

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

  return (
    <ModalSurface dir={dir} size={size}>
      <ModalHeader layout={headerLayout}>
        {showIcon ? (
          headerLayout === "inline" ? (
            <ModalHeaderIcon />
          ) : (
            <ModalFeaturedIcon tone={iconTone} />
          )
        ) : null}
        <h3
          data-slot="modal-title"
          dir="auto"
          className="min-w-0 flex-1 text-start text-[length:var(--bh-text-heading-sm-semibold-font-size)] font-[var(--bh-text-heading-sm-semibold-font-weight)] leading-[var(--bh-text-heading-sm-semibold-line-height)] tracking-[var(--bh-text-heading-sm-semibold-letter-spacing)] text-[var(--bh-content-default)]"
        >
          {resolvedTitle}
        </h3>
        <button
          aria-label="Close modal"
          data-slot="modal-close"
          className="absolute end-[var(--bh-space-3xl-16)] top-1/2 inline-flex size-[var(--bh-space-6xl-32)] -translate-y-1/2 items-center justify-center rounded-[var(--bh-radius-full)] border-0 bg-transparent p-0 text-[var(--bh-content-subtle)]"
          type="button"
        >
          <XIcon
            aria-hidden="true"
            className="size-[var(--bh-space-5xl-24)]"
            strokeWidth={2}
          />
        </button>
      </ModalHeader>
      <ModalBody>
        <p
          dir="auto"
          className="min-w-0 flex-1 text-start text-[length:var(--bh-text-body-md-regular-font-size)] font-[var(--bh-text-body-md-regular-font-weight)] leading-[var(--bh-text-body-md-regular-line-height)] tracking-[var(--bh-text-body-md-regular-letter-spacing)] text-[var(--bh-content-subtle)]"
        >
          {resolvedDescription}
        </p>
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
  )
}
