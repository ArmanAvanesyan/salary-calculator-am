import { calculateSalary, formatAmd } from "@salary/core";
import type { CalculationRequest, PensionParticipation } from "@salary/core";
import express from "express";
import { readFileSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const PORT = 4176;

const pkgRoot = resolve(__dirname, "..");
const TEMPLATE = readFileSync(resolve(pkgRoot, "src/template.html"), "utf-8");
const clientDir = resolve(pkgRoot, "dist/client");

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function renderPage(req: express.Request): string {
  const direction = req.query["direction"] === "net_to_gross" ? "net_to_gross" : "gross_to_net";
  const salaryRaw = parseFloat(String(req.query["salary"] ?? "300000"));
  const salary = isNaN(salaryRaw) || salaryRaw < 0 ? 300_000 : salaryRaw;
  const pension = (["mandatory", "voluntary", "none"].includes(String(req.query["pension"]))
    ? req.query["pension"]
    : "mandatory") as PensionParticipation;
  const it = req.query["it"] === "1";

  const now = new Date();
  const config: CalculationRequest = {
    calculation_direction: direction,
    ...(direction === "gross_to_net" ? { gross_salary: salary } : { net_salary: salary }),
    pension_participation: pension,
    r_and_d_incentive: it,
    month: now.getMonth() + 1,
    year: now.getFullYear(),
  };

  const result = calculateSalary(config);

  const totalValue =
    direction === "gross_to_net" ? result.net_salary : result.gross_total;
  const kicker =
    direction === "gross_to_net" ? "Net salary" : "Required gross salary";

  const rows = result.deductions
    .map(
      (d) =>
        `<tr><td>${escapeHtml(d.label)}</td><td>${escapeHtml(formatAmd(d.amount, "en"))}</td></tr>`,
    )
    .join("\n              ");

  return TEMPLATE.replace("{{SELECTED_GROSS}}", direction === "gross_to_net" ? "selected" : "")
    .replace("{{SELECTED_NET}}", direction === "net_to_gross" ? "selected" : "")
    .replace("{{SALARY_LABEL}}", direction === "gross_to_net" ? "Gross salary (AMD)" : "Net salary (AMD)")
    .replace("{{SALARY_VALUE}}", String(salary))
    .replace("{{SELECTED_MANDATORY}}", pension === "mandatory" ? "selected" : "")
    .replace("{{SELECTED_VOLUNTARY}}", pension === "voluntary" ? "selected" : "")
    .replace("{{SELECTED_NONE}}", pension === "none" ? "selected" : "")
    .replace("{{CHECKED_IT}}", it ? "checked" : "")
    .replace("{{RESULT_KICKER}}", escapeHtml(kicker))
    .replace("{{RESULT_TOTAL}}", escapeHtml(formatAmd(totalValue, "en")))
    .replace("{{RESULT_ROWS}}", rows)
    .replace("{{DATA_SALARY_CONFIG}}", escapeHtml(JSON.stringify(config)));
}

const app = express();

app.use(express.static(clientDir));

app.get("/", (req, res) => {
  try {
    res.setHeader("Content-Type", "text/html; charset=utf-8");
    res.send(renderPage(req));
  } catch (err) {
    console.error(err);
    res.status(500).send("Server error — see console.");
  }
});

app.listen(PORT, "127.0.0.1", () => {
  console.log(`demo-ssr listening on http://127.0.0.1:${PORT}`);
});
