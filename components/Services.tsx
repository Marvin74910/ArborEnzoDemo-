import { Axe, Check, Leaf, Scissors, Waves } from "lucide-react";
import { serviceOptions } from "@/lib/site";
import { ServiceCta } from "./ServiceCta";

const services = [
  {
    id: "elagage",
    icon: Axe,
    title: "Élagage, abattage & démontage",
    intro:
      "Arbre trop haut, dangereux, malade ou trop proche de la maison ? Nous intervenons en grimpe sur cordes, même dans les jardins exigus.",
    points: [
      "Élagage raisonné et taille de sécurité",
      "Abattage direct ou démontage par rétention",
      "Arbres dangereux, après tempête ou en bord de toiture",
      "Broyage et évacuation du bois et des branches",
    ],
    option: serviceOptions[0],
    tag: "Travail en hauteur",
  },
  {
    id: "entretien",
    icon: Leaf,
    title: "Entretien de jardin",
    intro:
      "Un jardin net toute l'année sans y passer vos week-ends. Interventions ponctuelles ou contrat d'entretien à la saison.",
    points: [
      "Tonte de pelouse et finitions",
      "Débroussaillage de terrains et de talus",
      "Ramassage des feuilles et des végétaux",
      "Désherbage manuel des massifs",
    ],
    option: serviceOptions[1],
    tag: "Crédit d'impôt 50 %",
  },
  {
    id: "taille",
    icon: Scissors,
    title: "Taille & plantation",
    intro:
      "Une taille au bon moment, avec le bon geste : vos haies restent denses, vos arbustes fleurissent, vos fruitiers produisent.",
    points: [
      "Taille de haies (thuyas, lauriers, charmilles…)",
      "Taille d'arbustes et de rosiers",
      "Taille de formation et de fructification des fruitiers",
      "Plantation d'arbres, de haies et de massifs",
    ],
    option: serviceOptions[2],
    tag: "Crédit d'impôt 50 %",
  },
  {
    id: "exterieurs",
    icon: Waves,
    title: "Extérieurs & piscines",
    intro:
      "Les petits travaux qui changent tout autour de la maison, et un regard de professionnel pour faire les bons choix.",
    points: [
      "Nettoyage d'allées, de terrasses et de cours",
      "Entretien et protection du mobilier de jardin",
      "Entretien courant de piscines",
      "Conseils techniques : essences, arrosage, sécurité des arbres",
    ],
    option: serviceOptions[4],
    tag: "Services complémentaires",
  },
];

export function Services() {
  return (
    <section id="services" className="py-20 sm:py-24">
      <div className="container-page">
        <div className="max-w-2xl">
          <span className="eyebrow">Nos prestations</span>
          <h2 className="section-title">Élagage, entretien et taille : un seul interlocuteur pour tout votre extérieur</h2>
          <p className="mt-4 text-lg text-ink/70">
            Du simple coup de tondeuse au démontage d&apos;un arbre de 25 mètres, nous prenons en charge votre
            jardin de A à Z — chantier propre et déchets évacués.
          </p>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {services.map(({ id, icon: Icon, title, intro, points, option, tag }) => (
            <article
              key={id}
              id={`service-${id}`}
              className="card group flex flex-col p-6 transition duration-300 hover:-translate-y-1 hover:shadow-lift sm:p-8"
            >
              <div className="flex items-start justify-between gap-4">
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-mint text-forest transition group-hover:bg-forest group-hover:text-white">
                  <Icon className="h-7 w-7" aria-hidden />
                </span>
                <span className="rounded-full bg-cream px-3 py-1 text-xs font-semibold text-sage ring-1 ring-forest/10">
                  {tag}
                </span>
              </div>
              <h3 className="mt-5 text-xl font-bold text-forest sm:text-2xl">{title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-ink/70">{intro}</p>
              <ul className="mt-5 grid gap-2.5">
                {points.map((p) => (
                  <li key={p} className="flex items-start gap-2.5 text-[15px] text-ink/85">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-sage/10">
                      <Check className="h-3.5 w-3.5 text-sage" aria-hidden />
                    </span>
                    {p}
                  </li>
                ))}
              </ul>
              <div className="mt-auto pt-6">
                <div className="border-t border-forest/10 pt-5">
                  <ServiceCta service={option} label="Demander un devis pour ce service" />
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
