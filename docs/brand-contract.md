# Onasis visual contract

The only editable source is `src/brand/tokens.ts`. It contains no UI framework code.
Mobile imports `ONASIS_BRAND` and maps type roles to bundled Poppins faces.
The web uses the generated CSS artifact so adopting visual changes does not require
changing its pinned grammar contracts dependency.

Build and regenerate the web artifact from this repository:

```sh
npm run build
node scripts/export-brand-css.cjs ../onasis-english/src/styles/onasis-tokens.css
```

Commit the source and regenerated CSS together in their respective repositories.
Do not hand-edit the CSS values. Existing feedback colors remain product-specific.
Mobile gutters match the web's small-screen gutter; layout adapts to platform and
accessibility settings rather than fixing a device resolution.
