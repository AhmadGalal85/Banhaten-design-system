import * as React from "react"
import { Trash2Icon } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Field,
  FieldControl,
  FieldDescription,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import {
  ModalActionButton,
  ModalActions,
  ModalBody,
  ModalCloseButton,
  ModalContent,
  ModalDescription,
  ModalDivider,
  ModalFooter,
  ModalHeader,
  ModalHeaderIcon,
  ModalRoot,
  ModalTitle,
  ModalTrigger,
} from "@/components/ui/modal"

import type { DemoDirection } from "../types"

const copy = {
  ltr: {
    cancel: "Cancel",
    close: "Close dialog",
    confirm: "Delete project",
    consequences:
      "This deletes all 2,380 files in the project. Your team loses access right away, and you can’t undo this.",
    fieldHelp: "Type the project name exactly as shown to continue.",
    fieldLabel: "Project name",
    projectName: "Clinic booking app",
    projectNote: "Last updated 12 November 2026",
    title: "Delete this project?",
    trigger: "Delete project",
  },
  rtl: {
    cancel: "إلغاء",
    close: "إغلاق النافذة",
    confirm: "حذف المشروع",
    consequences:
      "سيُحذف كل ملفات المشروع وعددها 2,380 ملفاً. سيفقد فريقك الوصول فوراً، ولا يمكن التراجع عن ذلك.",
    fieldHelp: "اكتب اسم المشروع كما هو موضح للمتابعة.",
    fieldLabel: "اسم المشروع",
    projectName: "تطبيق حجز العيادة",
    projectNote: "آخر تحديث 12 نوفمبر 2026",
    title: "حذف هذا المشروع؟",
    trigger: "حذف المشروع",
  },
} as const

export function Demo({ direction }: { direction: DemoDirection }) {
  const text = copy[direction]
  const [open, setOpen] = React.useState(false)
  const [typed, setTyped] = React.useState("")
  const [themeClass, setThemeClass] = React.useState<string>()
  const matches = typed.trim() === text.projectName

  function handleOpenChange(next: boolean) {
    setOpen(next)
    if (!next) setTyped("")
  }

  return (
    <div
      ref={(node) => setThemeClass(node?.closest(".dark") ? "dark" : undefined)}
      className="flex flex-col items-center gap-[var(--bh-space-md-8)]"
    >
      <p className="m-0 text-sm text-muted-foreground" dir={direction}>
        {text.projectName} · {text.projectNote}
      </p>
      <ModalRoot open={open} onOpenChange={handleOpenChange}>
        <ModalTrigger asChild>
          <Button variant="danger">
            <Trash2Icon aria-hidden="true" data-icon="inline-start" />
            {text.trigger}
          </Button>
        </ModalTrigger>
        <ModalContent className={themeClass} dir={direction} size="default">
          <ModalHeader>
            <ModalHeaderIcon intent="danger" />
            <ModalTitle>{text.title}</ModalTitle>
            <ModalCloseButton label={text.close} />
          </ModalHeader>
          <ModalBody className="flex-col gap-[var(--bh-space-3xl-16)]">
            <ModalDescription>{text.consequences}</ModalDescription>
            <Field className="w-full">
              <FieldLabel required>{text.fieldLabel}</FieldLabel>
              <FieldControl>
                <Input
                  autoComplete="off"
                  dir={direction}
                  onChange={(event) => setTyped(event.target.value)}
                  placeholder={text.projectName}
                  value={typed}
                />
              </FieldControl>
              <FieldDescription>{text.fieldHelp}</FieldDescription>
            </Field>
          </ModalBody>
          <ModalDivider />
          <ModalFooter>
            <ModalActions>
              <ModalActionButton
                onClick={() => handleOpenChange(false)}
                variant="soft"
              >
                {text.cancel}
              </ModalActionButton>
              <ModalActionButton
                disabled={!matches}
                onClick={() => handleOpenChange(false)}
                variant="danger"
              >
                {text.confirm}
              </ModalActionButton>
            </ModalActions>
          </ModalFooter>
        </ModalContent>
      </ModalRoot>
    </div>
  )
}
