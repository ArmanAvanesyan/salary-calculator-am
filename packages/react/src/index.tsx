/// <reference path="./jsx-intrinsics.d.ts" />

import "@salary/web-component";

import type { CalculationRequest, CalculationResult } from "@salary/core";
import { useEffect, useRef } from "react";

type SalaryCalcEl = HTMLElement & {
  config: CalculationRequest | null;
  locale: string;
};

export type SalaryCalculatorProps = {
  config: CalculationRequest;
  locale?: string;
  onCalculated?: (result: CalculationResult) => void;
  className?: string;
};

/**
 * Thin React adapter: sets `config` / `locale` on `<salary-calculator>` and forwards `salary-calculated`.
 * All payroll logic stays in `@salary/core` via the web component.
 */
export function SalaryCalculator({
  config,
  locale,
  onCalculated,
  className
}: SalaryCalculatorProps) {
  const ref = useRef<SalaryCalcEl | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.config = config;
    if (locale !== undefined) {
      el.locale = locale;
    }
  }, [config, locale]);

  useEffect(() => {
    const el = ref.current;
    if (!el || !onCalculated) return;
    const handler = (e: Event) => {
      onCalculated((e as CustomEvent<CalculationResult>).detail);
    };
    el.addEventListener("salary-calculated", handler);
    return () => el.removeEventListener("salary-calculated", handler);
  }, [onCalculated]);

  return <salary-calculator ref={ref} className={className} />;
}
