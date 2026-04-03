# `@salary/ssr-enhancer`

Progressive enhancement for pages that **server-render** salary numbers with `@salary/core` and want the interactive `<salary-calculator>` after JavaScript loads.

## Usage

1. Server HTML includes a **static** result block (works without JS), e.g. `#ssr-result`.
2. A **hidden** block contains `<salary-calculator>` with `data-salary-config` set to a JSON string of a valid `CalculationRequest` (same shape as the `config` attribute on the custom element). Optionally set `data-salary-locale` (`en` or `hy-AM`).
3. Load the built script and call `enhanceSalaryWidget()` (or use the demo-ssr bundle pattern).

```html
<div id="ssr-result">… server-rendered totals …</div>
<div id="wc-container" style="display: none">
  <salary-calculator
    data-salary-config='{"calculation_direction":"gross_to_net","gross_salary":300000,"pension_participation":"mandatory","month":1,"year":2026}'
    data-salary-locale="en"
  ></salary-calculator>
</div>
<script type="module">
  import { enhanceSalaryWidget } from "@salary/ssr-enhancer";
  await enhanceSalaryWidget();
</script>
```

## API

`enhanceSalaryWidget(options?)` is `async` and waits for `customElements.whenDefined("salary-calculator")`, then:

- Parses `data-salary-config` / `data-salary-locale` onto the element.
- Sets `#wc-container` to `display: block` and `#ssr-result` to `display: none` (selectors configurable via `options`).

## Selectors (optional)

| Option | Default |
|--------|---------|
| `root` | `document` |
| `staticFallbackSelector` | `#ssr-result` |
| `widgetContainerSelector` | `#wc-container` |
| `widgetSelector` | `salary-calculator` |

## Security

Treat `data-salary-config` like any embedded JSON: generate it only on the server from trusted inputs; do not reflect untrusted query strings into attributes without validation (use `@salary/core` validation on the server the same way you would for API requests).
