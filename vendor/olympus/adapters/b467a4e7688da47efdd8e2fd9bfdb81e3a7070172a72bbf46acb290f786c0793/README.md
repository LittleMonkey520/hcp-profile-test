# Olympus package compatibility adapter

This adapter lets the published `@olympus/*` packages coexist with the copied Olympus runtime in a Next.js 15 + React 19 + Tailwind 4 ODS+ project. It does not modify the package tarballs. Use it only with the package release recorded by its distribution manifest.

1. Copy this adapter directory into the project, install the four pinned tarballs and their peers, and preserve the package lockfile. For the tested package release, pin `react-resizable-panels` to `4.14.8`. Install `@radix-ui/react-portal` as a direct dependency at the single version resolved by the installed Radix components.
2. Add `node <adapter>/build-css.cjs . public/olympus-package-compat.css` to the project setup and rerun it whenever the packages or Tailwind change. The builder needs the project's `postcss` and `@tailwindcss/postcss`. It scans only the installed Olympus UI and chart packages. The existing Olympus runtime CSS supplies the six shared font families; do not import package global CSS into the host. Load `/olympus-package-compat.css` **after** the existing runtime stylesheet.
3. Wrap the existing Next config with `withOlympusPackageCompat` from `next.cjs`. The wrapper preserves the existing webpack hook and rejects conflicting aliases and conflicting portal versions in the supported Radix overlay packages. This adapter requires **Webpack**, including for development; Turbopack is not supported. Use the host's supported Webpack command when needed.
4. Wrap package components in `OlympusPackageBoundary` from `boundary.tsx`, passing `brand="zeta" | "athenaos"` and `theme="light" | "dark"` from the host's current state. Keep existing runtime components outside this boundary. The boundary routes Radix portals to itself; explicit portal containers supplied by a caller take precedence. Do not place the boundary inside a clipping or transformed container if an overlay must escape it.

The generated stylesheet uses CSS `@scope` and namespaced Tailwind properties and keyframes. Supported browsers must implement `@scope`. The adapter targets the tested package release and Next/Webpack setup; components that portal by mechanisms other than Radix, and project-specific global selectors, require separate verification. The source remains read-only in consuming projects; regenerate the stylesheet rather than editing it.

Example Next configuration after copying the adapter to `src/compat`:

```js
const { withOlympusPackageCompat } = require('./src/compat/next.cjs')
module.exports = withOlympusPackageCompat({ /* existing Next options */ })
```

```tsx
import { OlympusPackageBoundary } from '@/compat/boundary'

<OlympusPackageBoundary brand={brand} theme={theme}>
  <PackageComponents />
</OlympusPackageBoundary>
```
