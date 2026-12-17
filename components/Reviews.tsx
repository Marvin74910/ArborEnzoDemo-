import { ArrowUpRight, Quote } from "lucide-react";
import { company } from "@/lib/site";
import { Stars } from "./Hero";

// ⚠️ Démo : avis rédigés à titre d'illustration. À remplacer par de vrais avis Google
// (copiés avec l'accord des clients) avant la mise en ligne.
const reviews = [
  {
    name: "Sophie M.",
    city: "Chindrieux",
    service: "Abattage & évacuation",
    text: "Un grand épicéa menaçait notre toiture. Le gérant est passé voir le jour même, devis clair le lendemain. Démontage fait en cordes avec beaucoup de précaution, et le jardin a été laissé impeccable : on ne voit même plus qu'il y a eu un chantier.",
  },
  {
    name: "Jean-Pierre R.",
    city: "Aix-les-Bains",
    service: "Entretien à l'année",
    text: "Sérieux et ponctuel, ce qui devient rare. Il passe pour la tonte et la taille des haies sans qu'on ait besoin de relancer. Et avec le crédit d'impôt, le contrat d'entretien nous coûte vraiment moins cher que prévu.",
  },
  {
    name: "Laure & Thomas B.",
    city: "Serrières-en-Chautagne",
    service: "Taille & débroussaillage",
    text: "Terrain en pente envahi par les ronces et haie de lauriers à reprendre. Travail soigné, de bons conseils pour la suite, et tous les déchets verts ont été évacués. Très bon rapport qualité-prix, on recommande les yeux fermés.",
  },
];

export function Reviews() {
  return (
    <section id="avis" className="py-20 sm:py-24">
      <div className="container-page">
        <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
          <div className="max-w-2xl">
            <span className="eyebrow">Avis clients</span>
            <h2 className="section-title">Ils nous ont confié leur jardin</h2>
            <p className="mt-4 text-lg text-ink/70">
              Propreté du chantier, ponctualité, conseils : ce sont les mots qui reviennent le plus dans les avis.
            </p>
          </div>
          <div className="card flex items-center gap-5 p-5">
            <span className="font-display text-5xl font-extrabold text-forest">{company.rating.value}</span>
            <span>
              <Stars className="h-5 w-5" />
              <span className="mt-1 block text-sm text-ink/60">
                Note moyenne sur <strong className="text-ink">{company.rating.count} avis Google</strong>
              </span>
            </span>
          </div>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {reviews.map((r) => (
            <figure key={r.name} className="card relative flex flex-col p-6 sm:p-7">
              <Quote className="absolute right-6 top-6 h-8 w-8 text-mint" aria-hidden />
              <Stars />
              <blockquote className="mt-4 flex-1 text-[15px] leading-relaxed text-ink/80">« {r.text} »</blockquote>
              <figcaption className="mt-6 flex items-center gap-3 border-t border-forest/10 pt-5">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-forest font-display font-bold text-white">
                  {r.name.charAt(0)}
                </span>
                <span>
                  <span className="block font-semibold text-forest">{r.name}</span>
                  <span className="block text-xs text-ink/55">
                    {r.city} · {r.service}
                  </span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>

        <div className="mt-8 flex flex-col items-center gap-3 text-center">
          <a href={company.googleReviewsUrl} target="_blank" rel="noopener noreferrer" className="btn-outline">
            Voir tous les avis sur Google <ArrowUpRight className="h-4 w-4" aria-hidden />
          </a>
          <p className="text-xs text-ink/45">
            Maquette : témoignages d&apos;illustration, à remplacer par les avis Google authentiques avant publication.
          </p>
        </div>
      </div>
    </section>
  );
}
