import { createSalaryIframeParent } from "@salary/iframe-host";

const iframe = document.querySelector("#salary-frame");
if (!(iframe instanceof HTMLIFrameElement)) {
  throw new Error("#salary-frame missing");
}

const parentOrigin = window.location.origin;
iframe.src = `/iframe-child.html?parents=${encodeURIComponent(parentOrigin)}`;
const childOrigin = new URL(iframe.src, location.href).origin;

iframe.addEventListener(
  "load",
  () => {
    const bridge = createSalaryIframeParent({ iframe, childOrigin });
    bridge.setConfig({
      calculation_direction: "gross_to_net",
      gross_salary: 300000,
      birth_year: 1990,
      month: 1,
      year: 2026
    });
  },
  { once: true }
);
