import type { DetailedHTMLProps, HTMLAttributes } from "react";

export {};

declare global {
  namespace JSX {
    interface IntrinsicElements {
      "salary-calculator": DetailedHTMLProps<HTMLAttributes<HTMLElement>, HTMLElement>;
    }
  }
}
