import * as React from "react"
import { Add as AddIcon, Delete as DeleteIcon } from "@nine-thirty-five/material-symbols-react/sharp/500"

import { Alert } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import { Checkbox, CheckboxField } from "@/components/ui/checkbox"
import { Divider } from "@/components/ui/divider"
import { Input } from "@/components/ui/input"
import { Select, SelectMenuItem } from "@/components/ui/select"
import {
  Slideout,
  SlideoutBody,
  SlideoutContent,
  SlideoutFooter,
  SlideoutHeader,
  SlideoutTitle,
} from "@/components/ui/slideout"
import { ToggleField } from "@/components/ui/toggle"

import { blockClass } from "../../shared/block"
import { ClinicDashboard } from "../../shared/clinic-dashboard"

export const meta = {
  summary:
    "The clinic dashboard behind a floating Slideout where reception builds a new patient intake form: basics, privacy, SMS delivery and the question list.",
  components: [
    "Sidebar",
    "Button",
    "Badge",
    "Tabs",
    "Data chart",
    "Item",
    "Avatar",
    "Table",
    "Slideout",
    "Input",
    "Select",
    "Checkbox",
    "Alert",
    "Toggle",
    "Divider",
  ],
}

const answerTypes = ["Short text", "Long text", "Date", "Number", "Yes or no"]

// Aim for 24px between visible edges. The row gap is 8px, the checkbox
// is inset 2px on each side, and the trash glyph is inset about 10px.
const requiredColumn =
  "flex shrink-0 items-center justify-center @min-lg/block:ms-[var(--bh-space-2xl-14)] @min-lg/block:me-[var(--bh-space-xs-4)] @min-lg/block:w-[var(--bh-checkbox-root-size)]"

type Question = { id: string; label: string; type: string; required: boolean }

const initialQuestions: Question[] = [
  { id: "q1", label: "Full name", type: "Short text", required: true },
  { id: "q2", label: "Date of birth", type: "Date", required: true },
  { id: "q3", label: "Allergies", type: "Long text", required: false },
]

const initialForm = {
  name: "New patient intake",
  note: "A few questions so the doctor is ready for you.",
  privateAnswers: true,
  sms: true,
  questions: initialQuestions,
}

function FormSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section aria-label={title} className="flex flex-col gap-[var(--bh-space-3xl-16)]">
      <h3 className="m-0 bh-text-body-md-semibold text-[var(--bh-content-default)]">{title}</h3>
      {children}
    </section>
  )
}

function IntakeForm({ form, change }: {
  form: typeof initialForm
  change: (patch: Partial<typeof initialForm>) => void
}) {
  const { questions } = form
  const update = (id: string, patch: Partial<Question>) =>
    change({ questions: questions.map((q) => (q.id === id ? { ...q, ...patch } : q)) })

  return (
    <div className="flex flex-col gap-[var(--bh-space-5xl-24)]">
      <FormSection title="Basics">
        <Input
          className="w-full"
          isRequired
          label="Form name"
          state="filled"
          value={form.name}
          onChange={(event) => change({ name: event.target.value })}
        />
        <Input
          className="w-full"
          value={form.note}
          onChange={(event) => change({ note: event.target.value })}
          label="Note for patients"
          state="filled"
        />
      </FormSection>
      <Divider className="w-full" />
      <FormSection title="Privacy">
        <CheckboxField
          checked={form.privateAnswers}
          onCheckedChange={(checked) => change({ privateAnswers: checked === true })}
          description="Reception sees that the form is done, not what it says"
          label="Only the treating doctor can see the answers"
        />
        <Alert
          className="h-auto min-h-[var(--bh-space-8xl-48)] p-[var(--bh-space-2xl-14)]"
          status="warning"
          title="Answers become part of the medical record"
        />
      </FormSection>
      <Divider className="w-full" />
      <FormSection title="Delivery">
        <ToggleField
          controlPosition="end"
          checked={form.sms}
          onCheckedChange={(sms) => change({ sms })}
          label="Send the form by SMS when a visit is booked"
          size="sm"
        />
      </FormSection>
      <Divider className="w-full" />
      <FormSection title="Questions">
        <div className="flex flex-col gap-[var(--bh-space-3xl-16)]">
          <div className="flex items-center gap-[var(--bh-space-md-8)] bh-text-body-xs-semibold text-[var(--bh-content-subtle)] @max-lg/block:hidden">
            <span className="min-w-0 flex-1">Question</span>
            <span className="w-[140px]">Answer type</span>
            <span className={requiredColumn}>Required</span>
            <span aria-hidden="true" className="w-[var(--bh-button-sm-height)]" />
          </div>
          {questions.map((question) => (
            <div key={question.id} className="flex items-center gap-[var(--bh-space-md-8)] @max-lg/block:flex-wrap">
              <Input
                aria-label="Question"
                className="w-auto min-w-0 flex-1 @max-lg/block:basis-full"
                value={question.label}
                onChange={(event) => update(question.id, { label: event.target.value })}
                hasLabel={false}
                size="sm"
                state="filled"
              />
              <Select
                aria-label="Answer type"
                className="w-[140px] shrink-0 @max-lg/block:w-auto @max-lg/block:min-w-0 @max-lg/block:flex-1"
                hasLabel={false}
                onValueChange={(value) => update(question.id, { type: value })}
                selectValue={question.type}
                size="sm"
                state="filled"
                value={question.type}
              >
                {answerTypes.map((type) => (
                  <SelectMenuItem key={type} label={type} selected={type === question.type} value={type} />
                ))}
              </Select>
              <div className={`${requiredColumn} @max-lg/block:gap-1`}>
                <Checkbox
                  aria-label={`${question.label} is required`}
                  checked={question.required}
                  onCheckedChange={(checked) => update(question.id, { required: checked === true })}
                />
                <span className="bh-text-body-xs-regular text-[var(--bh-content-subtle)] @min-lg/block:hidden">Required</span>
              </div>
              <Button
                aria-label={`Delete ${question.label}`}
                onClick={() => change({ questions: questions.filter((q) => q.id !== question.id) })}
                size="icon-sm"
                variant="ghost"
              >
                <DeleteIcon aria-hidden="true" />
              </Button>
            </div>
          ))}
          <div>
            <Button
              onClick={() => change({
                questions: [
                  ...questions,
                  { id: `q${Date.now()}`, label: "New question", type: "Short text", required: false },
                ],
              })}
              size="sm"
              variant="ghost"
            >
              <AddIcon aria-hidden="true" />
              Add question
            </Button>
          </div>
        </div>
      </FormSection>
    </div>
  )
}

function IntakePanel() {
  const [saved, setSaved] = React.useState(initialForm)
  const [form, setForm] = React.useState(initialForm)
  const [preview, setPreview] = React.useState(false)

  return (
    <>
      <SlideoutHeader
        className="ps-[calc(var(--bh-space-5xl-24)-1px)] py-[calc(var(--bh-space-4xl-20)-1px)] @max-lg/block:ps-4"
        action={
          <Button inline size="default" variant="link" onClick={() => setPreview(!preview)}>
            {preview ? "Edit" : "Preview"}
          </Button>
        }
      >
        <SlideoutTitle>New intake form</SlideoutTitle>
      </SlideoutHeader>
      <SlideoutBody className="px-[calc(var(--bh-space-5xl-24)-1px)] py-[var(--bh-space-5xl-24)] @max-lg/block:p-4">
        {preview ? (
          <FormSection title={form.name}>
            <p className="m-0 bh-text-body-sm-regular text-[var(--bh-content-subtle)]">{form.note}</p>
            {form.questions.map((question) => (
              <Input
                key={question.id}
                className="w-full"
                label={question.label}
                isRequired={question.required}
                placeholder={question.type}
                readOnly
              />
            ))}
          </FormSection>
        ) : (
          <IntakeForm form={form} change={(patch) => setForm({ ...form, ...patch })} />
        )}
      </SlideoutBody>
      <SlideoutFooter className="gap-[var(--bh-space-xl-12)] p-[calc(var(--bh-space-5xl-24)-1px)] @max-lg/block:p-4">
        <Button onClick={() => { setForm(saved); setPreview(false) }} size="md" variant="soft">
          Cancel
        </Button>
        <Button onClick={() => { setSaved(form); setPreview(false) }} size="md">
          Save form
        </Button>
      </SlideoutFooter>
    </>
  )
}

export function Screen() {
  const [host, setHost] = React.useState<HTMLDivElement | null>(null)

  return (
    <div ref={setHost} className={`${blockClass} relative flex min-h-[1056px] flex-1 flex-col overflow-hidden bg-[var(--bh-bg-default)] [contain:layout]`}>
      <div inert className="flex h-[988px] flex-col overflow-hidden">
        <ClinicDashboard compactMetrics />
      </div>
      <div aria-hidden="true" className="absolute inset-0 bg-[var(--bh-bg-backdrop)]" />
      {/* This block demonstrates the open panel. Dismissal must never strand the preview. */}
      {host && (
        <Slideout modal={false} open>
          <SlideoutContent
            className="@max-[640px]/block:inset-0 @max-[640px]/block:max-w-full @max-[640px]/block:rounded-none @max-[640px]/block:border-0"
            aria-describedby={undefined}
            container={host}
            onCloseAutoFocus={(event) => event.preventDefault()}
            onInteractOutside={(event) => event.preventDefault()}
            onOpenAutoFocus={(event) => event.preventDefault()}
            size="lg"
            variant="floating"
          >
            <IntakePanel />
          </SlideoutContent>
        </Slideout>
      )}
    </div>
  )
}
