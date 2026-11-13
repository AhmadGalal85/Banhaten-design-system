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
          <Button variant="outline">Publish release</Button>
        </ModalTrigger>
        <ModalContent size="default">
          <ModalHeader>
            <ModalHeaderIcon />
            <ModalTitle>Publish this release?</ModalTitle>
            <ModalCloseButton />
          </ModalHeader>
          <ModalBody>
            <ModalDescription>
              Everyone on the team will see the new version immediately. You can
              roll it back from the releases page.
            </ModalDescription>
          </ModalBody>
          <ModalDivider />
          <ModalFooter>
            <ModalActions>
              <ModalActionButton variant="soft">Cancel</ModalActionButton>
              <ModalActionButton>Publish</ModalActionButton>
            </ModalActions>
          </ModalFooter>
        </ModalContent>
      </ModalRoot>

      {/* A stacked header puts the large featured icon above the title. */}
      <ModalRoot>
        <ModalTrigger asChild>
          <Button variant="outline">Save workspace</Button>
        </ModalTrigger>
        <ModalContent size="sm">
          <ModalHeader layout="stacked">
            <ModalFeaturedIcon tone="success" />
            <ModalTitle>Workspace updated</ModalTitle>
            <ModalCloseButton />
          </ModalHeader>
          <ModalBody>
            <ModalDescription>
              Your changes are live for every team member.
            </ModalDescription>
          </ModalBody>
          <ModalFooter layout="stretch">
            <ModalActions>
              <ModalActionButton variant="soft">View changes</ModalActionButton>
              <ModalActionButton>Done</ModalActionButton>
            </ModalActions>
          </ModalFooter>
        </ModalContent>
      </ModalRoot>

      {/* `messages` localizes the chrome; `title` and `description` are your
          content, so the caller always supplies them. */}
      <div dir="rtl">
        <Button onClick={() => setConfirmOpen(true)} variant="outline">
          نشر الإصدار
        </Button>
        <Modal
          description="راجع التفاصيل قبل المتابعة. يمكنك التراجع لاحقًا من صفحة الإصدارات."
          dir="rtl"
          messages={arabicModalMessages}
          onOpenChange={setConfirmOpen}
          open={confirmOpen}
          size="default"
          title="هل تريد نشر هذا الإصدار؟"
        />
      </div>
    </div>
  )
}
