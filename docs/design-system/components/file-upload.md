# File Upload

<!-- component-status:start -->
> **Stable** pattern, available since 0.1.1. See the [release policy](../release-policy.md) for what each lifecycle promises.
>
> **Figma:** [library page](https://www.figma.com/design/LVAWtr5A5oEcAvsBmk6vdt/Banhaten-Design-system-3.0?node-id=244-28118), main components [File upload](https://www.figma.com/design/LVAWtr5A5oEcAvsBmk6vdt/Banhaten-Design-system-3.0?node-id=254-3195), [FileUploadPresentation](https://www.figma.com/design/LVAWtr5A5oEcAvsBmk6vdt/Banhaten-Design-system-3.0?node-id=244-28121).
<!-- component-status:end -->

`FileUpload` lets people drag files into a drop zone, browse for files, and review queued upload items. Use it when the workflow supports one or more files and the user needs clear per-file status feedback.

Figma reference: `File upload`, node `254:3195`.

<!-- usage-guidance:start -->
## When to use

Generated from `recommendedFor` and `avoidWhen` in the component's registry contract.

### Use it for

- Attaching documents or images by drag and drop or browsing, with per-file progress and errors
- Forms that need several files queued before submit
- Showing files that are already attached, read-only with a Download link, such as in an activity feed or a detail panel

### Avoid

- Changing a profile photo with a single click; use Avatar with an action
- Attaching files to an AI prompt; use Agent Input
<!-- usage-guidance:end -->

## Variants

The Figma component defines these top-level variants:

| Size | Direction |
| --- | --- |
| `lg` | LTR |
| `sm` | LTR |
| `lg` | RTL |
| `sm` | RTL |

Queued file rows define these states:

| State | Meaning |
| --- | --- |
| `uploaded` | The file finished uploading successfully. |
| `uploading` | The file is uploading and progress is unknown. |
| `uploading-progress` | The file is uploading and exposes a progress bar. |
| `error` | The file failed and needs a retry or removal action. |

## API

Use semantic names in code and let the implementation map them to the current appearance preset.

```ts
type FileUploadSize = "lg" | "sm";
type FileUploadVariant = "default" | "button";
type FileUploadDropzoneState = "default" | "hover";
type FileUploadItemStatus = "uploaded" | "uploading" | "uploading-progress" | "error";

type FileUploadFile = {
  id: string;
  name: string;
  sizeLabel: string;
  versionLabel?: string;
  progress?: number;
  progressLabel?: string;
  extensionLabel?: string;
  status: FileUploadItemStatus;
  errorLabel?: string;
  uploadedLabel?: string;
  uploadLabel?: string;
};

type FileUploadProps = {
  size?: FileUploadSize;
  variant?: FileUploadVariant;
  dropzoneState?: FileUploadDropzoneState;
  dir?: "ltr" | "rtl" | "auto";
  files?: FileUploadFile[];
  title?: string;
  prompt?: string;
  browseLabel?: string;
  helperText?: string;
  illustration?: ReactNode;
  disabled?: boolean;
  accept?: string;
  multiple?: boolean;
  onBrowse?: () => void;
  onDrop?: (files: FileList) => void;
  onMore?: (fileId: string) => void;
  onCancel?: (fileId: string) => void;
  onRemove?: (fileId: string) => void;
  onRetry?: (fileId: string) => void;
};
```

`files` controls whether the queued file list renders. Do not expose a separate `hasFilesQueued` prop in production code; the rendered state should follow from the file array.

### Custom illustration

Pass decorative artwork through `illustration` to replace the cloud icon. Keep the instruction in the drop zone title so it stays accessible. The artwork scales to fit the drop zone.

```tsx
<FileUpload
  variant="button"
  title="Drop a file here"
  browseLabel="Choose a file"
  helperText="PDF or PNG"
  accept=".pdf,.png"
  illustration={<img src="/illustrations/upload.svg" alt="" />}
  onDrop={handleFiles}
/>
```

### Attached files

`FileUploadPresentation` is Figma's FileUploadPresentation. It shows files that are already attached, read-only, in one bordered list, for example inside an Activity Feed slot or a detail panel. Use it instead of stacking `Item`s or cards. Each row is a paperclip, the file name and an inline Download link, and a `Divider` joins the rows.

```tsx
<FileUploadPresentation
  ariaLabel="Attachments"
  files={[
    { id: "brief", name: "Clinic brief.pdf", href: "/files/clinic-brief.pdf" },
    { id: "plan", name: "Floor plan.pdf", onDownload: (id) => downloadFile(id) },
  ]}
/>
```

```ts
type FileUploadPresentationFile = {
  id: string;
  name: string;
  href?: string; // the Download action becomes a link
  download?: boolean | string;
  downloadLabel?: string; // per-file override
  onDownload?: (fileId: string) => void;
};

type FileUploadPresentationProps = {
  files: FileUploadPresentationFile[];
  downloadLabel?: string; // defaults to "Download"
  ariaLabel?: string;
  dir?: "ltr" | "rtl" | "auto";
  className?: string;
};
```

The list fills its container: an 8px radius, a 1px `--bh-border-subtle` border on `--bh-bg-default`, and no shadow. Rows are 40px, with 8px block and 10px inline padding and a 12px gap. The 20px paperclip is `--bh-content-muted` and sits 8px from the name. Names are body-sm regular (14px / 20px) and truncate. Download is a Primary inline link button (24px, body-sm medium). Each Download button is named "Download" plus the file name, so screen readers can tell the rows apart. In RTL the row mirrors, with the paperclip on the right and Download on the left.

## Layout

- The root stacks the drop zone and queued file list vertically.
- Large width is 512px (`--bh-width-lg-512`); small width is 320px (`--bh-width-xs-320`). Implementations may use `width: 100%` with those values as max-widths.
- The default drop zone is 512px by 172px; the title-plus-button variant is 512px by 256px. The 2px dashed border sits inside the 32px/24px padding, as in the library.
- The drop zone is centered, fills with `--bh-interactive-secondary-default`, and hover switches to `--bh-interactive-secondary-hover` with a `--bh-border-strong` border.
- The inline "click" link is an inline link button, so the title line stays 20px.
- Error rows keep the standard row elevation (`--elevation-component-default`) with a `--bh-border-danger-strong` ring; "Try again" is a 24px danger link button 8px below the details, so the large error row is 104px.
- The upload icon container is 48px square with a subtle border and the current control radius.
- Large file rows are 72px high, with 16px padding, a 40px file icon, and 12px gaps.
- Small file rows are 56px high (60px with a progress bar), with 12px padding, a 32px file icon, and 8px gaps.
- Row actions are 32px icon-only ghost buttons (`icon-xs`): more, close/cancel, and trash.
- The upload progress bar is the `Progress` component with `tone="green"` and an inline percentage, sized to the row.
- The queued list uses a 12px vertical gap.
- RTL mode mirrors visual order and aligns file metadata to the end while preserving logical reading order.

## Tokens

The Figma source uses design tokens such as `bg/raised`, `interactive/secondary/default`, `border/subtle`, `border/danger/strong`, `space/*`, and `radius/*`. Implementations should map those to the design system's semantic token contract.

```ts
export const fileUploadTokens = {
  dropzoneBackground: "background.subtle",
  dropzoneBorder: "border.default",
  dropzoneIconBackground: "background.default",
  dropzoneIconBorder: "border.subtle",
  rowBackground: "background.card",
  rowBorder: "border.subtle",
  rowErrorBorder: "border.danger",
  rowElevation: "elevation.card",
  textColor: "content.default",
  helperTextColor: "content.subtle",
  linkColor: "content.link",
  successColor: "content.success",
  dangerColor: "content.danger",
  rowRadiusLarge: "shape.card",
  rowRadiusSmall: "shape.control",
};
```

Do not hard-code the Figma fallback values in component code. For example, the error state should resolve through `border.danger` and `content.danger`, not through the Figma fallback hex values.

## Behavior

- Clicking the browse text or drop zone should open the platform file picker.
- Dragging files over the drop zone should show the same target without changing the component API.
- `uploading` rows should expose a close/cancel action.
- `uploading-progress` rows should expose a real progress bar and percent label.
- `uploaded` rows should expose remove and overflow actions when the product has secondary file actions.
- `error` rows should expose remove and retry actions.
- The component should support both single-file and multi-file use through the `multiple` prop or equivalent platform API.

<!-- accessibility-status:start -->
## Accessibility status

Generated from the test suite by `npm run a11y:status`. A check reads Tested only when a test case backs it.

| Check | Status | Evidence |
| --- | --- | --- |
| Automated scan | Covered by CI | axe-core scans the component's playground page on every run in `playground/e2e/component-quality.spec.ts`. |
| Keyboard | Not tested | No component test presses keys yet. |
| Roles, names and states | Not tested | No component test checks roles, accessible names or ARIA states yet. |
| Right to left | Covered by CI | `playground/e2e/component-quality.spec.ts` renders the page right to left at 324px and checks the direction and overflow. |
| Screen reader | Not tested | No manual pass with NVDA, JAWS or VoiceOver is recorded yet. |
<!-- accessibility-status:end -->

## Accessibility

- Use a real file input or a button connected to a file input.
- Preserve keyboard access for browse, cancel, remove, retry, and overflow actions.
- Announce upload status changes through an accessible live region when status changes after initial render.
- Keep file names as real text and avoid icon-only status communication.
- Icon-only actions need accessible labels such as `Cancel upload`, `Remove file`, `Retry upload`, and `More file actions`.
- The drop zone should not be the only way to select files.

## Usage

```tsx
<FileUpload
  files={[
    { id: "1", name: "Clinic brief.pdf", sizeLabel: "2.4 MB", versionLabel: "v3", status: "uploaded" },
    { id: "2", name: "Floor plan.pdf", sizeLabel: "5.6 MB", versionLabel: "v1", status: "uploading" },
    { id: "3", name: "Clinic photo.jpg", sizeLabel: "3.2 MB", progress: 40, status: "uploading-progress" },
    { id: "4", name: "Price list.pdf", sizeLabel: "860 KB", versionLabel: "v4", status: "error" },
  ]}
  multiple
/>

<FileUpload size="sm" files={[{ id: "1", name: "Clinic brief.pdf", sizeLabel: "2.4 MB", status: "uploaded" }]} />

<FileUpload dir="rtl" size="lg" />
```

## Preset Impact

- `default`: white rows on a subtle drop-zone background, modest radius, quiet shadow, and balanced spacing.
- `rounded`: softer drop-zone and row corners, slightly more padding, and gentler borders.
- `sharp`: square or near-square row treatment, denser spacing, stronger borders, and minimal row elevation.

## Implementation Notes

- Keep the drop zone and file row primitives separate so rows can be reused in compact upload summaries.
- Prefer existing icon components for upload, file type, success, loading, close, more, trash, and warning actions.
- Use a real progress indicator when the product can report upload progress; use the `uploading` label when progress is unknown.
- Truncate long file names in the middle or end, but keep the full file name available to assistive technology and tooltips.
- Avoid coupling RTL behavior to translated strings. Direction should come from `dir` or document context.

## Install

```bash
npx banhaten add file-upload
```

## Examples

Primary registry example: `examples/expanded/file-upload-demo.tsx`.

Open the live component page or run `npx banhaten docs file-upload` to inspect source files, install command, and examples.

## Token Contract

Component styles must resolve through Banhaten semantic tokens, component aliases, or documented exception-ledger values.
Do not add raw colors, pixel values, opacity utilities, z-index values, durations, or shadow literals directly to component source.
Covered source files: `components/expanded/fileUpload.css`, `components/expanded/FileUpload.tsx`.

## RTL Rules

This component has no special RTL contract beyond inherited document direction and logical spacing.

<!-- recent-changes:start -->
## Recent changes

Generated from CHANGELOG.md by `npm run changes:build`. The [changelog](../../../CHANGELOG.md) has changes across the system.

### 0.13.0 (2026-11-19)

- **Added:** `FileUploadPresentation`, Figma's FileUploadPresentation. It lists files that are already attached, read-only, in one bordered box, with a paperclip, the file name and an inline Download link on each row, and a `Divider` between the rows. Each file takes `href` (the action becomes a link) or `onDownload`. It mirrors in RTL and is exported from the File Upload item: `import { FileUploadPresentation } from "@/components/ui/expanded/FileUpload"`. The Slideout profile example uses it for its attachments; before, they were two separate outline Items.

### 0.12.0 (2026-11-17)

- **Changed:** **FileUpload** rows are 72 and 56px tall with 32px action buttons, and their progress bar is the shared `Progress` with `tone="green"`.
- **Changed:** **File Upload**:
  - The dropzone is 172px tall and uses the secondary hover fill.
  - Error rows are flat (`component/default` elevation) with a 24px danger "Try again" link.
<!-- recent-changes:end -->

<!-- registry-contract:start -->
## Registry Contract

This table is generated from `registry/index.json`; edit the component-owned source under `registry/catalog/components/`, not this table or the compiled index.
`supportedExports` is the exhaustive runtime import contract grouped by source module. `parts` is an ordered, non-exhaustive anatomy list.

| Field | Values |
| --- | --- |
| `lifecycle` | `stable` |
| `since` | `0.1.1` |
| `supportedExports` | `components/expanded/FileUpload.tsx: FileUpload, FileUploadPresentation` |
| `parts` | `FileUpload`, `FileUploadPresentation` |
| `registryDependencies` | `button`, `progress`, `divider` |
| `modes` | `single`, `multiple` |
| `sizes` | `sm`, `lg` |
| `states` | `default`, `hover`, `disabled`, `uploaded`, `uploading`, `uploading-progress`, `error` |
| `tokens` | `--bh-bg-accent-amber-default`, `--bh-bg-accent-aqua-default`, `--bh-bg-accent-blue-default`, `--bh-bg-accent-fuchsia-default`, `--bh-bg-accent-golden-default`, `--bh-bg-accent-green-default`, `--bh-bg-accent-lime-default`, `--bh-bg-accent-purple-default`, `--bh-bg-accent-red-default`, `--bh-bg-accent-rose-default`, `--bh-bg-accent-sky-default`, `--bh-bg-default`, `--bh-bg-neutral-default`, `--bh-bg-neutral-subtle`, `--bh-bg-raised`, `--bh-border-danger-strong`, `--bh-border-default`, `--bh-border-strong`, `--bh-border-subtle`, `--bh-border-width-default`, `--bh-border-width-strong`, `--bh-content-brand-default`, `--bh-content-danger-default`, `--bh-content-default`, `--bh-content-disabled`, `--bh-content-link`, `--bh-content-link-hover`, `--bh-content-muted`, `--bh-content-on-color`, `--bh-content-subtle`, `--bh-content-success-default`, `--bh-duration-default`, `--bh-duration-fast`, `--bh-duration-state`, `--bh-easing-standard`, `--bh-file-upload-content-max-width`, `--bh-file-upload-root-max-width`, `--bh-file-upload-spin-duration`, `--bh-font-family`, `--bh-font-weight-bold`, `--bh-font-weight-medium`, `--bh-font-weight-regular`, `--bh-font-weight-semibold`, `--bh-icon-size-default`, `--bh-icon-stroke-200`, `--bh-icon-stroke-220`, `--bh-interactive-secondary-default`, `--bh-interactive-secondary-hover`, `--bh-radius-2xl-12`, `--bh-radius-lg-8`, `--bh-space-13xl-160`, `--bh-space-16xl-256`, `--bh-space-3xl-16`, `--bh-space-5xl-24`, `--bh-space-6xl-32`, `--bh-space-7xl-40`, `--bh-space-8xl-48`, `--bh-space-9xl-64`, `--bh-space-lg-10`, `--bh-space-md-8`, `--bh-space-none`, `--bh-space-xl-12`, `--bh-space-xs-4`, `--bh-space-xxs-2`, `--bh-space-xxxs-1`, `--bh-text-base-letter-spacing`, `--bh-text-body-lg-semibold-font-size`, `--bh-text-body-lg-semibold-line-height`, `--bh-text-body-sm-medium-font-size`, `--bh-text-body-sm-medium-line-height`, `--bh-text-body-sm-regular-font-size`, `--bh-text-body-sm-regular-font-weight`, `--bh-text-body-sm-regular-letter-spacing`, `--bh-text-body-sm-regular-line-height`, `--bh-text-body-xs-regular-font-size`, `--bh-text-body-xs-regular-line-height`, `--bh-underline-offset-default`, `--elevation-component-default` |
| `variants` | `default`, `button` |
<!-- registry-contract:end -->
