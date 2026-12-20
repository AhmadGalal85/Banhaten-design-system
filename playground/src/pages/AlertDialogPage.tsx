import * as React from "react"
import { Info as InfoIcon } from "@nine-thirty-five/material-symbols-react/rounded/500"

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
      <AlertDialogContent intent="danger">
        <AlertDialogHeader>
          <AlertDialogTitle>Delete this project?</AlertDialogTitle>
        </AlertDialogHeader>
        <AlertDialogBody>
          <AlertDialogDescription>
            This can't be undone. All screens and comments will be removed.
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

export function AlertDialogPage() {
  return (
    <ComponentDocPage
      componentId="alert-dialog"
      title="Alert Dialog"
      description="A dialog that asks people to confirm an important or destructive action."
      base={{
        children: (
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button size="md" variant="danger">
                Delete project
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent intent="danger">
              <AlertDialogHeader>
                <AlertDialogTitle>Delete this project?</AlertDialogTitle>
              </AlertDialogHeader>
              <AlertDialogBody>
                <AlertDialogDescription>
                  This can't be undone. All screens and comments will be removed.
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
      }}
      alternatives={alertDialogAlternatives}
    />
  )
}

/* ------------------------------------------------------------------ */
/* Live previews that need state                                       */
/* ------------------------------------------------------------------ */

function ControlledExample() {
  const [open, setOpen] = React.useState(false)
  const [status, setStatus] = React.useState("Your order is on its way.")

  return (
    <div className="flex flex-wrap items-center gap-3">
      <AlertDialog open={open} onOpenChange={setOpen}>
        <AlertDialogTrigger asChild>
          <Button size="md" variant="secondary">
            Cancel order
          </Button>
        </AlertDialogTrigger>
        <AlertDialogContent intent="warning">
          <AlertDialogHeader>
            <AlertDialogTitle>Cancel this order?</AlertDialogTitle>
          </AlertDialogHeader>
          <AlertDialogBody>
            <AlertDialogDescription>
              We'll refund EGP 250 to your card within 5 days.
            </AlertDialogDescription>
          </AlertDialogBody>
          <AlertDialogFooter>
            <AlertDialogCancel>Keep order</AlertDialogCancel>
            <AlertDialogAction onClick={() => setStatus("Order cancelled.")}>
              Cancel order
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
      <p className="text-sm text-[var(--bh-content-subtle)]" role="status">
        {status}
      </p>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Examples, one per variation                                         */
/* ------------------------------------------------------------------ */

const alertDialogAlternatives: DocAlternative[] = [
  {
    id: "intents",
    title: "Intents",
    code: `<div className="flex flex-wrap items-center gap-3">
  <AlertDialog>
    <AlertDialogTrigger asChild>
      <Button size="md" variant="soft">
        Default intent
      </Button>
    </AlertDialogTrigger>
    <AlertDialogContent intent="default">
      <AlertDialogHeader>
        <AlertDialogIcon>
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
        <AlertDialogAction>Discard</AlertDialogAction>
      </AlertDialogFooter>
    </AlertDialogContent>
  </AlertDialog>

  <AlertDialog>
    <AlertDialogTrigger asChild>
      <Button size="md" variant="secondary">
        Warning intent
      </Button>
    </AlertDialogTrigger>
    <AlertDialogContent intent="warning">
      <AlertDialogHeader>
        <AlertDialogIcon />
        <AlertDialogTitle>Revoke access?</AlertDialogTitle>
      </AlertDialogHeader>
      <AlertDialogBody>
        <AlertDialogDescription>
          The delivery app will stop syncing your orders right away.
        </AlertDialogDescription>
      </AlertDialogBody>
      <AlertDialogFooter>
        <AlertDialogCancel>Cancel</AlertDialogCancel>
        <AlertDialogAction>Revoke access</AlertDialogAction>
      </AlertDialogFooter>
    </AlertDialogContent>
  </AlertDialog>

  <AlertDialog>
    <AlertDialogTrigger asChild>
      <Button size="md" variant="danger">
        Danger intent
      </Button>
    </AlertDialogTrigger>
    <AlertDialogContent intent="danger">
      <AlertDialogHeader>
        <AlertDialogIcon />
        <AlertDialogTitle>Delete Atrib Labs workspace?</AlertDialogTitle>
      </AlertDialogHeader>
      <AlertDialogBody>
        <AlertDialogDescription>
          All projects and members will be removed for good.
        </AlertDialogDescription>
      </AlertDialogBody>
      <AlertDialogFooter>
        <AlertDialogCancel>Cancel</AlertDialogCancel>
        <AlertDialogAction>Delete workspace</AlertDialogAction>
      </AlertDialogFooter>
    </AlertDialogContent>
  </AlertDialog>
</div>`,
    children: (
      <div className="flex flex-wrap items-center gap-3">
        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button size="md" variant="soft">
              Default intent
            </Button>
          </AlertDialogTrigger>
          <AlertDialogContent intent="default">
            <AlertDialogHeader>
              <AlertDialogIcon>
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
              <AlertDialogAction>Discard</AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>

        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button size="md" variant="secondary">
              Warning intent
            </Button>
          </AlertDialogTrigger>
          <AlertDialogContent intent="warning">
            <AlertDialogHeader>
              <AlertDialogIcon />
              <AlertDialogTitle>Revoke access?</AlertDialogTitle>
            </AlertDialogHeader>
            <AlertDialogBody>
              <AlertDialogDescription>
                The delivery app will stop syncing your orders right away.
              </AlertDialogDescription>
            </AlertDialogBody>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction>Revoke access</AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>

        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button size="md" variant="danger">
              Danger intent
            </Button>
          </AlertDialogTrigger>
          <AlertDialogContent intent="danger">
            <AlertDialogHeader>
              <AlertDialogIcon />
              <AlertDialogTitle>Delete Atrib Labs workspace?</AlertDialogTitle>
            </AlertDialogHeader>
            <AlertDialogBody>
              <AlertDialogDescription>
                All projects and members will be removed for good.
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
    code: `<div className="flex flex-wrap items-center gap-3">
  {(["sm", "md", "lg"] as const).map((size) => (
    <AlertDialog key={size}>
      <AlertDialogTrigger asChild>
        <Button size="md" variant="soft">
          {size}
        </Button>
      </AlertDialogTrigger>
      <AlertDialogContent size={size}>
        <AlertDialogHeader>
          <AlertDialogTitle>Delete this project?</AlertDialogTitle>
        </AlertDialogHeader>
        <AlertDialogBody>
          <AlertDialogDescription>
            This can't be undone. All screens and comments will be removed.
          </AlertDialogDescription>
        </AlertDialogBody>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction>Delete</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  ))}
</div>`,
    children: (
      <div className="flex flex-wrap items-center gap-3">
        {(["sm", "md", "lg"] as const).map((size) => (
          <AlertDialog key={size}>
            <AlertDialogTrigger asChild>
              <Button size="md" variant="soft">
                {size}
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent size={size}>
              <AlertDialogHeader>
                <AlertDialogTitle>Delete this project?</AlertDialogTitle>
              </AlertDialogHeader>
              <AlertDialogBody>
                <AlertDialogDescription>
                  This can't be undone. All screens and comments will be removed.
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
    title: "Primary action",
    code: `<AlertDialog>
  <AlertDialogTrigger asChild>
    <Button size="md" variant="soft">
      Publish post
    </Button>
  </AlertDialogTrigger>
  <AlertDialogContent intent="default">
    <AlertDialogHeader>
      <AlertDialogIcon>
        <InfoIcon className="size-[var(--bh-space-3xl-16)]" />
      </AlertDialogIcon>
      <AlertDialogTitle>Publish this post?</AlertDialogTitle>
    </AlertDialogHeader>
    <AlertDialogBody>
      <AlertDialogDescription>
        Everyone who follows your page will see it.
      </AlertDialogDescription>
    </AlertDialogBody>
    <AlertDialogFooter>
      <AlertDialogCancel>Not yet</AlertDialogCancel>
      <AlertDialogAction>Publish</AlertDialogAction>
    </AlertDialogFooter>
  </AlertDialogContent>
</AlertDialog>`,
    children: (
      <AlertDialog>
        <AlertDialogTrigger asChild>
          <Button size="md" variant="soft">
            Publish post
          </Button>
        </AlertDialogTrigger>
        <AlertDialogContent intent="default">
          <AlertDialogHeader>
            <AlertDialogIcon>
              <InfoIcon className="size-[var(--bh-space-3xl-16)]" />
            </AlertDialogIcon>
            <AlertDialogTitle>Publish this post?</AlertDialogTitle>
          </AlertDialogHeader>
          <AlertDialogBody>
            <AlertDialogDescription>
              Everyone who follows your page will see it.
            </AlertDialogDescription>
          </AlertDialogBody>
          <AlertDialogFooter>
            <AlertDialogCancel>Not yet</AlertDialogCancel>
            <AlertDialogAction>Publish</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    ),
  },
  {
    id: "disabled-action",
    title: "Disabled action",
    code: `<AlertDialog>
  <AlertDialogTrigger asChild>
    <Button size="md" variant="soft">
      Transfer ownership
    </Button>
  </AlertDialogTrigger>
  <AlertDialogContent intent="warning">
    <AlertDialogHeader>
      <AlertDialogIcon />
      <AlertDialogTitle>Transfer ownership?</AlertDialogTitle>
    </AlertDialogHeader>
    <AlertDialogBody>
      <AlertDialogDescription>
        Choose a new owner first.
      </AlertDialogDescription>
    </AlertDialogBody>
    <AlertDialogFooter>
      <AlertDialogCancel>Cancel</AlertDialogCancel>
      <AlertDialogAction disabled>Transfer</AlertDialogAction>
    </AlertDialogFooter>
  </AlertDialogContent>
</AlertDialog>`,
    children: (
      <AlertDialog>
        <AlertDialogTrigger asChild>
          <Button size="md" variant="soft">
            Transfer ownership
          </Button>
        </AlertDialogTrigger>
        <AlertDialogContent intent="warning">
          <AlertDialogHeader>
            <AlertDialogIcon />
            <AlertDialogTitle>Transfer ownership?</AlertDialogTitle>
          </AlertDialogHeader>
          <AlertDialogBody>
            <AlertDialogDescription>
              Choose a new owner first.
            </AlertDialogDescription>
          </AlertDialogBody>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction disabled>Transfer</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    ),
  },
  {
    id: "centered",
    title: "Centered",
    code: `<AlertDialog>
  <AlertDialogTrigger asChild>
    <Button size="md" variant="soft">
      Remove member
    </Button>
  </AlertDialogTrigger>
  <AlertDialogContent align="center">
    <AlertDialogHeader>
      <AlertDialogIcon />
      <AlertDialogTitle>Remove Mona from the team?</AlertDialogTitle>
    </AlertDialogHeader>
    <AlertDialogBody>
      <AlertDialogDescription>
        She loses access to the team's projects right away.
      </AlertDialogDescription>
    </AlertDialogBody>
    <AlertDialogFooter>
      <AlertDialogCancel>Cancel</AlertDialogCancel>
      <AlertDialogAction>Remove member</AlertDialogAction>
    </AlertDialogFooter>
  </AlertDialogContent>
</AlertDialog>`,
    children: (
      <AlertDialog>
        <AlertDialogTrigger asChild>
          <Button size="md" variant="soft">
            Remove member
          </Button>
        </AlertDialogTrigger>
        <AlertDialogContent align="center">
          <AlertDialogHeader>
            <AlertDialogIcon />
            <AlertDialogTitle>Remove Mona from the team?</AlertDialogTitle>
          </AlertDialogHeader>
          <AlertDialogBody>
            <AlertDialogDescription>
              She loses access to the team's projects right away.
            </AlertDialogDescription>
          </AlertDialogBody>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction>Remove member</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    ),
  },
  {
    id: "solid-action",
    title: "Solid danger action",
    code: `<AlertDialog>
  <AlertDialogTrigger asChild>
    <Button size="md" variant="soft">
      Delete account
    </Button>
  </AlertDialogTrigger>
  <AlertDialogContent>
    <AlertDialogHeader>
      <AlertDialogTitle>Delete your account?</AlertDialogTitle>
    </AlertDialogHeader>
    <AlertDialogBody>
      <AlertDialogDescription>
        Your profile, projects and files are removed for good.
      </AlertDialogDescription>
    </AlertDialogBody>
    <AlertDialogFooter>
      <AlertDialogCancel variant="secondary">Cancel</AlertDialogCancel>
      <AlertDialogAction variant="danger">Delete account</AlertDialogAction>
    </AlertDialogFooter>
  </AlertDialogContent>
</AlertDialog>`,
    children: (
      <AlertDialog>
        <AlertDialogTrigger asChild>
          <Button size="md" variant="soft">
            Delete account
          </Button>
        </AlertDialogTrigger>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete your account?</AlertDialogTitle>
          </AlertDialogHeader>
          <AlertDialogBody>
            <AlertDialogDescription>
              Your profile, projects and files are removed for good.
            </AlertDialogDescription>
          </AlertDialogBody>
          <AlertDialogFooter>
            <AlertDialogCancel variant="secondary">Cancel</AlertDialogCancel>
            <AlertDialogAction variant="danger">Delete account</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    ),
  },
  {
    id: "plain-footer",
    title: "Plain footer",
    code: `<AlertDialog>
  <AlertDialogTrigger asChild>
    <Button size="md" variant="soft">
      Sign out
    </Button>
  </AlertDialogTrigger>
  <AlertDialogContent intent="default">
    <AlertDialogHeader>
      <AlertDialogTitle>Sign out of all devices?</AlertDialogTitle>
    </AlertDialogHeader>
    <AlertDialogBody>
      <AlertDialogDescription>
        You'll need to sign in again on your phone and laptop.
      </AlertDialogDescription>
    </AlertDialogBody>
    <AlertDialogFooter appearance="plain">
      <AlertDialogCancel>Cancel</AlertDialogCancel>
      <AlertDialogAction>Sign out</AlertDialogAction>
    </AlertDialogFooter>
  </AlertDialogContent>
</AlertDialog>`,
    children: (
      <AlertDialog>
        <AlertDialogTrigger asChild>
          <Button size="md" variant="soft">
            Sign out
          </Button>
        </AlertDialogTrigger>
        <AlertDialogContent intent="default">
          <AlertDialogHeader>
            <AlertDialogTitle>Sign out of all devices?</AlertDialogTitle>
          </AlertDialogHeader>
          <AlertDialogBody>
            <AlertDialogDescription>
              You'll need to sign in again on your phone and laptop.
            </AlertDialogDescription>
          </AlertDialogBody>
          <AlertDialogFooter appearance="plain">
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction>Sign out</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    ),
  },
  {
    id: "composition",
    title: "Rich body",
    code: `<AlertDialog>
  <AlertDialogTrigger asChild>
    <Button size="md" variant="danger">
      Delete payroll run
    </Button>
  </AlertDialogTrigger>
  <AlertDialogContent size="md" intent="danger">
    <AlertDialogHeader>
      <AlertDialogIcon />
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
</AlertDialog>`,
    children: (
      <AlertDialog>
        <AlertDialogTrigger asChild>
          <Button size="md" variant="danger">
            Delete payroll run
          </Button>
        </AlertDialogTrigger>
        <AlertDialogContent size="md" intent="danger">
          <AlertDialogHeader>
            <AlertDialogIcon />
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
    id: "controlled",
    title: "Controlled",
    code: `const [open, setOpen] = React.useState(false)
const [status, setStatus] = React.useState("Your order is on its way.")

return (
  <div className="flex flex-wrap items-center gap-3">
    <AlertDialog open={open} onOpenChange={setOpen}>
      <AlertDialogTrigger asChild>
        <Button size="md" variant="secondary">
          Cancel order
        </Button>
      </AlertDialogTrigger>
      <AlertDialogContent intent="warning">
        <AlertDialogHeader>
          <AlertDialogTitle>Cancel this order?</AlertDialogTitle>
        </AlertDialogHeader>
        <AlertDialogBody>
          <AlertDialogDescription>
            We'll refund EGP 250 to your card within 5 days.
          </AlertDialogDescription>
        </AlertDialogBody>
        <AlertDialogFooter>
          <AlertDialogCancel>Keep order</AlertDialogCancel>
          <AlertDialogAction onClick={() => setStatus("Order cancelled.")}>
            Cancel order
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
    <p className="text-sm text-[var(--bh-content-subtle)]" role="status">
      {status}
    </p>
  </div>
)`,
    children: <ControlledExample />,
  },
  {
    id: "rtl",
    title: "Right to left",
    code: `<div dir="rtl" lang="ar">
  <AlertDialog>
    <AlertDialogTrigger asChild>
      <Button size="md" variant="danger">
        حذف المشروع
      </Button>
    </AlertDialogTrigger>
    <AlertDialogContent dir="rtl" lang="ar" intent="danger">
      <AlertDialogHeader>
        <AlertDialogIcon />
        <AlertDialogTitle>هل تريد حذف هذا المشروع؟</AlertDialogTitle>
      </AlertDialogHeader>
      <AlertDialogBody>
        <AlertDialogDescription>
          لا يمكن التراجع عن ذلك. ستُحذف كل الشاشات والتعليقات.
        </AlertDialogDescription>
      </AlertDialogBody>
      <AlertDialogFooter>
        <AlertDialogCancel>إلغاء</AlertDialogCancel>
        <AlertDialogAction>حذف المشروع</AlertDialogAction>
      </AlertDialogFooter>
    </AlertDialogContent>
  </AlertDialog>
</div>`,
    children: (
      <div dir="rtl" lang="ar">
        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button size="md" variant="danger">
              حذف المشروع
            </Button>
          </AlertDialogTrigger>
          <AlertDialogContent dir="rtl" lang="ar" intent="danger">
            <AlertDialogHeader>
              <AlertDialogIcon />
              <AlertDialogTitle>هل تريد حذف هذا المشروع؟</AlertDialogTitle>
            </AlertDialogHeader>
            <AlertDialogBody>
              <AlertDialogDescription>
                لا يمكن التراجع عن ذلك. ستُحذف كل الشاشات والتعليقات.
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
