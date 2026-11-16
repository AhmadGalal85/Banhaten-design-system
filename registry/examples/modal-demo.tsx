import * as React from "react"

import { Button } from "@/components/ui/button"
import {
  arabicModalMessages,
  Modal,
  ModalActionButton,
  ModalActions,
  ModalBody,
  ModalCloseButton,
  ModalContent,
  ModalDescription,
  ModalDivider,
  ModalFeaturedIcon,
  ModalFooter,
  ModalHeader,
  ModalHeaderIcon,
  ModalRoot,
  ModalTitle,
  ModalTrigger,
} from "@/components/ui/modal"

export function ModalDemo() {
  // The Modal shorthand builds the whole structure from props, so it is driven
  // by open state rather than a trigger child.
  const [confirmOpen, setConfirmOpen] = React.useState(false)

  return (
    <div className="grid gap-[var(--bh-space-5xl-24)]">
      {/* Compose the primitives when a control in the page opens the modal. */}
      <ModalRoot>
        <ModalTrigger asChild>
          <Button variant="outline">Discard request</Button>
        </ModalTrigger>
        <ModalContent size="default">
          <ModalHeader>
            <ModalHeaderIcon />
            <ModalTitle>Discard leave request?</ModalTitle>
            <ModalCloseButton />
          </ModalHeader>
          <ModalBody>
            <ModalDescription>
              Your request for 24–25 November isn’t sent yet. If you close now,
              it will be lost.
            </ModalDescription>
          </ModalBody>
          <ModalDivider />
          <ModalFooter>
            <ModalActions>
              <ModalActionButton variant="soft">Keep editing</ModalActionButton>
              <ModalActionButton>Discard</ModalActionButton>
            </ModalActions>
          </ModalFooter>
        </ModalContent>
      </ModalRoot>

      {/* A stacked header puts the large featured icon above the title. */}
      <ModalRoot>
        <ModalTrigger asChild>
          <Button variant="outline">Send request</Button>
        </ModalTrigger>
        <ModalContent size="sm">
          <ModalHeader layout="stacked">
            <ModalFeaturedIcon tone="success" />
            <ModalTitle>Leave request sent</ModalTitle>
            <ModalCloseButton />
          </ModalHeader>
          <ModalBody>
            <ModalDescription>
              Laila Mansour will review your leave for 24–25 November.
            </ModalDescription>
          </ModalBody>
          <ModalFooter layout="stretch">
            <ModalActions>
              <ModalActionButton variant="soft">View request</ModalActionButton>
              <ModalActionButton>Done</ModalActionButton>
            </ModalActions>
          </ModalFooter>
        </ModalContent>
      </ModalRoot>

      {/* `messages` localizes the chrome; `title` and `description` are your
          content, so the caller always supplies them. */}
      <div dir="rtl">
        <Button onClick={() => setConfirmOpen(true)} variant="outline">
          تجاهل الطلب
        </Button>
        <Modal
          checkboxLabel="لا تُظهر هذا مجددًا"
          description="لم يُرسل طلبك ليومي 24 و25 نوفمبر بعد. إذا أغلقت الآن فستفقده."
          dir="rtl"
          messages={arabicModalMessages}
          onOpenChange={setConfirmOpen}
          open={confirmOpen}
          primaryActionLabel="تجاهل"
          secondaryActionLabel="متابعة التعديل"
          size="default"
          title="تجاهل طلب الإجازة؟"
        />
      </div>
    </div>
  )
}
