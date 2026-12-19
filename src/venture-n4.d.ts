// Tipos JSX del web component <venture-n4> (public/n4/venture-n4.js), usado en app/page.tsx.
import type { DetailedHTMLProps, HTMLAttributes } from "react";

declare module "react" {
  namespace JSX {
    interface IntrinsicElements {
      "venture-n4": DetailedHTMLProps<HTMLAttributes<HTMLElement>, HTMLElement> & { venture?: string };
    }
  }
}
