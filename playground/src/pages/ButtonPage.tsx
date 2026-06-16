import * as React from "react"
import {
  ArrowRightIcon,
  Code2Icon,
  ExternalLinkIcon,
  MinusIcon,
  PlusIcon,
  RotateCcwIcon,
  Trash2Icon,
} from "lucide-react"
import {
  ColorPropertyRow,
  ComponentPageHeader,
  getTokenAlias,
  parseShadowLayers,
  PropertyRow,
  PropertySection,
  resolveTokenValue,
  SectionHeader,
  ShadowAudit,
  ShadowLayerList,
  ShadowRawDetails,
  SummaryChip,
  type Direction,
} from "./shared/inspector"
import {
  ApiTable,
  DocsAnchorNav,
  DocsCodePanel,
  DocsDataTable,
  DocsExampleCard,
  DocsSection,
  InlineCode,
  type DocsAnchorNavItem,
} from "./shared/docs"
import { Button } from "@/components/ui/button"
import { Spinner } from "@/components/ui/spinner"
import {
  buttonSizes,
  buttonStates,
  buttonVariants,
  type ButtonSize,
  type ButtonState,
  type ButtonVariant,
} from "./shared/specs"

const buttonDocNavItems = [
  { label: "Preview", href: "#button-preview" },
  { label: "Installation", href: "#button-installation" },
  { label: "Usage", href: "#button-usage" },
  { label: "Examples", href: "#button-examples" },
  { label: "Composition", href: "#button-composition" },
  { label: "API Reference", href: "#button-api" },
  { label: "Visual Reference", href: "#button-matrix" },
] satisfies DocsAnchorNavItem[]

const buttonInstallCode = `npx banhaten add button`

const buttonUsageCode = `import { Button } from "@/components/ui/button"

export function Example() {
  return <Button>Save changes</Button>
}`

const buttonImportCode = `import { Button } from "@/components/ui/button"
import { Spinner } from "@/components/ui/spinner"`

const buttonPreviewCode = `import { ArrowRightIcon, PlusIcon, Trash2Icon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Spinner } from "@/components/ui/spinner"

export function ButtonPreview() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button>
        <PlusIcon data-icon="inline-start" />
        New item
      </Button>
      <Button variant="outline">
        Continue
        <ArrowRightIcon data-icon="inline-end" data-rtl-flip="true" />
      </Button>
      <Button variant="danger">
        <Trash2Icon data-icon="inline-start" />
        Delete
      </Button>
      <Button disabled aria-busy="true">
        <Spinner data-icon="inline-start" />
        Loading
      </Button>
    </div>
  )
}`

const buttonVariantExampleCode = `<div className="flex flex-wrap items-center gap-3">
  <Button>Primary</Button>
  <Button variant="secondary">Secondary</Button>
  <Button variant="soft">Soft</Button>
  <Button variant="outline">Outline</Button>
  <Button variant="ghost">Ghost</Button>
  <Button variant="ghost-primary">Ghost Primary</Button>
  <Button variant="danger">Danger</Button>
  <Button variant="soft-danger">Soft Danger</Button>
  <Button variant="white">White</Button>
</div>`

const buttonSizeExampleCode = `<div className="flex flex-wrap items-center gap-3">
  <Button size="xs">XS</Button>
  <Button size="sm">Small</Button>
  <Button>Medium</Button>
  <Button size="lg">Large</Button>
  <Button size="xl">XL</Button>
</div>`

const buttonIconExampleCode = `<div className="flex flex-wrap items-center gap-3">
  <Button>
    <PlusIcon data-icon="inline-start" />
    Create
  </Button>
  <Button variant="outline">
    Next
    <ArrowRightIcon data-icon="inline-end" data-rtl-flip="true" />
  </Button>
  <Button size="icon" aria-label="Add item">
    <PlusIcon />
  </Button>
</div>`

const buttonLoadingExampleCode = `<Button disabled aria-busy="true">
  <Spinner data-icon="inline-start" />
  Saving
</Button>`

const buttonAsChildExampleCode = `<Button asChild>
  <a href="/settings">
    Open settings
    <ExternalLinkIcon data-icon="inline-end" />
  </a>
</Button>`

const buttonRtlExampleCode = `<div dir="rtl" className="flex flex-wrap items-center gap-3">
  <Button>\u0625\u0631\u0633\u0627\u0644</Button>
  <Button variant="outline">
    \u0645\u062a\u0627\u0628\u0639\u0629
    <ArrowRightIcon data-icon="inline-end" data-rtl-flip="true" />
  </Button>
  <Button variant="danger">
    <Trash2Icon data-icon="inline-start" />
    \u062d\u0630\u0641
  </Button>
</div>`

const buttonCompositionCode = `function DeleteProjectAction({
  pending,
  onDelete,
}: {
  pending: boolean
  onDelete: () => void
}) {
  return (
    <Button
      aria-busy={pending}
      disabled={pending}
      onClick={onDelete}
      type="button"
      variant="danger"
    >
      {pending ? (
        <Spinner data-icon="inline-start" />
      ) : (
        <Trash2Icon data-icon="inline-start" />
      )}
      {pending ? "Deleting" : "Delete project"}
    </Button>
  )
}`

const buttonPropRows = [
  {
    name: "variant",
    type: "ButtonVariant",
    defaultValue: "default",
    description: "Changes the visual intent while keeping the same layout and interaction contract.",
  },
  {
    name: "size",
    type: "ButtonSize",
    defaultValue: "default",
    description: "Controls height, icon scale, and horizontal padding for text or icon-only buttons.",
  },
  {
    name: "asChild",
    type: "boolean",
    defaultValue: "false",
    description: "Renders a Radix Slot so anchors or router links receive the button styling.",
  },
  {
    name: "disabled",
    type: "boolean",
    defaultValue: "false",
    description: "Uses native disabled behavior and tokenized disabled colors.",
  },
  {
    name: "aria-busy",
    type: "boolean",
    defaultValue: "-",
    description: "Use with disabled and Spinner for pending actions.",
  },
  {
    name: "className",
    type: "string",
    defaultValue: "-",
    description: "Appends local layout classes while preserving the component variant classes.",
  },
]

const buttonDataRows = [
  {
    name: 'data-icon="inline-start"',
    type: "attribute",
    defaultValue: "-",
    description: "Applies the leading icon optical offset.",
  },
  {
    name: 'data-icon="inline-end"',
    type: "attribute",
    defaultValue: "-",
    description: "Applies the trailing icon optical offset.",
  },
  {
    name: 'data-rtl-flip="true"',
    type: "attribute",
    defaultValue: "-",
    description: "Mirrors directional icons such as arrows when the button is inside an RTL container.",
  },
  {
    name: 'dir="rtl"',
    type: "HTML attribute",
    defaultValue: "inherited",
    description: "Can be set on any parent. Button spacing and icon order inherit direction naturally.",
  },
]

const sourceSupportedVariants = [
  "destructive",
  "soft-destructive",
  "success",
  "warning",
  "link",
]

export function ButtonPage({
  direction,
  tokens,
}: {
  direction: Direction
  tokens: Record<string, string>
}) {
  return (
    <section id="button" className="pb-8">
      <ComponentPageHeader
        title="Button"
        description="Accessible action primitive with copyable install commands, usage snippets, examples, composition guidance, API references, RTL behavior, and the existing Banhaten visual audit."
      />

      <ButtonDocsPreview />

      <div className="mb-8 mt-8 flex flex-wrap gap-2">
        <SummaryChip label="Variants" value={String(buttonVariants.length)} />
        <SummaryChip label="States" value={String(buttonStates.length)} />
        <SummaryChip
          label="Sizes"
          value={String(buttonSizes.filter((size) => !size.id.startsWith("icon")).length)}
        />
        <SummaryChip label="RTL" value="Ready" tone="success" />
      </div>

      <DocsAnchorNav items={buttonDocNavItems} />

      <ButtonInstallationDocs />
      <ButtonUsageDocs />
      <ButtonExamplesDocs />
      <ButtonCompositionDocs />
      <ButtonApiReference />
      
      <section id="button-matrix" className="border-b border-border py-8">
        <SectionHeader
          title="Visual Reference"
          description="Every semantic variant in the default size, with the installed component as the source of truth."
        />
        <div className="mt-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {buttonVariants.map((variant) => (
            <VariantPreview key={variant.id} variant={variant} />
          ))}
        </div>
      </section>

      <section id="button-sizes" className="border-b border-border py-8">
        <SectionHeader
          title="Size Scale"
          description="Text buttons and icon-only buttons use the same vertical rhythm: 32, 36, 40, 48, and 52 pixels."
        />
        <div className="mt-5 flex flex-wrap items-center gap-3">
          {buttonSizes
            .filter((size) => !size.id.startsWith("icon"))
            .map((size) => (
              <Button
                key={size.id}
                data-audit-button
                data-variant="default"
                data-size={size.id}
                size={size.id}
              >
                {size.label}
              </Button>
            ))}
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-3">
          {buttonSizes
            .filter((size) => size.id.startsWith("icon"))
            .map((size) => (
              <Button
                key={size.id}
                data-audit-button
                data-variant="default"
                data-size={size.id}
                size={size.id}
                aria-label={size.label}
              >
                <PlusIcon />
              </Button>
            ))}
        </div>
      </section>

      <section id="button-states" className="border-b border-border py-8">
        <SectionHeader
          title="Interaction States"
          description="Default, hover, pressed, focused, and disabled states from the Figma button matrix."
        />
        <div className="mt-5 overflow-x-auto rounded-md border border-border">
          <div className="grid min-w-[760px] grid-cols-[9rem_repeat(5,minmax(7.5rem,1fr))] gap-px bg-border text-sm">
            <div className="bg-card px-3 py-2 font-medium">Style</div>
            {buttonStates.map((state) => (
              <div key={state.id} className="bg-card px-3 py-2 font-medium">
                {state.label}
              </div>
            ))}
            {buttonVariants.map((variant) => (
              <React.Fragment key={variant.id}>
                <div className="bg-card px-3 py-3">
                  <p className="font-medium">{variant.label}</p>
                  <p className="text-xs text-muted-foreground">{variant.id}</p>
                </div>
                {buttonStates.map((state) => (
                  <div
                    key={`${variant.id}-${state.id}`}
                    className="flex items-center bg-background px-3 py-3"
                  >
                    <ButtonStatePreview variant={variant} state={state} />
                  </div>
                ))}
              </React.Fragment>
            ))}
          </div>
        </div>
      </section>

      <section id="button-rtl" className="border-b border-border py-8">
        <SectionHeader
          title="Arabic And RTL"
          description="The same component inherits direction. Directional icons flip only when data-rtl-flip is set."
        />
        <div dir="rtl" className="mt-5 rounded-md border border-border bg-card p-4">
          <div className="flex flex-wrap items-center gap-3">
            <Button>إرسال</Button>
            <Button variant="secondary">حفظ</Button>
            <Button variant="outline">
              متابعة
              <ArrowRightIcon data-icon="inline-end" data-rtl-flip="true" />
            </Button>
            <Button variant="ghost-primary">رابط</Button>
            <Button variant="danger">
              <Trash2Icon data-icon="inline-start" />
              حذف
            </Button>
            <Button variant="soft-danger">حذف هادئ</Button>
            <Button disabled aria-busy="true">
              <Spinner data-icon="inline-start" />
              جار التحميل
            </Button>
          </div>
        </div>
      </section>

          </section>
  )
}

function ButtonDocsPreview() {
  return (
    <DocsSection
      id="button-preview"
      title="Preview"
      description="Button starts with stacked live examples immediately: English first, then Arabic and RTL behavior."
    >
      <div className="grid gap-5">
        <DocsExampleCard
          id="button-main-example"
          title="Default Button Set"
          description="Primary, outline, danger, and loading actions with icon placement attributes."
          code={buttonPreviewCode}
          defaultView="preview"
        >
          <div className="flex flex-wrap items-center gap-3">
            <Button>
              <PlusIcon data-icon="inline-start" />
              New item
            </Button>
            <Button variant="outline">
              Continue
              <ArrowRightIcon data-icon="inline-end" data-rtl-flip="true" />
            </Button>
            <Button variant="danger">
              <Trash2Icon data-icon="inline-start" />
              Delete
            </Button>
            <Button disabled aria-busy="true">
              <Spinner data-icon="inline-start" />
              Loading
            </Button>
          </div>
        </DocsExampleCard>

        <DocsExampleCard
          id="button-arabic-example"
          title="Arabic And RTL"
          description="Arabic labels are visible in the first preview, with inherited direction and mirrored directional icons."
          code={buttonRtlExampleCode}
          defaultView="preview"
        >
          <div dir="rtl" className="flex flex-wrap items-center gap-3">
            <Button>إرسال</Button>
            <Button variant="outline">
              متابعة
              <ArrowRightIcon data-icon="inline-end" data-rtl-flip="true" />
            </Button>
            <Button variant="danger">
              <Trash2Icon data-icon="inline-start" />
              حذف
            </Button>
          </div>
        </DocsExampleCard>
      </div>
    </DocsSection>
  )
}

function ButtonInstallationDocs() {
  return (
    <DocsSection
      id="button-installation"
      title="Installation"
      description="Install the registry item and import the component from your UI folder."
    >
      <div className="grid gap-4">
        <DocsCodePanel title="CLI" code={buttonInstallCode} language="bash" />
        <DocsCodePanel title="Imports" code={buttonImportCode} />
      </div>
    </DocsSection>
  )
}

function ButtonUsageDocs() {
  return (
    <DocsSection
      id="button-usage"
      title="Usage"
      description="Import Button and render it with native button props plus Banhaten variants and sizes."
    >
      <DocsCodePanel title="Basic Usage" code={buttonUsageCode} />
    </DocsSection>
  )
}

function ButtonExamplesDocs() {
  return (
    <DocsSection
      id="button-examples"
      title="Examples"
      description="Use the same primitive for text buttons, icon buttons, loading states, links, and RTL actions."
    >
      <div className="grid gap-5">
        <DocsExampleCard
          id="button-example-variants"
          title="Variants"
          description="Core documented variants from the Banhaten registry item."
          code={buttonVariantExampleCode}
        >
          <div className="flex flex-wrap items-center gap-3">
            <Button>Primary</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="soft">Soft</Button>
            <Button variant="outline">Outline</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="ghost-primary">Ghost Primary</Button>
            <Button variant="danger">Danger</Button>
            <Button variant="soft-danger">Soft Danger</Button>
            <Button variant="white">White</Button>
          </div>
        </DocsExampleCard>

        <DocsExampleCard
          id="button-example-sizes"
          title="Sizes"
          description="Text button heights follow the 32, 36, 40, 48, and 52 pixel scale."
          code={buttonSizeExampleCode}
        >
          <div className="flex flex-wrap items-center gap-3">
            <Button size="xs">XS</Button>
            <Button size="sm">Small</Button>
            <Button>Medium</Button>
            <Button size="lg">Large</Button>
            <Button size="xl">XL</Button>
          </div>
        </DocsExampleCard>

        <DocsExampleCard
          id="button-example-icons"
          title="Icons"
          description="Use data-icon for leading and trailing icon alignment, and aria-label for icon-only buttons."
          code={buttonIconExampleCode}
        >
          <div className="flex flex-wrap items-center gap-3">
            <Button>
              <PlusIcon data-icon="inline-start" />
              Create
            </Button>
            <Button variant="outline">
              Next
              <ArrowRightIcon data-icon="inline-end" data-rtl-flip="true" />
            </Button>
            <Button size="icon" aria-label="Add item">
              <PlusIcon />
            </Button>
          </div>
        </DocsExampleCard>

        <DocsExampleCard
          id="button-example-loading"
          title="Loading"
          description="Compose loading with Spinner, disabled, and aria-busy instead of a separate loading prop."
          code={buttonLoadingExampleCode}
        >
          <Button disabled aria-busy="true">
            <Spinner data-icon="inline-start" />
            Saving
          </Button>
        </DocsExampleCard>

        <DocsExampleCard
          id="button-example-as-child"
          title="As Child"
          description="Use asChild when a link or router component should receive Button styling."
          code={buttonAsChildExampleCode}
        >
          <Button asChild>
            <a href="#button-api">
              Open API
              <ExternalLinkIcon data-icon="inline-end" />
            </a>
          </Button>
        </DocsExampleCard>

        <DocsExampleCard
          id="button-example-rtl"
          title="RTL"
          description="Buttons inherit direction. Add data-rtl-flip to directional icons that should mirror."
          code={buttonRtlExampleCode}
        >
          <div dir="rtl" className="flex flex-wrap items-center gap-3">
            <Button>إرسال</Button>
            <Button variant="outline">
              متابعة
              <ArrowRightIcon data-icon="inline-end" data-rtl-flip="true" />
            </Button>
            <Button variant="danger">
              <Trash2Icon data-icon="inline-start" />
              حذف
            </Button>
          </div>
        </DocsExampleCard>
      </div>
    </DocsSection>
  )
}

function ButtonCompositionDocs() {
  return (
    <DocsSection
      id="button-composition"
      title="Composition"
      description="Button keeps state outside the primitive, so pending, destructive, and navigation actions stay explicit in application code."
    >
      <div className="grid min-w-0 gap-5 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
        <div className="min-w-0 rounded-lg border border-border bg-background p-4">
          <h3 className="text-sm font-semibold">Pattern Notes</h3>
          <ul className="mt-3 grid gap-2 text-sm leading-6 text-muted-foreground">
            <li>Use native `type`, `disabled`, `aria-busy`, and `aria-invalid` attributes for behavior.</li>
            <li>Place icons directly inside Button and set `data-icon` for optical alignment.</li>
            <li>Use Spinner as a child when an action is pending.</li>
            <li>Use `asChild` for anchors or router links instead of nesting interactive elements.</li>
          </ul>
        </div>
        <DocsCodePanel title="Pending Destructive Action" code={buttonCompositionCode} />
      </div>
    </DocsSection>
  )
}

function ButtonApiReference() {
  return (
    <DocsSection
      id="button-api"
      title="API Reference"
      description="Reference for props, variants, sizes, icon attributes, RTL behavior, and source-supported aliases."
    >
      <div className="grid min-w-0 gap-8">
        <div className="min-w-0">
          <h3 id="button-props" className="text-lg font-semibold tracking-normal">
            Props
          </h3>
          <ApiTable rows={buttonPropRows} />
        </div>

        <div className="min-w-0">
          <h3 id="button-variants" className="text-lg font-semibold tracking-normal">
            Variants
          </h3>
          <DocsDataTable
            columns={[
              {
                id: "name",
                header: "Name",
                render: (variant) => <InlineCode>{variant.id}</InlineCode>,
              },
              {
                id: "label",
                header: "Label",
                render: (variant) => variant.label,
              },
              {
                id: "shadow",
                header: "Shadow",
                cellClassName: "text-muted-foreground",
                render: (variant) => variant.shadow,
              },
            ]}
            getRowKey={(variant) => variant.id}
            minWidth="640px"
            rows={buttonVariants}
          />
          <p className="mt-3 text-sm leading-6 text-muted-foreground">
            Source-supported additions:{" "}
            {sourceSupportedVariants.map((variant, index) => (
              <React.Fragment key={variant}>
                <InlineCode>{variant}</InlineCode>
                {index < sourceSupportedVariants.length - 1 ? " " : ""}
              </React.Fragment>
            ))}
          </p>
        </div>

        <div className="min-w-0">
          <h3 id="button-sizes-reference" className="text-lg font-semibold tracking-normal">
            Sizes
          </h3>
          <DocsDataTable
            columns={[
              {
                id: "name",
                header: "Name",
                render: (size) => <InlineCode>{size.id}</InlineCode>,
              },
              {
                id: "label",
                header: "Label",
                render: (size) => size.label,
              },
              {
                id: "height",
                header: "Height",
                cellClassName: "text-muted-foreground",
                render: (size) => size.expectedHeight,
              },
              {
                id: "padding",
                header: "Padding",
                cellClassName: "text-muted-foreground",
                render: (size) => size.expectedPadding,
              },
            ]}
            getRowKey={(size) => size.id}
            minWidth="640px"
            rows={buttonSizes}
          />
        </div>

        <div className="min-w-0">
          <h3 id="button-rtl-api" className="text-lg font-semibold tracking-normal">
            RTL And Icon Attributes
          </h3>
          <ApiTable rows={buttonDataRows} />
        </div>
      </div>
    </DocsSection>
  )
}
type ButtonTokenRef = {
  name: string
  token: string
}

type ButtonStrokeRef = ButtonTokenRef & {
  width: string
}

type ButtonVisualTokens = {
  fill: ButtonTokenRef
  text: ButtonTokenRef
  stroke: ButtonStrokeRef
  opacity?: ButtonTokenRef
}

function getButtonVisualTokens(
  variant: ButtonVariant["id"],
  state: ButtonState["id"]
): ButtonVisualTokens {
  const interactiveState = state === "focused" ? "default" : state
  const stateLabel =
    interactiveState.charAt(0).toUpperCase() + interactiveState.slice(1)
  const transparentStroke = {
    name: "Transparent border",
    token: "transparent",
    width: "1px",
  }
  const brandFocusStroke = {
    name: "Focus border / brand strong",
    token: "--bh-border-brand-strong",
    width: "1px",
  }

  if (state === "disabled") {
    if (variant === "danger") {
      return {
        fill: {
          name: "Interactive / danger / disabled",
          token: "--bh-interactive-danger-disabled",
        },
        text: { name: "Content / disabled", token: "--bh-content-disabled" },
        stroke: { name: "No stroke", token: "none", width: "0px" },
      }
    }

    if (variant === "soft-danger") {
      return {
        fill: {
          name: "Interactive / danger soft / disabled",
          token: "--bh-interactive-danger-soft-disabled",
        },
        text: { name: "Content / disabled", token: "--bh-content-disabled" },
        stroke: transparentStroke,
      }
    }

    if (variant === "secondary") {
      return {
        fill: {
          name: "Interactive / secondary / disabled",
          token: "--bh-interactive-secondary-disabled",
        },
        text: { name: "Content / disabled", token: "--bh-content-disabled" },
        stroke: {
          name: "Border / disabled",
          token: "--bh-border-disabled",
          width: "1px",
        },
      }
    }

    if (variant === "soft") {
      return {
        fill: {
          name: "Interactive / soft / disabled",
          token: "--bh-interactive-soft-disabled",
        },
        text: { name: "Content / disabled", token: "--bh-content-disabled" },
        stroke: transparentStroke,
      }
    }

    if (variant === "outline") {
      return {
        fill: {
          name: "Interactive / outlined / disabled",
          token: "--bh-interactive-outlined-disabled",
        },
        text: { name: "Content / disabled", token: "--bh-content-disabled" },
        stroke: {
          name: "Border / disabled",
          token: "--bh-border-disabled",
          width: "1px",
        },
      }
    }

    if (variant === "ghost" || variant === "ghost-primary") {
      return {
        fill: {
          name: "Interactive / ghost / disabled",
          token: "--bh-interactive-ghost-disabled",
        },
        text: { name: "Content / disabled", token: "--bh-content-disabled" },
        stroke: transparentStroke,
      }
    }

    if (variant === "white") {
      return {
        fill: { name: "Background / always white", token: "--bh-bg-always-white" },
        text: { name: "Content / on light", token: "--bh-content-on-light" },
        stroke: transparentStroke,
        opacity: { name: "Opacity / disabled", token: "--bh-opacity-30" },
      }
    }

    return {
      fill: {
        name: "Interactive / brand / disabled",
        token: "--bh-interactive-brand-disabled",
      },
      text: { name: "Content / disabled", token: "--bh-content-disabled" },
      stroke: { name: "No stroke", token: "none", width: "0px" },
    }
  }

  if (variant === "danger") {
    return {
      fill: {
        name: `Interactive / danger / ${stateLabel.toLowerCase()}`,
        token: getStatefulButtonToken("--destructive", interactiveState),
      },
      text: { name: "Content / danger foreground", token: "--destructive-foreground" },
      stroke: { name: "No stroke", token: "none", width: "0px" },
    }
  }

  if (variant === "secondary") {
    return {
      fill: {
        name: `Interactive / secondary / ${stateLabel.toLowerCase()}`,
        token: getStatefulButtonToken("--secondary", interactiveState),
      },
      text: { name: "Content / default", token: "--secondary-foreground" },
      stroke:
        state === "focused"
          ? brandFocusStroke
          : { name: "Border / default", token: "--bh-border-default", width: "1px" },
    }
  }

  if (variant === "soft") {
    return {
      fill: {
        name: `Interactive / soft / ${stateLabel.toLowerCase()}`,
        token: getStatefulButtonToken("--soft", interactiveState),
      },
      text: { name: "Content / default", token: "--foreground" },
      stroke: state === "focused" ? brandFocusStroke : transparentStroke,
    }
  }

  if (variant === "outline") {
    return {
      fill: {
        name: `Interactive / outlined / ${stateLabel.toLowerCase()}`,
        token: getStatefulButtonToken("--outline", interactiveState),
      },
      text: { name: "Content / default", token: "--foreground" },
      stroke:
        state === "focused"
          ? brandFocusStroke
          : { name: "Border / default", token: "--bh-border-default", width: "1px" },
    }
  }

  if (variant === "ghost" || variant === "ghost-primary") {
    return {
      fill: {
        name: `Interactive / ghost / ${stateLabel.toLowerCase()}`,
        token: getStatefulButtonToken("--ghost", interactiveState),
      },
      text:
        variant === "ghost-primary"
          ? {
              name: "Content / brand default",
              token: "--bh-content-brand-default",
            }
          : { name: "Content / default", token: "--foreground" },
      stroke: state === "focused" ? brandFocusStroke : transparentStroke,
    }
  }

  if (variant === "soft-danger") {
    return {
      fill: {
        name: `Interactive / danger soft / ${stateLabel.toLowerCase()}`,
        token: getStatefulButtonToken("--destructive-soft", interactiveState),
      },
      text: {
        name: "Content / danger soft foreground",
        token: "--destructive-soft-foreground",
      },
      stroke:
        state === "focused"
          ? { name: "Focus border / danger", token: "--destructive", width: "1px" }
          : transparentStroke,
    }
  }

  if (variant === "white") {
    return {
      fill: { name: "Background / always white", token: "--bh-bg-always-white" },
      text: { name: "Content / on light", token: "--bh-content-on-light" },
      stroke:
        state === "focused"
          ? { name: "Focus border", token: "--bh-border-focus", width: "1px" }
          : transparentStroke,
    }
  }

  return {
    fill: {
      name: `Interactive / brand / ${stateLabel.toLowerCase()}`,
      token: getStatefulButtonToken("--primary", interactiveState),
    },
    text: { name: "Content / primary foreground", token: "--primary-foreground" },
    stroke: { name: "No stroke", token: "none", width: "0px" },
  }
}

function getStatefulButtonToken(
  baseToken: string,
  state: ButtonState["id"]
) {
  if (state === "hover") {
    return `${baseToken}-hover`
  }

  if (state === "pressed") {
    return `${baseToken}-pressed`
  }

  return baseToken
}

function getButtonShadowToken(
  variant: ButtonVariant,
  state: ButtonState["id"]
) {
  if (state === "disabled") {
    return "none"
  }

  if (state === "focused") {
    if (variant.id === "danger" || variant.id === "soft-danger") {
      return "--shadow-button-danger-focus"
    }

    if (variant.id === "secondary") {
      return "--shadow-button-secondary-focus"
    }

    return "--shadow-button-focus"
  }

  if (variant.shadow === "raised") {
    return "--shadow-button-raised"
  }

  if (variant.shadow === "surface") {
    return "--shadow-button-secondary"
  }

  if (variant.shadow === "soft") {
    return "--shadow-button-soft"
  }

  return "none"
}

function VariantPreview({ variant }: { variant: ButtonVariant }) {
  return (
    <div className="rounded-lg border border-border bg-background p-4">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-sm font-medium">{variant.label}</p>
          <p dir="auto" className="text-xs text-muted-foreground">
            {variant.id}
          </p>
        </div>
        <Button
          data-audit-button
          data-variant={variant.id}
          data-size="default"
          variant={variant.id}
        >
          {variant.label}
        </Button>
      </div>
      <div dir="rtl" className="mt-4 flex items-center justify-between gap-3">
        <p className="text-sm text-muted-foreground">{variant.arabic}</p>
        <Button variant={variant.id}>{variant.arabic}</Button>
      </div>
    </div>
  )
}

function ButtonStatePreview({
  variant,
  state,
}: {
  variant: ButtonVariant
  state: ButtonState
}) {
  const isDisabled = state.id === "disabled"
  const stateAttr = state.id === "default" ? undefined : state.id

  return (
    <Button
      data-state={stateAttr}
      disabled={isDisabled}
      variant={variant.id}
      size="default"
    >
      {variant.label}
    </Button>
  )
}
