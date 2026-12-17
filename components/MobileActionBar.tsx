import { FileText, Phone } from "lucide-react";
import { company } from "@/lib/site";

/** Barre d'action fixe sur mobile : appel en un geste + devis. */
export function MobileActionBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-forest/10 bg-white/95 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 shadow-[0_-8px_24px_-12px_rgb(27_67_50/0.3)] backdrop-blur lg:hidden">
      <div className="mx-auto grid max-w-md grid-cols-2 gap-2.5">
        <a href={company.phoneHref} className="btn-outline !py-3.5" aria-label={`Appeler le ${company.phone}`}>
          <Phone className="h-5 w-5" aria-hidden /> Appeler
        </a>
        <a href="#contact" className="btn-primary !py-3.5">
          <FileText className="h-5 w-5" aria-hidden /> Devis gratuit
        </a>
      </div>
    </div>
  );
}
