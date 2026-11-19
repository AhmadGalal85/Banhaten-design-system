import { ComponentDocPage, type DocAlternative } from "./shared/component-doc-page"
import { Button } from "@/components/ui/button"
import {
  Field,
  FieldContent,
  FieldControl,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
  type FieldOrientation,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"

const baseCode = `import {
  Field,
  FieldControl,
  FieldDescription,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"

export function FieldBase() {
  return (
    <Field className="w-full max-w-sm">
      <FieldLabel>Email</FieldLabel>
      <FieldControl>
        <Input placeholder="name@banhaten.com" />
      </FieldControl>
      <FieldDescription>Use your work email for team access.</FieldDescription>
    </Field>
  )
}`

const horizontalCode = `<Field className="w-full max-w-xl" orientation="horizontal">
  <FieldLabel>Workspace name</FieldLabel>
  <FieldControl>
    <Input placeholder="Atrib Labs" />
  </FieldControl>
  <FieldDescription>Shown on invoices and emails.</FieldDescription>
</Field>`

const responsiveCode = `<Field className="w-full max-w-xl" orientation="responsive">
  <FieldLabel>Workspace name</FieldLabel>
  <FieldControl>
    <Input placeholder="Atrib Labs" />
  </FieldControl>
  <FieldDescription>Shown on invoices and emails.</FieldDescription>
</Field>`

const invalidCode = `<Field className="w-full max-w-sm" invalid>
  <FieldLabel>Workspace</FieldLabel>
  <FieldControl>
    <Input state="error" valueText="Banhaten" />
  </FieldControl>
  <FieldError>Workspace name is already taken.</FieldError>
</Field>`

const disabledCode = `<Field className="w-full max-w-sm" disabled>
  <FieldLabel>Billing owner</FieldLabel>
  <FieldControl>
    <Input disabled valueText="naguib@banhaten.com" />
  </FieldControl>
  <FieldDescription>Only the account owner can change this.</FieldDescription>
</Field>`

const requiredCode = `<Field className="w-full max-w-sm">
  <FieldLabel required>Full name</FieldLabel>
  <FieldControl>
    <Input placeholder="Farida Mostafa" />
  </FieldControl>
</Field>`

const optionalCode = `<Field className="w-full max-w-sm">
  <FieldLabel optionalText="(optional)">Job title</FieldLabel>
  <FieldControl>
    <Input placeholder="Customer support" />
  </FieldControl>
  <FieldDescription>Shown on your workspace profile.</FieldDescription>
</Field>`

const contentCode = `<Field className="w-full max-w-xl" orientation="responsive">
  <FieldContent>
    <FieldLabel>Notes</FieldLabel>
    <FieldDescription>Visible to workspace administrators.</FieldDescription>
  </FieldContent>
  <FieldControl>
    <Textarea placeholder="Add notes for the Banha office..." />
  </FieldControl>
</Field>`

const groupCode = `<FieldSet className="w-full max-w-md">
  <FieldLegend>Account details</FieldLegend>
  <FieldGroup>
    <Field>
      <FieldLabel>Email</FieldLabel>
      <FieldControl>
        <Input placeholder="name@banhaten.com" />
      </FieldControl>
    </Field>

    <Field>
      <FieldLabel>Phone</FieldLabel>
      <FieldControl>
        <Input placeholder="010 1234 5678" />
      </FieldControl>
    </Field>

    <Button className="justify-self-start" size="md">
      Save details
    </Button>
  </FieldGroup>
</FieldSet>`

const rtlCode = `<div dir="rtl" className="w-full max-w-md">
  <FieldSet>
    <FieldLegend>تفاصيل الحساب</FieldLegend>
    <FieldGroup>
      <Field>
        <FieldLabel required>البريد الإلكتروني</FieldLabel>
        <FieldControl>
          <Input dir="rtl" placeholder="name@banhaten.com" />
        </FieldControl>
        <FieldDescription>استخدم بريد العمل للوصول إلى الفريق.</FieldDescription>
      </Field>

      <Field invalid>
        <FieldLabel>اسم مساحة العمل</FieldLabel>
        <FieldControl>
          <Input dir="rtl" state="error" valueText="بنهاتن" />
        </FieldControl>
        <FieldError>هذا الاسم مستخدم بالفعل.</FieldError>
      </Field>

      <Button className="justify-self-start" size="md">
        حفظ التفاصيل
      </Button>
    </FieldGroup>
  </FieldSet>
</div>`

export function FieldPage() {
  return (
    <ComponentDocPage
      componentId="field"
      title="Field"
      description="Wraps a form control with its label, help text and error message."
      base={{
        children: (
          <Field className="w-full max-w-sm">
            <FieldLabel>Email</FieldLabel>
            <FieldControl>
              <Input placeholder="name@banhaten.com" />
            </FieldControl>
            <FieldDescription>
              Use your work email for team access.
            </FieldDescription>
          </Field>
        ),
        code: baseCode,
        description:
          "A vertical field. Field generates the control id, FieldLabel points at it, and FieldControl wires the description id onto the control through aria-describedby.",
      }}
      anatomy={{
        description:
          "Measured on the field wrapper. The rows show how the three orientations lay the label, control, and helper text out; the column gap is the same spacing token in every one.",
        options: [
          {
            id: "orientation",
            label: "Orientation",
            values: [
              { id: "vertical", label: "vertical" },
              { id: "horizontal", label: "horizontal" },
              { id: "responsive", label: "responsive" },
            ],
          },
          {
            id: "state",
            label: "State",
            values: [
              { id: "default", label: "default" },
              { id: "invalid", label: "invalid" },
              { id: "disabled", label: "disabled" },
            ],
          },
        ],
        render: (selection) => (
          <Field
            disabled={selection.state === "disabled"}
            invalid={selection.state === "invalid"}
            orientation={selection.orientation as FieldOrientation}
          >
            <FieldLabel>Email</FieldLabel>
            <div data-anatomy-label="control">
              <FieldControl>
                <Input
                  className="w-[240px]"
                  disabled={selection.state === "disabled"}
                  placeholder="name@banhaten.com"
                  state={selection.state === "invalid" ? "error" : "default"}
                />
              </FieldControl>
            </div>
            {selection.state === "invalid" ? (
              <FieldError>Enter a work email.</FieldError>
            ) : (
              <FieldDescription>Use your work email.</FieldDescription>
            )}
          </Field>
        ),
      }}
      alternatives={fieldAlternatives}
    />
  )
}

const fieldAlternatives: DocAlternative[] = [
  {
    id: "orientations",
    title: "Horizontal",
    code: horizontalCode,
    children: (
      <Field className="w-full max-w-xl" orientation="horizontal">
        <FieldLabel>Workspace name</FieldLabel>
        <FieldControl>
          <Input placeholder="Atrib Labs" />
        </FieldControl>
        <FieldDescription>Shown on invoices and emails.</FieldDescription>
      </Field>
    ),
  },
  {
    id: "responsive",
    title: "Responsive",
    code: responsiveCode,
    children: (
      <Field className="w-full max-w-xl" orientation="responsive">
        <FieldLabel>Workspace name</FieldLabel>
        <FieldControl>
          <Input placeholder="Atrib Labs" />
        </FieldControl>
        <FieldDescription>Shown on invoices and emails.</FieldDescription>
      </Field>
    ),
  },
  {
    id: "states",
    title: "Invalid",
    code: invalidCode,
    children: (
      <Field className="w-full max-w-sm" invalid>
        <FieldLabel>Workspace</FieldLabel>
        <FieldControl>
          <Input state="error" valueText="Banhaten" />
        </FieldControl>
        <FieldError>Workspace name is already taken.</FieldError>
      </Field>
    ),
  },
  {
    id: "disabled",
    title: "Disabled",
    code: disabledCode,
    children: (
      <Field className="w-full max-w-sm" disabled>
        <FieldLabel>Billing owner</FieldLabel>
        <FieldControl>
          <Input disabled valueText="naguib@banhaten.com" />
        </FieldControl>
        <FieldDescription>
          Only the account owner can change this.
        </FieldDescription>
      </Field>
    ),
  },
  {
    id: "labels",
    title: "Required",
    code: requiredCode,
    children: (
      <Field className="w-full max-w-sm">
        <FieldLabel required>Full name</FieldLabel>
        <FieldControl>
          <Input placeholder="Farida Mostafa" />
        </FieldControl>
      </Field>
    ),
  },
  {
    id: "optional",
    title: "Optional",
    code: optionalCode,
    children: (
      <Field className="w-full max-w-sm">
        <FieldLabel optionalText="(optional)">Job title</FieldLabel>
        <FieldControl>
          <Input placeholder="Customer support" />
        </FieldControl>
        <FieldDescription>Shown on your workspace profile.</FieldDescription>
      </Field>
    ),
  },
  {
    id: "content",
    title: "Field content",
    code: contentCode,
    children: (
      <Field className="w-full max-w-xl" orientation="responsive">
        <FieldContent>
          <FieldLabel>Notes</FieldLabel>
          <FieldDescription>
            Visible to workspace administrators.
          </FieldDescription>
        </FieldContent>
        <FieldControl>
          <Textarea placeholder="Add notes for the Banha office..." />
        </FieldControl>
      </Field>
    ),
  },
  {
    id: "group",
    title: "Fieldset",
    code: groupCode,
    children: (
      <FieldSet className="w-full max-w-md">
        <FieldLegend>Account details</FieldLegend>
        <FieldGroup>
          <Field>
            <FieldLabel>Email</FieldLabel>
            <FieldControl>
              <Input placeholder="name@banhaten.com" />
            </FieldControl>
          </Field>

          <Field>
            <FieldLabel>Phone</FieldLabel>
            <FieldControl>
              <Input placeholder="010 1234 5678" />
            </FieldControl>
          </Field>

          <Button className="justify-self-start" size="md">
            Save details
          </Button>
        </FieldGroup>
      </FieldSet>
    ),
  },
  {
    id: "rtl",
    title: "Right to left",
    code: rtlCode,
    children: (
      <div dir="rtl" className="w-full max-w-md">
        <FieldSet>
          <FieldLegend>تفاصيل الحساب</FieldLegend>
          <FieldGroup>
            <Field>
              <FieldLabel required>البريد الإلكتروني</FieldLabel>
              <FieldControl>
                <Input dir="rtl" placeholder="name@banhaten.com" />
              </FieldControl>
              <FieldDescription>
                استخدم بريد العمل للوصول إلى الفريق.
              </FieldDescription>
            </Field>

            <Field invalid>
              <FieldLabel>اسم مساحة العمل</FieldLabel>
              <FieldControl>
                <Input dir="rtl" state="error" valueText="بنهاتن" />
              </FieldControl>
              <FieldError>هذا الاسم مستخدم بالفعل.</FieldError>
            </Field>

            <Button className="justify-self-start" size="md">
              حفظ التفاصيل
            </Button>
          </FieldGroup>
        </FieldSet>
      </div>
    ),
  },
]
