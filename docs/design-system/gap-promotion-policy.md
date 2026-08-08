# Gap promotion policy

Every visual-QA background records missing components, assets, composition patterns, and tokens as structured gap metadata. The promotion report groups recurring needs across backgrounds and flags any normalized need seen in three or more distinct scenarios.

Run:

```sh
npm --prefix playground run report:gap-promotions
```

The generated [Gap Promotion Report](./gap-promotion-report.md) is checked during background tests. Common needs are classified automatically; add `promotionKey` to a gap when two differently worded gaps represent the same reusable need or when a heuristic would group unrelated needs.

A candidate does not automatically become a component. Promotion requires:

1. Evidence from at least three backgrounds.
2. A smallest-stable API and explicit fit/avoid guidance.
3. Semantic density, state, accessibility, and RTL contracts where applicable.
4. Migration of at least one real background away from its local fallback.
5. Behavior and visual tests before resolved gap metadata is removed.

The first application of this policy produced `SegmentedControl`, migrated the CRM Intelligence background to the shared primitive, and removed its former local segmented-control gap.
