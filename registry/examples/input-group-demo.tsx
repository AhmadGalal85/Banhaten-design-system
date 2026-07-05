import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/components/ui/input-group"

export function InputGroupDemo() {
  return (
    <InputGroup>
      <InputGroupAddon>https://</InputGroupAddon>
      <InputGroupInput aria-label="Workspace URL" defaultValue="banhaten.design" />
      <InputGroupButton>Save</InputGroupButton>
    </InputGroup>
  )
}
