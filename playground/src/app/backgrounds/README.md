# Background scenarios

Each background implementation folder owns one `scenario.ts`. Keep its route
metadata, review gaps, `catalogOrder`, and lazy implementation loaders beside
the folder's `index.tsx`; do not add a second loader or metadata registry.

`catalog.generated.ts` is output-only. Regenerate it after adding, removing, or
reordering scenarios:

```sh
npm run prepare:background-catalog
```

Run `npm run test:backgrounds` to verify that the generated tuple is current,
every implementation has exactly one co-located scenario, orders are unique
and contiguous, and the background audit contracts still pass.
