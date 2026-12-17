import Link from "next/link";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { company, navLinks } from "@/lib/site";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="bg-forest-950 pb-28 pt-16 text-white/75 lg:pb-10">
      <div className="container-page grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Logo variant="light" />
          <p className="mt-5 text-sm leading-relaxed">
            Paysagiste et élagueur à Ruffieux depuis {company.foundingYear}, {company.experienceYears} ans de métier.
            Élagage, abattage, entretien de jardins et taille en Chautagne, autour du Lac du Bourget et dans l&apos;Ain.
          </p>
          <p className="mt-4 inline-flex rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-gold">
            Adhérent COOP PJS · Crédit d&apos;impôt 50 %
          </p>
        </div>

        <div>
          <h2 className="font-display text-sm font-bold uppercase tracking-widest text-white">Coordonnées</h2>
          <address className="mt-5 grid gap-3 text-sm not-italic">
            <span className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-sage-light" aria-hidden />
              <span>
                {company.legalName}
                <br />
                {company.address.street}
                <br />
                {company.address.postalCode} {company.address.city}
              </span>
            </span>
            <a href={company.phoneHref} className="flex items-center gap-3 hover:text-white">
              <Phone className="h-4 w-4 text-sage-light" aria-hidden /> {company.phone}
            </a>
            <a href={`mailto:${company.email}`} className="flex items-center gap-3 hover:text-white">
              <Mail className="h-4 w-4 text-sage-light" aria-hidden /> {company.email}
            </a>
          </address>
        </div>

        <div>
          <h2 className="font-display text-sm font-bold uppercase tracking-widest text-white">Horaires indicatifs</h2>
          <ul className="mt-5 grid gap-3 text-sm">
            {company.hours.map((h) => (
              <li key={h.days} className="flex items-start gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-sage-light" aria-hidden />
                <span>
                  <span className="block text-white">{h.days}</span>
                  {h.time}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="font-display text-sm font-bold uppercase tracking-widest text-white">Liens rapides</h2>
          <ul className="mt-5 grid gap-2.5 text-sm">
            {[...navLinks, { href: "#zone", label: "Zone d'intervention" }, { href: "#faq", label: "FAQ" }].map((l) => (
              <li key={l.href}>
                <a href={`/${l.href}`} className="hover:text-white">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="container-page mt-12 border-t border-white/10 pt-6 text-xs text-white/50">
        <div className="flex flex-col justify-between gap-3 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {company.legalName} – Paysagiste &amp; élagueur à Ruffieux (Savoie). Tous droits
            réservés.
          </p>
          <p className="flex gap-4">
            <Link href="/mentions-legales" className="hover:text-white">
              Mentions légales
            </Link>
            <Link href="/mentions-legales#confidentialite" className="hover:text-white">
              Confidentialité
            </Link>
          </p>
        </div>
        <p className="mt-3">Site de démonstration – maquette non contractuelle proposée à ARBORENZO.</p>
      </div>
    </footer>
  );
}
