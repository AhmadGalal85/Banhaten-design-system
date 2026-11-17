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
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"

export function FieldDemo() {
  return (
    <FieldSet>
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

        <Field orientation="responsive">
          <FieldContent>
            <FieldLabel>Notes</FieldLabel>
            <FieldDescription>Visible to workspace administrators.</FieldDescription>
          </FieldContent>
          <FieldControl>
            <Textarea placeholder="Add notes for the Banha office..." />
          </FieldControl>
        </Field>

        <Button size="md">Save details</Button>
      </FieldGroup>
    </FieldSet>
  )
}
