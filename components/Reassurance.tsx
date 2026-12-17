import { Award, BadgePercent, CalendarCheck, MapPin } from "lucide-react";

const items = [
  { icon: Award, title: "18 ans d'expérience", text: "Un savoir-faire d'arboriste confirmé" },
  { icon: BadgePercent, title: "Crédit d'impôt -50 %", text: "Adhérent COOP PJS" },
  { icon: CalendarCheck, title: "Devis gratuit sous 24 h", text: "Visite sur place offerte" },
  { icon: MapPin, title: "Savoie & Chautagne", text: "Lac du Bourget, Ain, Seyssel" },
];

export function Reassurance() {
  return (
    <section aria-label="Nos engagements" className="bg-forest">
      <div className="container-page grid grid-cols-2 gap-x-4 gap-y-7 py-9 lg:grid-cols-4 lg:py-10">
        {items.map(({ icon: Icon, title, text }) => (
          <div key={title} className="flex flex-col items-start gap-3 sm:flex-row sm:items-center">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/10 text-sage-light ring-1 ring-white/15">
              <Icon className="h-6 w-6" aria-hidden />
            </span>
            <div>
              <p className="font-display text-[15px] font-bold leading-snug text-white sm:text-base">{title}</p>
              <p className="mt-0.5 text-[13px] text-white/65">{text}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
