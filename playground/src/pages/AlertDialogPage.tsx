import { InfoIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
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
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { ComponentDocPage, type DocAlternative } from "./shared/component-doc-page"

const baseCode = `import { Button } from "@/components/ui/button"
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
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"

export function AlertDialogBase() {
  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button size="md" variant="danger">
          Delete project
        </Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogIcon intent="danger" />
          <AlertDialogTitle>Delete Atrib Clinics app?</AlertDialogTitle>
        </AlertDialogHeader>
        <AlertDialogBody>
          <AlertDialogDescription>
            This action cannot be undone. All screens, prototypes, and comments
            in the project will be permanently removed.
          </AlertDialogDescription>
        </AlertDialogBody>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction>Delete project</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}`

const intentsCode = `<div className="flex flex-wrap items-center gap-3">
  <AlertDialog>
    <AlertDialogTrigger asChild>
      <Button size="md" variant="soft">
        Default intent
      </Button>
    </AlertDialogTrigger>
    <AlertDialogContent>
      <AlertDialogHeader>
        <AlertDialogIcon intent="default">
          <InfoIcon className="size-[var(--bh-space-3xl-16)]" />
        </AlertDialogIcon>
        <AlertDialogTitle>Discard leave request?</AlertDialogTitle>
      </AlertDialogHeader>
      <AlertDialogBody>
        <AlertDialogDescription>
          Your request for 24–25 November isn’t sent yet. If you close now, it
          will be lost.
        </AlertDialogDescription>
      </AlertDialogBody>
      <AlertDialogFooter>
        <AlertDialogCancel>Keep editing</AlertDialogCancel>
        <AlertDialogAction variant="default">Discard</AlertDialogAction>
      </AlertDialogFooter>
    </AlertDialogContent>
  </AlertDialog>

  <AlertDialog>
    <AlertDialogTrigger asChild>
      <Button size="md" variant="secondary">
        Warning intent
      </Button>
    </AlertDialogTrigger>
    <AlertDialogContent>
      <AlertDialogHeader>
        <AlertDialogIcon intent="warning" />
        <AlertDialogTitle>Revoke Nile Shipping key?</AlertDialogTitle>
      </AlertDialogHeader>
      <AlertDialogBody>
        <AlertDialogDescription>
          The Nile Shipping tracking app will stop syncing parcels immediately.
        </AlertDialogDescription>
      </AlertDialogBody>
      <AlertDialogFooter>
        <AlertDialogCancel>Cancel</AlertDialogCancel>
        <AlertDialogAction>Revoke key</AlertDialogAction>
      </AlertDialogFooter>
    </AlertDialogContent>
  </AlertDialog>

  <AlertDialog>
    <AlertDialogTrigger asChild>
      <Button size="md" variant="danger">
        Danger intent
      </Button>
    </AlertDialogTrigger>
    <AlertDialogContent>
      <AlertDialogHeader>
        <AlertDialogIcon intent="danger" />
        <AlertDialogTitle>Delete Atrib Labs workspace?</AlertDialogTitle>
      </AlertDialogHeader>
      <AlertDialogBody>
        <AlertDialogDescription>
          Every project, member, and integration in Atrib Labs is removed
          permanently.
        </AlertDialogDescription>
      </AlertDialogBody>
      <AlertDialogFooter>
        <AlertDialogCancel>Cancel</AlertDialogCancel>
        <AlertDialogAction>Delete workspace</AlertDialogAction>
      </AlertDialogFooter>
    </AlertDialogContent>
  </AlertDialog>
</div>`

const sizesCode = `<div className="flex flex-wrap items-center gap-3">
  {["sm", "default", "lg"].map((size) => (
    <AlertDialog key={size}>
      <AlertDialogTrigger asChild>
        <Button size="md" variant="soft">
          {size}
        </Button>
      </AlertDialogTrigger>
      <AlertDialogContent size={size}>
        <AlertDialogHeader>
          <AlertDialogIcon intent="danger" />
          <AlertDialogTitle>Delete Atrib Clinics app?</AlertDialogTitle>
        </AlertDialogHeader>
        <AlertDialogBody>
          <AlertDialogDescription>
            The {size} width keeps the same header, body, and footer rhythm.
          </AlertDialogDescription>
        </AlertDialogBody>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction>Delete</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  ))}
</div>`

const actionsCode = `<div className="flex flex-wrap items-center gap-3">
  <AlertDialog>
    <AlertDialogTrigger asChild>
      <Button size="md" variant="soft">
        Confirmed action
      </Button>
    </AlertDialogTrigger>
    <AlertDialogContent>
      <AlertDialogHeader>
        <AlertDialogIcon intent="default">
          <InfoIcon className="size-[var(--bh-space-3xl-16)]" />
        </AlertDialogIcon>
        <AlertDialogTitle>Publish the new timetable?</AlertDialogTitle>
      </AlertDialogHeader>
      <AlertDialogBody>
        <AlertDialogDescription>
          The winter timetable goes out to every rider of the Banha station app.
        </AlertDialogDescription>
      </AlertDialogBody>
      <AlertDialogFooter>
        <AlertDialogCancel>Not yet</AlertDialogCancel>
        <AlertDialogAction variant="default">Publish</AlertDialogAction>
      </AlertDialogFooter>
    </AlertDialogContent>
  </AlertDialog>

  <AlertDialog>
    <AlertDialogTrigger asChild>
      <Button size="md" variant="soft">
        Blocked action
      </Button>
    </AlertDialogTrigger>
    <AlertDialogContent>
      <AlertDialogHeader>
        <AlertDialogIcon intent="warning" />
        <AlertDialogTitle>Transfer ownership?</AlertDialogTitle>
      </AlertDialogHeader>
      <AlertDialogBody>
        <AlertDialogDescription>
          Pick who takes over Atrib Labs before the transfer can be confirmed.
        </AlertDialogDescription>
      </AlertDialogBody>
      <AlertDialogFooter>
        <AlertDialogCancel>Cancel</AlertDialogCancel>
        <AlertDialogAction disabled>Transfer</AlertDialogAction>
      </AlertDialogFooter>
    </AlertDialogContent>
  </AlertDialog>
</div>`

const compositionCode = `<AlertDialog>
  <AlertDialogTrigger asChild>
    <Button size="md" variant="danger">
      Delete payroll run
    </Button>
  </AlertDialogTrigger>
  <AlertDialogContent size="default">
    <AlertDialogHeader>
      <AlertDialogIcon intent="danger" />
      <AlertDialogTitle>Delete the November payroll run?</AlertDialogTitle>
    </AlertDialogHeader>
    <AlertDialogBody className="flex-col gap-[var(--bh-space-lg-10)]">
      <AlertDialogDescription>
        This removes the payroll run and everything attached to it:
      </AlertDialogDescription>
      <ul className="grid list-disc gap-[var(--bh-space-xs-4)] ps-[var(--bh-space-4xl-20)] text-sm text-[var(--bh-content-subtle)]">
        <li>24 payslips and their PDF copies</li>
        <li>All bonuses and deductions for November</li>
        <li>The bank transfer file for 30 November</li>
      </ul>
    </AlertDialogBody>
    <AlertDialogFooter>
      <AlertDialogCancel>Cancel</AlertDialogCancel>
      <AlertDialogAction>Delete payroll run</AlertDialogAction>
    </AlertDialogFooter>
  </AlertDialogContent>
</AlertDialog>`

const rtlCode = `<div dir="rtl">
  <AlertDialog>
    <AlertDialogTrigger asChild>
      <Button size="md" variant="danger">
        حذف المشروع
      </Button>
    </AlertDialogTrigger>
    <AlertDialogContent dir="rtl">
      <AlertDialogHeader>
        <AlertDialogIcon intent="danger" />
        <AlertDialogTitle>هل تريد حذف تطبيق عيادات أتريب؟</AlertDialogTitle>
      </AlertDialogHeader>
      <AlertDialogBody>
        <AlertDialogDescription>
          لا يمكن التراجع عن هذا الإجراء. سيتم حذف جميع الشاشات والنماذج الأولية
          والتعليقات في المشروع نهائيًا.
        </AlertDialogDescription>
      </AlertDialogBody>
      <AlertDialogFooter>
        <AlertDialogCancel>إلغاء</AlertDialogCancel>
        <AlertDialogAction>حذف المشروع</AlertDialogAction>
      </AlertDialogFooter>
    </AlertDialogContent>
  </AlertDialog>
</div>`

export function AlertDialogPage() {
  return (
    <ComponentDocPage
      componentId="alert-dialog"
      title="Alert Dialog"
      description="Radix AlertDialog-backed confirmation surface for destructive or consequential actions: semantic intents, three widths, safe cancel and destructive action pairing, focus safety, and RTL-safe copy."
      base={{
        children: (
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button size="md" variant="danger">
                Delete project
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogIcon intent="danger" />
                <AlertDialogTitle>Delete Atrib Clinics app?</AlertDialogTitle>
              </AlertDialogHeader>
              <AlertDialogBody>
                <AlertDialogDescription>
                  This action cannot be undone. All screens, prototypes, and
                  comments in the project will be permanently removed.
                </AlertDialogDescription>
              </AlertDialogBody>
              <AlertDialogFooter>
                <AlertDialogCancel>Cancel</AlertDialogCancel>
                <AlertDialogAction>Delete project</AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        ),
        code: baseCode,
        description:
          "The canonical destructive confirmation: a danger trigger, a danger intent icon, a safe cancel, and a destructive action. Open it to inspect the surface; every alternative below varies one axis of this component.",
      }}
      alternatives={alertDialogAlternatives}
    />
  )
}

const alertDialogAlternatives: DocAlternative[] = [
  {
    id: "intents",
    title: "Intents",
    description:
      "`AlertDialogIcon` carries the semantic intent: default for neutral confirmations, warning for reversible-but-disruptive changes, danger for destruction.",
    code: intentsCode,
    children: (
      <div className="flex flex-wrap items-center gap-3">
        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button size="md" variant="soft">
              Default intent
            </Button>
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogIcon intent="default">
                <InfoIcon className="size-[var(--bh-space-3xl-16)]" />
              </AlertDialogIcon>
              <AlertDialogTitle>Discard leave request?</AlertDialogTitle>
            </AlertDialogHeader>
            <AlertDialogBody>
              <AlertDialogDescription>
                Your request for 24–25 November isn’t sent yet. If you close
                now, it will be lost.
              </AlertDialogDescription>
            </AlertDialogBody>
            <AlertDialogFooter>
              <AlertDialogCancel>Keep editing</AlertDialogCancel>
              <AlertDialogAction variant="default">Discard</AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>

        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button size="md" variant="secondary">
              Warning intent
            </Button>
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogIcon intent="warning" />
              <AlertDialogTitle>Revoke Nile Shipping key?</AlertDialogTitle>
            </AlertDialogHeader>
            <AlertDialogBody>
              <AlertDialogDescription>
                The Nile Shipping tracking app will stop syncing parcels
                immediately.
              </AlertDialogDescription>
            </AlertDialogBody>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction>Revoke key</AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>

        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button size="md" variant="danger">
              Danger intent
            </Button>
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogIcon intent="danger" />
              <AlertDialogTitle>Delete Atrib Labs workspace?</AlertDialogTitle>
            </AlertDialogHeader>
            <AlertDialogBody>
              <AlertDialogDescription>
                Every project, member, and integration in Atrib Labs is removed
                permanently.
              </AlertDialogDescription>
            </AlertDialogBody>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction>Delete workspace</AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    ),
  },
  {
    id: "sizes",
    title: "Sizes",
    description:
      "Three widths built from spacing tokens. `sm` is the default; `default` and `lg` widen the surface without changing the header, body, or footer rhythm.",
    code: sizesCode,
    children: (
      <div className="flex flex-wrap items-center gap-3">
        {(["sm", "default", "lg"] as const).map((size) => (
          <AlertDialog key={size}>
            <AlertDialogTrigger asChild>
              <Button size="md" variant="soft">
                {size}
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent size={size}>
              <AlertDialogHeader>
                <AlertDialogIcon intent="danger" />
                <AlertDialogTitle>Delete Atrib Clinics app?</AlertDialogTitle>
              </AlertDialogHeader>
              <AlertDialogBody>
                <AlertDialogDescription>
                  The {size} width keeps the same header, body, and footer
                  rhythm.
                </AlertDialogDescription>
              </AlertDialogBody>
              <AlertDialogFooter>
                <AlertDialogCancel>Cancel</AlertDialogCancel>
                <AlertDialogAction>Delete</AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        ))}
      </div>
    ),
  },
  {
    id: "actions",
    title: "Action states",
    description:
      "`AlertDialogAction` takes every Button prop, so a confirmation can be brand-colored instead of destructive, or disabled until a precondition is met.",
    code: actionsCode,
    children: (
      <div className="flex flex-wrap items-center gap-3">
        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button size="md" variant="soft">
              Confirmed action
            </Button>
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogIcon intent="default">
                <InfoIcon className="size-[var(--bh-space-3xl-16)]" />
              </AlertDialogIcon>
              <AlertDialogTitle>Publish the new timetable?</AlertDialogTitle>
            </AlertDialogHeader>
            <AlertDialogBody>
              <AlertDialogDescription>
                The winter timetable goes out to every rider of the Banha
                station app.
              </AlertDialogDescription>
            </AlertDialogBody>
            <AlertDialogFooter>
              <AlertDialogCancel>Not yet</AlertDialogCancel>
              <AlertDialogAction variant="default">Publish</AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>

        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button size="md" variant="soft">
              Blocked action
            </Button>
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogIcon intent="warning" />
              <AlertDialogTitle>Transfer ownership?</AlertDialogTitle>
            </AlertDialogHeader>
            <AlertDialogBody>
              <AlertDialogDescription>
                Pick who takes over Atrib Labs before the transfer can be
                confirmed.
              </AlertDialogDescription>
            </AlertDialogBody>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction disabled>Transfer</AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    ),
  },
  {
    id: "composition",
    title: "Rich body",
    description:
      "`AlertDialogBody` is a plain layout slot, so a confirmation can spell out exactly what is lost before the destructive action is offered.",
    code: compositionCode,
    children: (
      <AlertDialog>
        <AlertDialogTrigger asChild>
          <Button size="md" variant="danger">
            Delete payroll run
          </Button>
        </AlertDialogTrigger>
        <AlertDialogContent size="default">
          <AlertDialogHeader>
            <AlertDialogIcon intent="danger" />
            <AlertDialogTitle>
              Delete the November payroll run?
            </AlertDialogTitle>
          </AlertDialogHeader>
          <AlertDialogBody className="flex-col gap-[var(--bh-space-lg-10)]">
            <AlertDialogDescription>
              This removes the payroll run and everything attached to it:
            </AlertDialogDescription>
            <ul className="grid list-disc gap-[var(--bh-space-xs-4)] ps-[var(--bh-space-4xl-20)] text-sm text-[var(--bh-content-subtle)]">
              <li>24 payslips and their PDF copies</li>
              <li>All bonuses and deductions for November</li>
              <li>The bank transfer file for 30 November</li>
            </ul>
          </AlertDialogBody>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction>Delete payroll run</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    ),
  },
  {
    id: "rtl",
    title: "RTL",
    description:
      "Arabic copy mirrors the header icon, the text alignment, and the cancel/action order; the content inherits `dir` because the dialog is portalled out of the page flow.",
    code: rtlCode,
    children: (
      <div dir="rtl">
        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button size="md" variant="danger">
              حذف المشروع
            </Button>
          </AlertDialogTrigger>
          <AlertDialogContent dir="rtl">
            <AlertDialogHeader>
              <AlertDialogIcon intent="danger" />
              <AlertDialogTitle>هل تريد حذف تطبيق عيادات أتريب؟</AlertDialogTitle>
            </AlertDialogHeader>
            <AlertDialogBody>
              <AlertDialogDescription>
                لا يمكن التراجع عن هذا الإجراء. سيتم حذف جميع الشاشات والنماذج
                الأولية والتعليقات في المشروع نهائيًا.
              </AlertDialogDescription>
            </AlertDialogBody>
            <AlertDialogFooter>
              <AlertDialogCancel>إلغاء</AlertDialogCancel>
              <AlertDialogAction>حذف المشروع</AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    ),
  },
]
