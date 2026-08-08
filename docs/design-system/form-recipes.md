# Form Recipes

## Labeled field with validation

Compose `Field`, `FieldLabel`, `FieldControl`, `FieldDescription`, and `FieldError`. Associate the input with its label, keep help text stable, and announce errors only when validation has run.

```tsx
<Field invalid={Boolean(error)}>
  <FieldLabel htmlFor="email">Email</FieldLabel>
  <FieldControl>
    <Input id="email" state={error ? "error" : "default"} />
  </FieldControl>
  <FieldDescription>Use your work email.</FieldDescription>
  {error ? <FieldError>{error}</FieldError> : null}
</Field>
```

## Selection and dates

Use `Select` for a bounded option set, `Autocomplete` for searchable options, and `DatePicker`/`DateRangePicker` for calendar input. Controlled values are preferred when validation, persistence, or URL state owns the result.

Do not emulate a date field with `Input`, a typed `@`, or a generic trailing icon. The Date Picker owns the calendar affordance, keyboard behavior, formatted value, and the same semantic density contract as the surrounding controls.

## Golden recipe: collection filter bar

Use the complete [`CollectionFilterBarDemo`](../../registry/examples/collection-filter-bar-demo.tsx) recipe for collection and search screens. It establishes the approved composition:

- `ToolbarSearch` is full width and uses `shortcutKeys={["Mod", "F"]}` so Command and Control resolve by platform.
- `DatePicker` owns the From and To fields.
- `Select` owns Type and Order; `ToolbarSelect` is only a trigger-shaped primitive and is not a complete menu.
- Every control declares `density="default"`; responsive width classes do not replace component height, padding, radius, or typography.
- The Reset action uses the same density and resets all composed controls.

```tsx
<form aria-label="Collection filters" data-recipe="collection-filter-bar">
  <ToolbarSearch
    aria-label="Search bookmarks"
    density="default"
    shortcutKeys={["Mod", "F"]}
    width="full"
  />
  <div className="flex flex-wrap items-end gap-3">
    <DatePicker density="default" triggerProps={{ "aria-label": "From" }} />
    <DatePicker density="default" triggerProps={{ "aria-label": "To" }} />
    <Select density="default" value="Everything">{/* items */}</Select>
    <Select density="default" value="Recently bookmarked">{/* items */}</Select>
    <ToolbarButton density="default" type="reset" variant="link">Reset</ToolbarButton>
  </div>
</form>
```

## Golden recipe: results toolbar

Use the complete [`ResultsToolbarDemo`](../../registry/examples/results-toolbar-demo.tsx) recipe for result counts, layout selection, and batch actions. `SegmentedControl` is the approved content-width primitive for small mutually exclusive values such as cards per row.

```tsx
<Toolbar aria-label="Bookmark results" layout="split" wrap>
  <ToolbarText density="default"><strong>5,371</strong>&nbsp;bookmarks</ToolbarText>
  <ToolbarSection align="end" wrap>
    <SegmentedControl aria-label="Cards per row" defaultValue="4" density="default">
      <SegmentedControlLabel>Cards / row</SegmentedControlLabel>
      {[3, 4, 5, 6].map((count) => (
        <SegmentedControlItem key={count} value={String(count)}>{count}</SegmentedControlItem>
      ))}
    </SegmentedControl>
    <ToolbarButton density="default" variant="outline">Select</ToolbarButton>
  </ToolbarSection>
</Toolbar>
```

## RTL forms

Set direction at the form or application boundary. Labels and helper text use logical alignment; OTP, calendar, pagination, and selection keyboard movement resolve the inherited direction. Localize labels, placeholders, validation messages, date formatting, and number formatting in the product layer.
