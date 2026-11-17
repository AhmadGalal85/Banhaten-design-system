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

const orientationsCode = `<div className="grid w-full max-w-xl gap-6">
  <Field orientation="vertical">
    <FieldLabel>Workspace name</FieldLabel>
    <FieldControl>
      <Input placeholder="Atrib Labs" />
    </FieldControl>
    <FieldDescription>Stacked label, control, then description.</FieldDescription>
  </Field>

  <Field orientation="horizontal">
    <FieldLabel>Workspace name</FieldLabel>
    <FieldControl>
      <Input placeholder="Atrib Labs" />
    </FieldControl>
    <FieldDescription>Label column stays fixed at 288px.</FieldDescription>
  </Field>

  <Field orientation="responsive">
    <FieldLabel>Workspace name</FieldLabel>
    <FieldControl>
      <Input placeholder="Atrib Labs" />
    </FieldControl>
    <FieldDescription>Stacks on small screens, splits from sm up.</FieldDescription>
  </Field>
</div>`

const statesCode = `<div className="grid w-full max-w-sm gap-6">
  <Field>
    <FieldLabel>Email</FieldLabel>
    <FieldControl>
      <Input placeholder="name@banhaten.com" />
    </FieldControl>
    <FieldDescription>Use your work email for team access.</FieldDescription>
  </Field>

  <Field invalid>
    <FieldLabel>Workspace</FieldLabel>
    <FieldControl>
      <Input state="error" valueText="Banhaten" />
    </FieldControl>
    <FieldError>Workspace name is already taken.</FieldError>
  </Field>

  <Field disabled>
    <FieldLabel>Billing owner</FieldLabel>
    <FieldControl>
      <Input disabled valueText="naguib@banhaten.com" />
    </FieldControl>
    <FieldDescription>Only the account owner can change this.</FieldDescription>
  </Field>
</div>`

const labelsCode = `<div className="grid w-full max-w-sm gap-6">
  <Field>
    <FieldLabel required>Full name</FieldLabel>
    <FieldControl>
      <Input placeholder="Farida Mostafa" />
    </FieldControl>
  </Field>

  <Field>
    <FieldLabel optionalText="(optional)">Job title</FieldLabel>
    <FieldControl>
      <Input placeholder="Customer support" />
    </FieldControl>
    <FieldDescription>Shown on your workspace profile.</FieldDescription>
  </Field>
</div>`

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
      <FieldDescription>Use your work email for team access.</FieldDescription>
    </Field>

    <Field invalid>
      <FieldLabel>Workspace</FieldLabel>
      <FieldControl>
        <Input state="error" valueText="Banhaten" />
      </FieldControl>
      <FieldError>Workspace name is already taken.</FieldError>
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
      description="Accessible form field composition: label, control slot, description and error text, vertical, horizontal, and responsive layouts, invalid and disabled state wiring, fieldsets and field groups, and bilingual RTL forms."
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
    title: "Orientations",
    description:
      "`vertical` stacks every part, `horizontal` splits into a fixed label column and a control column, and `responsive` stacks below the sm breakpoint then splits.",
    code: orientationsCode,
    children: (
      <div className="grid w-full max-w-xl gap-6">
        <Field orientation="vertical">
          <FieldLabel>Workspace name</FieldLabel>
          <FieldControl>
            <Input placeholder="Atrib Labs" />
          </FieldControl>
          <FieldDescription>
            Stacked label, control, then description.
          </FieldDescription>
        </Field>

        <Field orientation="horizontal">
          <FieldLabel>Workspace name</FieldLabel>
          <FieldControl>
            <Input placeholder="Atrib Labs" />
          </FieldControl>
          <FieldDescription>Label column stays fixed at 288px.</FieldDescription>
        </Field>

        <Field orientation="responsive">
          <FieldLabel>Workspace name</FieldLabel>
          <FieldControl>
            <Input placeholder="Atrib Labs" />
          </FieldControl>
          <FieldDescription>
            Stacks on small screens, splits from sm up.
          </FieldDescription>
        </Field>
      </div>
    ),
  },
  {
    id: "states",
    title: "Invalid and disabled",
    description:
      "`invalid` adds the error id to aria-describedby and sets aria-invalid on the control; `disabled` announces the field as disabled through the same slot.",
    code: statesCode,
    children: (
      <div className="grid w-full max-w-sm gap-6">
        <Field>
          <FieldLabel>Email</FieldLabel>
          <FieldControl>
            <Input placeholder="name@banhaten.com" />
          </FieldControl>
          <FieldDescription>
            Use your work email for team access.
          </FieldDescription>
        </Field>

        <Field invalid>
          <FieldLabel>Workspace</FieldLabel>
          <FieldControl>
            <Input state="error" valueText="Banhaten" />
          </FieldControl>
          <FieldError>Workspace name is already taken.</FieldError>
        </Field>

        <Field disabled>
          <FieldLabel>Billing owner</FieldLabel>
          <FieldControl>
            <Input disabled valueText="naguib@banhaten.com" />
          </FieldControl>
          <FieldDescription>
            Only the account owner can change this.
          </FieldDescription>
        </Field>
      </div>
    ),
  },
  {
    id: "labels",
    title: "Required and optional labels",
    description:
      "FieldLabel forwards to Label, so the required asterisk and the optional hint come from the same label contract used everywhere else.",
    code: labelsCode,
    children: (
      <div className="grid w-full max-w-sm gap-6">
        <Field>
          <FieldLabel required>Full name</FieldLabel>
          <FieldControl>
            <Input placeholder="Farida Mostafa" />
          </FieldControl>
        </Field>

        <Field>
          <FieldLabel optionalText="(optional)">Job title</FieldLabel>
          <FieldControl>
            <Input placeholder="Customer support" />
          </FieldControl>
          <FieldDescription>Shown on your workspace profile.</FieldDescription>
        </Field>
      </div>
    ),
  },
  {
    id: "content",
    title: "Field content column",
    description:
      "FieldContent groups the label and its description into one column, so a responsive field keeps the helper text beside the control instead of below it.",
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
    title: "Fieldsets and groups",
    description:
      "FieldSet plus FieldLegend give the group a real accessible name; FieldGroup supplies the rhythm between the fields inside it.",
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
            <FieldDescription>
              Use your work email for team access.
            </FieldDescription>
          </Field>

          <Field invalid>
            <FieldLabel>Workspace</FieldLabel>
            <FieldControl>
              <Input state="error" valueText="Banhaten" />
            </FieldControl>
            <FieldError>Workspace name is already taken.</FieldError>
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
    title: "RTL",
    description:
      "Arabic content mirrors the legend, labels, and helper text through logical alignment; the label and error parts use `dir=\"auto\"`, so a Latin value inside an Arabic form still reads correctly.",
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
