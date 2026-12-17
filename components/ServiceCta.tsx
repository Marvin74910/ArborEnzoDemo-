"use client";

import { ArrowRight } from "lucide-react";

export const SELECT_SERVICE_EVENT = "arborenzo:select-service";

/** Lien vers le formulaire qui pré-sélectionne la prestation correspondante. */
export function ServiceCta({ service, label }: { service: string; label: string }) {
  return (
    <a
      href="#contact"
      onClick={() => window.dispatchEvent(new CustomEvent(SELECT_SERVICE_EVENT, { detail: service }))}
      className="group inline-flex items-center gap-2 text-[15px] font-semibold text-forest"
    >
      <span className="underline decoration-sage/40 decoration-2 underline-offset-4 transition group-hover:decoration-sage">
        {label}
      </span>
      <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" aria-hidden />
    </a>
  );
}
