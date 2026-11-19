import assert from "node:assert/strict"
import fs from "node:fs/promises"
import os from "node:os"
import path from "node:path"

import {
  repoRoot,
  runCliFailureFrom,
  runCliFrom,
  snapshotDirectory,
  writeMinimalProject,
} from "./cli-test-helpers.mjs"

const packageVersion = JSON.parse(
  await fs.readFile(path.join(repoRoot, "package.json"), "utf8")
).version

// Each fixture is [path, before, after]. `after` is exactly what --write must
// produce, so a chained mapping (comfortable -> lg -> md -> sm) fails here.
const SOURCE_FIXTURES = [
  [
    "src/app/buttons.tsx",
    `import { Button, Button as Action, buttonVariants } from "@/components/ui/button"
import { InputGroupButton } from "@/components/ui/input-group"
import {
  ToolbarButton,
  ToolbarIconButton,
  toolbarButtonVariants,
} from "@/components/ui/toolbar"
import * as UI from "@/components/ui/button"

export function Buttons({ size, compact, options }) {
  const shorthand = buttonVariants({ size })
  const fromOptions = buttonVariants(options)
  return (
    <>
      <Button size="xs">xs</Button>
      <Button size="sm">sm</Button>
      <Button size={"lg"}>lg</Button>
      <Button size='xl'>xl</Button>
      <Button size="default">default</Button>
      <Button size="icon">icon</Button>
      <Button size="icon-2xs" />
      <Button size="icon-xs" />
      <Button size="icon-sm" />
      <Button size="icon-lg" />
      <Button size={\`icon-xl\`} />
      <Action size="sm">aliased</Action>
      <UI.Button size="lg">namespaced</UI.Button>
      <InputGroupButton size="xs" />
      <ToolbarButton size="sm" />
      <ToolbarIconButton size="icon-xs" />
      <Button size={size}>variable</Button>
      <Button size={compact ? "sm" : "lg"}>conditional</Button>
      <Button {...{ size: "sm" }}>spread</Button>
      <Button {...buttonProps}>spread variable</Button>
      <Button {...buttonProps} size="default">size after spread</Button>
      <Button {...{ onClick }}>spread without size</Button>
    </>
  )
}

export const link = buttonVariants({ variant: "ghost", size: "xl" })
export const tool = toolbarButtonVariants({ size: "icon-sm" })
`,
    `import { Button, Button as Action, buttonVariants } from "@/components/ui/button"
import { InputGroupButton } from "@/components/ui/input-group"
import {
  ToolbarButton,
  ToolbarIconButton,
  toolbarButtonVariants,
} from "@/components/ui/toolbar"
import * as UI from "@/components/ui/button"

export function Buttons({ size, compact, options }) {
  const shorthand = buttonVariants({ size })
  const fromOptions = buttonVariants(options)
  return (
    <>
      <Button size="sm">xs</Button>
      <Button size="md">sm</Button>
      <Button size={"xl"}>lg</Button>
      <Button size='2xl'>xl</Button>
      <Button size="default">default</Button>
      <Button size="icon">icon</Button>
      <Button size="icon-xs" />
      <Button size="icon-sm" />
      <Button size="icon-md" />
      <Button size="icon-xl" />
      <Button size={\`icon-2xl\`} />
      <Action size="md">aliased</Action>
      <UI.Button size="xl">namespaced</UI.Button>
      <InputGroupButton size="sm" />
      <ToolbarButton size="md" />
      <ToolbarIconButton size="icon-sm" />
      <Button size={size}>variable</Button>
      <Button size={compact ? "sm" : "lg"}>conditional</Button>
      <Button {...{ size: "sm" }}>spread</Button>
      <Button {...buttonProps}>spread variable</Button>
      <Button {...buttonProps} size="default">size after spread</Button>
      <Button {...{ onClick }}>spread without size</Button>
    </>
  )
}

export const link = buttonVariants({ variant: "ghost", size: "2xl" })
export const tool = toolbarButtonVariants({ size: "icon-md" })
`,
  ],
  [
    "src/app/groups.tsx",
    `import {
  ButtonGroup,
  ButtonGroupItem,
  ToggleGroup,
  ToggleGroupItem,
} from "@/components/ui/button-group"
import { Tabs, TabsList } from "@/components/ui/tabs"

export function Groups() {
  return (
    <ButtonGroup size="xs">
      <ButtonGroupItem size="sm" value="a">A</ButtonGroupItem>
      <ToggleGroup size="md" type="single">
        <ToggleGroupItem size="xs" value="b">B</ToggleGroupItem>
      </ToggleGroup>
      <Tabs size="md"><TabsList size="xs" /></Tabs>
      <Tabs size="sm" />
      <Tabs size="comfortable" />
    </ButtonGroup>
  )
}
`,
    `import {
  ButtonGroup,
  ButtonGroupItem,
  ToggleGroup,
  ToggleGroupItem,
} from "@/components/ui/button-group"
import { Tabs, TabsList } from "@/components/ui/tabs"

export function Groups() {
  return (
    <ButtonGroup size="sm">
      <ButtonGroupItem size="md" value="a">A</ButtonGroupItem>
      <ToggleGroup size="lg" type="single">
        <ToggleGroupItem size="sm" value="b">B</ToggleGroupItem>
      </ToggleGroup>
      <Tabs size="lg"><TabsList size="sm" /></Tabs>
      <Tabs size="md" />
      <Tabs size="comfortable" />
    </ButtonGroup>
  )
}
`,
  ],
  [
    "src/app/fields.tsx",
    `import { Input } from "@/components/ui/input"
import { Select, SelectTrigger } from "@/components/ui/select"
import { InputOTP } from "@/components/ui/input-otp"
import { Autocomplete } from "@/components/ui/autocomplete"
import { NativeSelect } from "@/components/ui/native-select"
import { InputGroup } from "../components/ui/input-group"
import { SkeletonButton } from "@/components/ui/skeleton"

export function Fields() {
  return (
    <form>
      <Input size="md" />
      <Input size="lg" />
      <Input
        size="comfortable"
        placeholder="Search"
      />
      <Select size="lg"><SelectTrigger size="comfortable" /></Select>
      <InputOTP maxLength={6} size="md" />
      <Autocomplete options={[]} size="lg" />
      <NativeSelect size="md" />
      <InputGroup size="lg" />
      <SkeletonButton size="sm" />
      <SkeletonButton size="lg" />
      <SkeletonButton size="xl" />
    </form>
  )
}
`,
    `import { Input } from "@/components/ui/input"
import { Select, SelectTrigger } from "@/components/ui/select"
import { InputOTP } from "@/components/ui/input-otp"
import { Autocomplete } from "@/components/ui/autocomplete"
import { NativeSelect } from "@/components/ui/native-select"
import { InputGroup } from "../components/ui/input-group"
import { SkeletonButton } from "@/components/ui/skeleton"

export function Fields() {
  return (
    <form>
      <Input size="sm" />
      <Input size="md" />
      <Input
        size="lg"
        placeholder="Search"
      />
      <Select size="md"><SelectTrigger size="lg" /></Select>
      <InputOTP maxLength={6} size="sm" />
      <Autocomplete options={[]} size="md" />
      <NativeSelect size="sm" />
      <InputGroup size="md" />
      <SkeletonButton size="md" />
      <SkeletonButton size="xl" />
      <SkeletonButton size="2xl" />
    </form>
  )
}
`,
  ],
]

// Not imported from the Banhaten ui alias: must be left alone.
const UNTOUCHED_FIXTURES = [
  [
    "src/app/other.tsx",
    `import { Button } from "./local-button"
import { Input } from "@acme/ui"

export function Other() {
  return (
    <div className="h-[var(--bh-button-sm-height)]">
      <Button size="sm">local</Button>
      <Input size="md" />
    </div>
  )
}
`,
  ],
  [
    // The installed component itself is owned by `banhaten update`.
    "src/components/ui/button.tsx",
    `import { Button } from "@/components/ui/button"

const sizes = { "icon-2xs": "size-6" }
export const demo = <Button size="sm" />
`,
  ],
  [
    "tests/button.spec.ts",
    `test("small button", async ({ page }) => {
  await page.locator('[data-size="sm"]').click()
})
`,
  ],
  [
    "src/app/extra.css",
    `[data-size="lg"] .label {
  font-weight: 600;
}
`,
  ],
]

const CSS_OVERRIDES_BEFORE = `
:root {
  --bh-button-2xs-height: 1.5rem;
  --bh-button-xs-padding-x: 0.5rem;
  --bh-button-xl-padding-y: 0.75rem;
  --bh-button-gap-xs: 0.25rem;
  --bh-button-group-md-height: 2.5rem;
  --bh-button-group-xs-item-rtl-width: 2rem;
  --bh-input-comfortable-height: 3rem;
  --bh-input-md-padding-x: 0.75rem;
  --bh-select-trigger-padding-y-lg: 0.5rem;
  --bh-input-otp-slot-md-width: 2.5rem;
}

.cta {
  height: var(--bh-button-sm-height);
}
`
const CSS_OVERRIDES_AFTER = `
:root {
  --bh-button-xs-height: 1.5rem;
  --bh-button-sm-padding-x: 0.5rem;
  --bh-button-2xl-padding-y: 0.75rem;
  --bh-button-gap-sm: 0.25rem;
  --bh-button-group-lg-height: 2.5rem;
  --bh-button-group-sm-item-rtl-width: 2rem;
  --bh-input-lg-height: 3rem;
  --bh-input-sm-padding-x: 0.75rem;
  --bh-select-trigger-padding-y-md: 0.5rem;
  --bh-input-otp-slot-sm-width: 2.5rem;
}

.cta {
  height: var(--bh-button-md-height);
}
`

const tempRoots = []

try {
  await testArguments()
  await testFullMigration()
  await testHandMigratedProject()
  await testMixedProject()
  await testProjectWithoutReceipt()
  console.log("CLI migrate tests passed")
} finally {
  await Promise.all(
    tempRoots.map((root) => fs.rm(root, { recursive: true, force: true }))
  )
}

async function createProject(label, { init = true } = {}) {
  const root = await fs.mkdtemp(path.join(os.tmpdir(), `banhaten-cli-migrate-${label}-`))
  tempRoots.push(root)
  await writeMinimalProject(root)
  if (init) await runCliFrom(root, "init")
  return root
}

async function writeFixtures(root, fixtures) {
  for (const [relativePath, content] of fixtures) {
    const target = path.join(root, relativePath)
    await fs.mkdir(path.dirname(target), { recursive: true })
    await fs.writeFile(target, content, "utf8")
  }
}

async function readText(root, relativePath) {
  return fs.readFile(path.join(root, relativePath), "utf8")
}

async function migrateJson(root, ...args) {
  const { stdout } = await runCliFrom(root, "migrate", "sizes", "--json", ...args)
  return JSON.parse(stdout)
}

async function testArguments() {
  const root = await createProject("args", { init: false })

  const missing = await runCliFailureFrom(root, "migrate")
  assert.match(missing.stderr, /missing migration name\. Try `banhaten migrate sizes`/)

  const unknown = await runCliFailureFrom(root, "migrate", "colors")
  assert.match(unknown.stderr, /unknown migration "colors"\. Available migrations: sizes/)

  const both = await runCliFailureFrom(root, "migrate", "sizes", "--write", "--dry-run")
  assert.match(both.stderr, /"--write" and "--dry-run" cannot be used together/)

  const force = await runCliFailureFrom(root, "migrate", "sizes", "--force")
  assert.match(force.stderr, /option "--force" is not valid for command "migrate"/)

  const writeElsewhere = await runCliFailureFrom(root, "update", "--write")
  assert.match(writeElsewhere.stderr, /option "--write" is not valid for command "update"/)

  const help = await runCliFrom(root, "--help")
  assert.match(help.stdout, /banhaten migrate sizes \[--cwd <path>\] \[--write\] \[--json\]/)
}

async function testFullMigration() {
  const root = await createProject("full")
  const cssPath = "src/app/globals.css"
  const initialCss = await readText(root, cssPath)
  await fs.writeFile(path.join(root, cssPath), initialCss + CSS_OVERRIDES_BEFORE, "utf8")
  await writeFixtures(root, SOURCE_FIXTURES.map(([file, before]) => [file, before]))
  await writeFixtures(root, UNTOUCHED_FIXTURES)

  // Dry run is the default and touches nothing.
  const beforeDryRun = await snapshotDirectory(root)
  const preview = await migrateJson(root)
  assert.deepEqual(await snapshotDirectory(root), beforeDryRun)
  assert.equal(preview.dryRun, true)
  assert.equal(preview.status, "migrate")

  const changedFiles = preview.writes.map((write) => `${write.status} ${write.file}`)
  assert.deepEqual(changedFiles.sort(), [
    "would update .banhaten/installed.json",
    "would update src/app/buttons.tsx",
    "would update src/app/fields.tsx",
    "would update src/app/globals.css",
    "would update src/app/groups.tsx",
  ])
  assert.equal(preview.changes.filter((change) => change.kind === "prop").length, 33)
  assert.equal(preview.changes.filter((change) => change.kind === "call").length, 2)
  assert.equal(preview.changes.filter((change) => change.kind === "token").length, 11)
  assert.ok(
    preview.changes.some(
      (change) =>
        change.file === "src/app/fields.tsx" &&
        change.line === 15 &&
        change.component === "Input" &&
        change.from === "comfortable" &&
        change.to === "lg"
    ),
    "multi-line props report the line of the value"
  )

  const followUps = preview.followUps.map((item) => `${item.file}:${item.line} ${item.reason}`)
  for (const expected of [
    /^src\/app\/buttons\.tsx:11 buttonVariants\(\) size is not a plain property/,
    /^src\/app\/buttons\.tsx:12 buttonVariants\(\) gets its options from a variable/,
    /^src\/app\/buttons\.tsx:31 <Button> size is not a string literal/,
    /^src\/app\/buttons\.tsx:32 <Button> size is not a string literal/,
    /^src\/app\/buttons\.tsx:33 <Button> spreads props that set size/,
    /^src\/app\/other\.tsx:6 uses --bh-button-sm-height; rename it to --bh-button-md-height/,
    /^tests\/button\.spec\.ts:2 data-size "sm"/,
    /^src\/app\/extra\.css:1 data-size "lg"/,
    /^src\/components\/ui\/button\.tsx:3 is still the old-scale component; run `banhaten update`/,
  ]) {
    assert.ok(
      followUps.some((item) => expected.test(item)),
      `missing follow-up ${expected}\n${followUps.join("\n")}`
    )
  }
  assert.equal(followUps.length, 10, followUps.join("\n"))

  const text = await runCliFrom(root, "migrate", "sizes")
  assert.match(text.stdout, /^Dry run: Migrated control sizes to the shared scale/)
  assert.match(text.stdout, /- would update src\/app\/buttons\.tsx \(16 changes\)/)
  assert.match(text.stdout, / {4}15: Button size "xs" -> "sm"/)
  assert.match(text.stdout, /--bh-input-comfortable-height -> --bh-input-lg-height/)
  assert.match(text.stdout, /\nManual follow-ups:\n/)
  assert.match(text.stdout, /Re-run with --write to apply these changes\./)
  assert.deepEqual(await snapshotDirectory(root), beforeDryRun)

  // --write applies exactly the planned changes.
  const applied = await migrateJson(root, "--write")
  assert.equal(applied.dryRun, false)
  assert.equal(applied.changes.length, preview.changes.length)
  for (const [file, , after] of SOURCE_FIXTURES) {
    assert.equal(await readText(root, file), after, `${file} after --write`)
  }
  for (const [file, content] of UNTOUCHED_FIXTURES) {
    assert.equal(await readText(root, file), content, `${file} must not change`)
  }
  assert.equal(
    await readText(root, cssPath),
    initialCss + CSS_OVERRIDES_AFTER,
    "only overrides outside the managed token block change"
  )

  const receipt = JSON.parse(await readText(root, ".banhaten/installed.json"))
  assert.deepEqual(receipt.migrations, { sizes: { registryVersion: packageVersion } })

  // Idempotent: a second run, previewed or written, changes nothing.
  const afterWrite = await snapshotDirectory(root)
  for (const args of [[], ["--write"]]) {
    const again = await migrateJson(root, ...args)
    assert.equal(again.status, "already-applied")
    assert.deepEqual(again.changes, [])
    assert.deepEqual(again.writes, [])
    assert.deepEqual(again.followUps, [])
    assert.deepEqual(await snapshotDirectory(root), afterWrite)
  }

  // Later installs keep the migration record.
  await runCliFrom(root, "add", "badge")
  const afterAdd = JSON.parse(await readText(root, ".banhaten/installed.json"))
  assert.ok(afterAdd.components.badge, "badge was installed")
  assert.deepEqual(afterAdd.migrations, { sizes: { registryVersion: packageVersion } })
  assert.equal((await migrateJson(root)).status, "already-applied")
}

async function testHandMigratedProject() {
  const root = await createProject("hand")
  await writeFixtures(root, [
    [
      "src/app/app.tsx",
      `import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export function App() {
  return (
    <>
      <Button size="md">Save</Button>
      <Button size="lg">Next</Button>
      <Input size="md" />
    </>
  )
}
`,
    ],
  ])

  const before = await snapshotDirectory(root)
  for (const args of [[], ["--write"]]) {
    const result = await migrateJson(root, ...args)
    assert.equal(result.status, "already-on-new-scale")
    assert.deepEqual(result.changes, [])
    assert.deepEqual(result.writes, [])
    assert.match(result.notes[0], /src\/app\/app\.tsx:7 <Button> size "md"/)
    assert.deepEqual(await snapshotDirectory(root), before)
  }
}

async function testMixedProject() {
  const root = await createProject("mixed")
  await writeFixtures(root, [
    [
      "src/app/app.tsx",
      `import { Button } from "@/components/ui/button"

export const old = <Button size="xs">Old</Button>
export const next = <Button size="2xl">New</Button>
`,
    ],
  ])

  const before = await snapshotDirectory(root)
  const failure = await runCliFailureFrom(root, "migrate", "sizes", "--write")
  assert.match(failure.stderr, /mixes old and new size names/)
  assert.match(failure.stderr, /Old-scale names: src\/app\/app\.tsx:3 <Button> size "xs"/)
  assert.match(failure.stderr, /New-scale names: src\/app\/app\.tsx:4 <Button> size "2xl"/)
  assert.deepEqual(await snapshotDirectory(root), before)
}

async function testProjectWithoutReceipt() {
  const root = await createProject("no-receipt", { init: false })
  await writeFixtures(root, [
    [
      "src/app/app.tsx",
      `import { Button } from "@/components/ui/button"

export const action = <Button size="sm">Save</Button>
`,
    ],
  ])

  const result = await migrateJson(root, "--write")
  assert.equal(result.status, "migrate")
  assert.deepEqual(
    result.writes.map((write) => `${write.status} ${write.file}`),
    ["updated src/app/app.tsx"]
  )
  assert.match(result.notes[0], /no \.banhaten\/installed\.json found/)
  assert.match(await readText(root, "src/app/app.tsx"), /<Button size="md">Save<\/Button>/)
}
