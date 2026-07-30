# Bundle Builder

A Vite + React prototype of the supplied multi-step security-system bundle builder.

## Run locally

```bash
npm install
npm run dev
```

For a production check:

```bash
npm run build
```

## Notes

- Product and initial bundle data live in `src/data/products.json`.
- Quantities are variant-aware, and the review panel is derived from the same state as the product cards.
- **Save my system for later** persists the configuration to `localStorage`; it restores on the next visit.
- The supplied Figma source file was view-only, so the UI uses the editable copied file as visual reference and CSS-built product silhouettes rather than exportable Figma assets.
# Ecom_Expert_task
