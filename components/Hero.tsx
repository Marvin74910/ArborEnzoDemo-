import Image from "next/image";
import { ArrowRight, BadgePercent, CheckCircle2, Phone, Star } from "lucide-react";
import { company } from "@/lib/site";

export function Stars({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <span className="inline-flex" aria-hidden>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} className={`${className} fill-gold text-gold`} />
      ))}
    </span>
  );
}

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-40 -top-40 h-[520px] w-[520px] rounded-full bg-mint/60 blur-3xl"
      />
      <div className="container-page relative grid items-center gap-12 pb-16 pt-8 sm:pt-12 lg:grid-cols-[1.1fr_0.9fr] lg:pb-24 lg:pt-16">
        <div>
          <a
            href="#avis"
            className="inline-flex flex-wrap items-center gap-x-2 gap-y-1 rounded-full border border-gold/30 bg-white px-4 py-2 text-[13px] font-semibold text-ink shadow-soft sm:text-sm"
          >
            <Stars className="h-3.5 w-3.5" />
            <span>
              {company.rating.value}/5 sur Google ({company.rating.count} avis)
            </span>
            <span className="hidden text-ink/30 sm:inline">·</span>
            <span className="text-sage">{company.experienceYears} ans d&apos;expérience</span>
          </a>

          <h1 className="mt-6 text-[2.15rem] font-extrabold leading-[1.08] text-forest sm:text-5xl lg:text-[3.4rem]">
            Paysagiste &amp; Élagage à Ruffieux{" "}
            <span className="text-sage">et autour du Lac du Bourget</span>
          </h1>

          <p className="mt-5 max-w-xl text-[17px] leading-relaxed text-ink/75 sm:text-lg">
            Élagage, abattage, entretien de jardin et taille de haies en Chautagne et en Savoie.
            Un artisan joignable, qui se déplace vite, travaille proprement — et dont l&apos;entretien
            courant vous coûte <strong className="text-forest">2 fois moins cher grâce au crédit d&apos;impôt de 50 %</strong>.
          </p>

          <ul className="mt-6 grid gap-2.5 text-[15px] text-ink/80 sm:grid-cols-2">
            {[
              "Devis gratuit et détaillé sous 24 h",
              "Évacuation des déchets verts incluse",
              "Travail en hauteur sécurisé (cordes, rétention)",
              "Adhérent COOP PJS – attestation fiscale",
            ].map((t) => (
              <li key={t} className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-sage" aria-hidden />
                {t}
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href="#contact" className="btn-primary !px-7 !py-4 text-base">
              Demander un devis gratuit <ArrowRight className="h-5 w-5" aria-hidden />
            </a>
            <a href={company.phoneHref} className="btn-outline !px-7 !py-4 text-base">
              <Phone className="h-5 w-5" aria-hidden /> Appeler le {company.phone}
            </a>
          </div>
          <p className="mt-3 text-sm text-ink/55">Réponse rapide · Sans engagement · Ruffieux (73310)</p>
        </div>

        {/* Visuel */}
        <div className="relative mx-auto w-full max-w-md lg:max-w-none">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-gradient-to-br from-forest via-forest to-sage shadow-lift sm:aspect-square lg:aspect-[4/5]">
            <div aria-hidden className="bg-leaves absolute inset-0" />
            <div
              aria-hidden
              className="absolute -bottom-24 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-sage-light/25 blur-3xl"
            />
            <div className="absolute inset-0 flex items-center justify-center p-10">
              <Image
                src="/logo-arborenzo-white.png"
                alt="Arbre stylisé ARBORENZO avec un élagueur grimpeur"
                width={617}
                height={640}
                priority
                sizes="(max-width: 1024px) 80vw, 420px"
                className="h-auto w-full max-w-[340px] drop-shadow-[0_10px_30px_rgba(0,0,0,0.25)]"
              />
            </div>
          </div>

          {/* Carte flottante : avis */}
          <div className="absolute -left-3 top-6 flex items-center gap-3 rounded-2xl bg-white p-3 pr-4 shadow-lift sm:-left-8">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gold/15 font-display text-lg font-extrabold text-wood">
              5,0
            </span>
            <span className="leading-tight">
              <Stars className="h-3.5 w-3.5" />
              <span className="block text-xs font-medium text-ink/60">{company.rating.count} avis Google</span>
            </span>
          </div>

          {/* Carte flottante : crédit d'impôt */}
          <div className="absolute -right-2 bottom-8 flex items-center gap-3 rounded-2xl bg-white p-3 pr-4 shadow-lift sm:-right-6">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-mint text-forest">
              <BadgePercent className="h-5 w-5" aria-hidden />
            </span>
            <span className="leading-tight">
              <span className="block font-display text-sm font-extrabold text-forest">-50 % d&apos;impôt</span>
              <span className="block text-xs font-medium text-ink/60">sur l&apos;entretien du jardin</span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
