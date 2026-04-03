# Embedding guide

**Status:** living — extended as packages ship; see [05-architecture.md](05-architecture.md) for roles and [08-design-system-hrm.md](08-design-system-hrm.md) for host UI styling.

## Where to look today

- **Shapes and responsibilities:** [05-architecture.md](05-architecture.md)
- **Security (iframe `sandbox`, postMessage, config):** [06-technical-decision-log.md](06-technical-decision-log.md) — Decision 9
- **Product behavior:** [04-product-spec.md](04-product-spec.md)
- **Host visual design (HRM):** [08-design-system-hrm.md](08-design-system-hrm.md) — Decision 11
- **Repository layout:** [project/repository-layout.md](project/repository-layout.md)

## 1. Web Component

- Load the bundle that registers `<salary-calculator>` (npm package `@salary/web-component` or your CDN build).
- Pass **`config`** as a JSON string attribute (or set the `config` property) and optional **`locale`** (`en`, `hy-AM`).
- Listen for **`salary-calculated`** for the full result object.
- **Theming:** customise appearance via **CSS custom properties** on the element (e.g. `--salary-font-family`, `--salary-color-text`). See the variable list in [08-design-system-hrm.md](08-design-system-hrm.md) and defaults in the web component source. Do not rely on piercing Shadow DOM for production theming.

```html
<script type="module" src="https://cdn.example.com/salary-widget.js"></script>
<salary-calculator
  locale="en"
  config='{"calculation_direction":"gross_to_net","gross_salary":300000,"birth_year":1990,"month":1,"year":2026}'
></salary-calculator>
```

Replace the script URL with your build or npm CDN path.

## 2. Iframe

- Use a **sandboxed** iframe per [Decision 9](06-technical-decision-log.md) (e.g. `allow-same-origin allow-scripts allow-forms`; drop tokens you do not need).
- Use **`@salary/iframe-host`**: `mountIframeChild` in the child document (with parent origin allowlist) and `createSalaryIframeParent` in the parent. Never use `postMessage` with target origin `*`.
- **Styling:** the child page may load **HRM global CSS** only if your security and bundle policy allows; otherwise pass theme hints and map to `--salary-*` on the widget.
- **Full-page chrome vs widget-only:** this repo’s [`apps/demo-iframe`](../../apps/demo-iframe) child uses the same **`@salary/demo-widget-chrome`** host UI as the other demos (larger bundle). For untrusted third-party embeds, a **widget-only** child (only `<salary-calculator>`) is still valid: keep the parent’s form outside the iframe or drive config via `postMessage`, and align appearance with `--salary-*` only.

## 3. React

**Recommended pattern** for internal / HR apps that already use the People Space stack:

1. Install **`hrm_ui_lib`** and **`@salary/react`** (and **`@salary/web-component`** as a transitive/runtime dependency of the wrapper).
2. Import HRM global styles **once** in your app entry (see upstream README), e.g. `import "hrm_ui_lib/assets/styles/styles.css"`.
3. Compose **`SalaryCalculator`** from `@salary/react` inside HRM layout and form components; drive `config` / `locale` props from your state. All payroll logic remains in core via the custom element.
4. Align the widget with the page by setting **`className`** on the wrapper if supported and by assigning **`--salary-*`** CSS variables on a parent or the host element as described in [08-design-system-hrm.md](08-design-system-hrm.md).

```tsx
import "hrm_ui_lib/assets/styles/styles.css";
import { SalaryCalculator } from "@salary/react";
// import layout/inputs from hrm_ui_lib per upstream paths
```

## 4. SSR / progressive enhancement

Use **`@salary/ssr-enhancer`** after server-rendering numbers with **`@salary/core`** (see [`packages/ssr-enhancer/README.md`](../../packages/ssr-enhancer/README.md)):

1. Emit HTML for a static fallback block (e.g. `#ssr-result`) so the page works without JS.
2. Include a hidden `<salary-calculator>` with **`data-salary-config`** set to a JSON string of a valid `CalculationRequest`, and optional **`data-salary-locale`**.
3. Bundle a small client entry that imports `enhanceSalaryWidget` from `@salary/ssr-enhancer` and calls it once (Vite or your bundler should resolve `@salary/web-component` into the same chunk). Reference implementation: [`apps/demo-ssr`](../../apps/demo-ssr) (`widget-page.css` + `ssr-client.js` served from `dist/client/`).

Apply HRM (or your design system) only on the **document shell** you control. Do not rely on piercing the widget’s Shadow DOM for production theming; use **`--salary-*`** on the host element instead.
