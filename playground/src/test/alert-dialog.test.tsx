import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogBody,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogIcon,
  AlertDialogTitle,
  type AlertDialogContentProps,
  type AlertDialogIntent,
} from "@/components/ui/alert-dialog"
import { ConfirmModal } from "@/components/ui/modal"

const dangerFill = "bg-[var(--bh-interactive-danger-default)]"
const softDangerFill = "bg-[var(--bh-interactive-danger-soft-default)]"
const primaryFill = "bg-[var(--bh-interactive-brand-default)]"
const secondaryFill = "bg-[var(--bh-interactive-secondary-default)]"
const softFill = "bg-[var(--bh-interactive-soft-default)]"
const outlineFill = "bg-[var(--bh-interactive-outlined-default)]"

function renderAlertDialog({
  actionVariant,
  contentProps,
  iconIntent,
}: {
  actionVariant?: "danger" | "default" | "secondary"
  contentProps?: AlertDialogContentProps
  iconIntent?: AlertDialogIntent
} = {}) {
  return render(
    <AlertDialog defaultOpen>
      <AlertDialogContent {...contentProps}>
        <AlertDialogHeader>
          <AlertDialogIcon data-testid="icon" intent={iconIntent} />
          <AlertDialogTitle>Delete this project?</AlertDialogTitle>
        </AlertDialogHeader>
        <AlertDialogBody>
          <AlertDialogDescription>This can't be undone.</AlertDialogDescription>
        </AlertDialogBody>
        <AlertDialogFooter data-testid="footer">
          <AlertDialogCancel>Keep project</AlertDialogCancel>
          <AlertDialogAction variant={actionVariant}>Delete project</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}

describe("AlertDialog", () => {
  it("is an alert dialog named by its title and described by its description", () => {
    render(
      <AlertDialog defaultOpen>
        <AlertDialogContent>
          <AlertDialogTitle>Delete this project?</AlertDialogTitle>
          <AlertDialogDescription>This can't be undone.</AlertDialogDescription>
          <AlertDialogFooter>
            <AlertDialogCancel>Keep project</AlertDialogCancel>
            <AlertDialogAction>Delete project</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    )

    const dialog = screen.getByRole("alertdialog", { name: "Delete this project?" })
    expect(dialog).toHaveAccessibleDescription("This can't be undone.")
  })

  it("focuses Cancel on open and closes on Escape", () => {
    render(
      <AlertDialog defaultOpen>
        <AlertDialogContent>
          <AlertDialogTitle>Delete this project?</AlertDialogTitle>
          <AlertDialogDescription>This can't be undone.</AlertDialogDescription>
          <AlertDialogFooter>
            <AlertDialogCancel>Keep project</AlertDialogCancel>
            <AlertDialogAction>Delete project</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    )

    expect(screen.getByRole("button", { name: "Keep project" })).toHaveFocus()

    fireEvent.keyDown(screen.getByRole("alertdialog"), { key: "Escape" })
    expect(screen.queryByRole("alertdialog")).toBeNull()
  })

  it("defaults to the danger intent for the icon and the action", () => {
    renderAlertDialog()

    expect(screen.getByRole("alertdialog")).toHaveAttribute("data-intent", "danger")
    expect(screen.getByTestId("icon")).toHaveAttribute("data-intent", "danger")
    // A delete uses the Soft Danger button, not the solid red one.
    const action = screen.getByRole("button", { name: "Delete project" })
    expect(action).toHaveClass(softDangerFill)
    expect(action).not.toHaveClass(dangerFill)
  })

  it.each([
    ["warning", primaryFill],
    ["default", primaryFill],
    ["danger", softDangerFill],
  ] as const)("intent %s on the content sets the icon and the action", (intent, fill) => {
    renderAlertDialog({ contentProps: { intent } })

    expect(screen.getByTestId("icon")).toHaveAttribute("data-intent", intent)
    expect(screen.getByRole("button", { name: "Delete project" })).toHaveClass(fill)
  })

  it("lets the icon intent and the action variant override the content intent", () => {
    renderAlertDialog({
      actionVariant: "danger",
      contentProps: { intent: "default" },
      iconIntent: "warning",
    })

    expect(screen.getByTestId("icon")).toHaveAttribute("data-intent", "warning")
    expect(screen.getByRole("button", { name: "Delete project" })).toHaveClass(dangerFill)
  })

  it.each([
    [undefined, "sm"],
    ["sm", "sm"],
    ["md", "md"],
    ["lg", "lg"],
    ["default", "md"],
  ] as const)("size %s renders as %s", (size, resolved) => {
    renderAlertDialog({ contentProps: { size } })

    const dialog = screen.getByRole("alertdialog")
    expect(dialog).toHaveAttribute("data-size", resolved)
  })

  it("renders the deprecated default size at the md width", () => {
    renderAlertDialog({ contentProps: { size: "default" } })

    expect(screen.getByRole("alertdialog")).toHaveClass(
      "[--bh-alert-dialog-width:var(--bh-width-xl-576)]"
    )
  })

  it("stacks the footer actions until the dialog is 384px wide", () => {
    renderAlertDialog()

    expect(screen.getByRole("alertdialog")).toHaveClass("@container/alert-dialog")
    expect(screen.getByTestId("footer")).toHaveClass(
      "flex-col-reverse",
      "items-stretch",
      "@sm/alert-dialog:flex-row",
      "@sm/alert-dialog:items-center"
    )
  })

  it("puts the 48px icon above the title in a stacked header", () => {
    renderAlertDialog()

    expect(screen.getByTestId("icon")).toHaveClass("size-[var(--bh-space-8xl-48)]")
    expect(screen.getByTestId("icon").parentElement).toHaveClass("flex-col", "items-start")
  })

  it("aligns to the start by default and centers with align=center", () => {
    const { unmount } = renderAlertDialog()
    expect(screen.getByRole("alertdialog")).toHaveAttribute("data-align", "start")
    unmount()

    renderAlertDialog({ contentProps: { align: "center" } })
    expect(screen.getByRole("alertdialog")).toHaveAttribute("data-align", "center")
    expect(screen.getByTestId("footer")).toHaveClass(
      "@sm/alert-dialog:group-data-[align=center]/alert-dialog:[&>*]:flex-1"
    )
  })

  it("gives a danger dialog an Outline Cancel next to the Soft Danger action", () => {
    renderAlertDialog()
    const cancel = screen.getByRole("button", { name: "Keep project" })
    expect(cancel).toHaveClass(outlineFill)
    expect(cancel).not.toHaveClass(secondaryFill)
  })

  it("gives a tinted footer an Secondary Cancel and a plain footer a Soft Cancel", () => {
    const { unmount } = renderAlertDialog({ contentProps: { intent: "default" } })
    expect(screen.getByTestId("footer")).toHaveAttribute("data-appearance", "tinted")
    expect(screen.getByTestId("footer")).toHaveClass("bg-[var(--bh-bg-raised-subtle)]", "p-[var(--bh-space-3xl-16)]", "[--bh-interactive-secondary-default:var(--bh-bg-raised)]")
    expect(screen.getByRole("button", { name: "Keep project" })).toHaveClass(secondaryFill)
    unmount()

    render(
      <AlertDialog defaultOpen>
        <AlertDialogContent intent="default">
          <AlertDialogTitle>Sign out of all devices?</AlertDialogTitle>
          <AlertDialogDescription>You'll need to sign in again.</AlertDialogDescription>
          <AlertDialogFooter appearance="plain" data-testid="plain-footer">
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction>Sign out</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    )
    expect(screen.getByTestId("plain-footer")).not.toHaveClass("bg-[var(--bh-bg-raised-subtle)]")
    expect(screen.getByRole("button", { name: "Cancel" })).toHaveClass(softFill)
  })

  it("keeps the alert dialog semantics in right to left", () => {
    render(
      <AlertDialog defaultOpen>
        <AlertDialogContent dir="rtl">
          <AlertDialogTitle>هل تريد حذف هذا المشروع؟</AlertDialogTitle>
          <AlertDialogDescription>لا يمكن التراجع عن ذلك.</AlertDialogDescription>
          <AlertDialogFooter>
            <AlertDialogCancel>إلغاء</AlertDialogCancel>
            <AlertDialogAction>حذف المشروع</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    )

    const dialog = screen.getByRole("alertdialog", { name: "هل تريد حذف هذا المشروع؟" })
    expect(dialog).toHaveAttribute("dir", "rtl")
    expect(screen.getByRole("button", { name: "إلغاء" })).toHaveFocus()
  })
})

describe("ConfirmModal intent", () => {
  it("passes a warning intent through to a primary confirm", () => {
    render(
      <ConfirmModal
        confirmLabel="Revoke access"
        defaultOpen
        intent="warning"
        title="Revoke access?"
      />
    )

    expect(screen.getByRole("alertdialog")).toHaveAttribute("data-intent", "warning")
    // ConfirmModal uses the Alert Dialog footer, so its Cancel is Secondary on the tinted band.
    expect(screen.getByRole("button", { name: "Cancel" })).toHaveClass(secondaryFill)
    expect(screen.getByRole("button", { name: "Cancel" })).not.toHaveClass(softFill)
    const confirm = screen.getByRole("button", { name: "Revoke access" })
    expect(confirm).toHaveClass(primaryFill)
    expect(confirm).not.toHaveClass(dangerFill)
  })
})
