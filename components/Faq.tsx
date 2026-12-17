import { ChevronDown, Phone } from "lucide-react";
import { company } from "@/lib/site";

export const faqs = [
  {
    q: "Comment fonctionne le crédit d'impôt de 50 % ?",
    a: "ARBORENZO est adhérent de la COOP PJS (Paysages & Jardin Services). Les petits travaux de jardinage réalisés à votre domicile (tonte, taille de haies et d'arbustes, débroussaillage, ramassage des végétaux…) ouvrent droit à un crédit d'impôt de 50 % des sommes versées, dans la limite de 5 000 € de dépenses par an et par foyer. Vous recevez une attestation fiscale à joindre à votre déclaration de revenus. Que vous soyez imposable ou non, l'État vous rembourse la moitié : un entretien de 400 € vous revient donc à 200 €.",
  },
  {
    q: "Intervenez-vous pour l'abattage d'arbres dangereux ?",
    a: "Oui. Arbre penché, sec, malade, fragilisé après une tempête ou trop proche d'une maison, d'une ligne ou d'une route : nous intervenons en grimpe sur cordes et, si besoin, en démontage par rétention (les branches et morceaux de tronc sont descendus un à un, sans rien abîmer). En cas d'urgence, appelez directement au " +
      "06 34 62 37 05 pour une intervention rapide. À noter : l'abattage n'entre pas dans le crédit d'impôt.",
  },
  {
    q: "Évacuez-vous les déchets verts ?",
    a: "Oui, c'est compris dans nos prestations. Branches, tontes, feuilles et ronces sont ramassées, broyées si nécessaire puis évacuées vers une filière de valorisation. Sur demande, nous pouvons aussi vous laisser le bois coupé en bûches ou le broyat pour pailler vos massifs.",
  },
  {
    q: "Comment obtenir un devis ?",
    a: "Remplissez le formulaire ci-dessous ou appelez le 06 34 62 37 05. Nous vous recontactons sous 24 h (jours ouvrés) pour convenir d'une visite gratuite sur place. Vous recevez ensuite un devis détaillé, sans engagement, qui précise les prestations éligibles au crédit d'impôt.",
  },
  {
    q: "Proposez-vous des contrats d'entretien à l'année ?",
    a: "Oui. Nous établissons avec vous un calendrier de passages adapté à votre jardin (tonte, tailles, ramassage des feuilles à l'automne…). Vous n'avez plus à y penser, et le contrat est éligible au crédit d'impôt de 50 %.",
  },
  {
    q: "Êtes-vous assurés pour les travaux en hauteur ?",
    a: "Oui. ARBORENZO SARL est assurée en responsabilité civile professionnelle pour l'ensemble de ses activités, y compris l'élagage et l'abattage. L'attestation est fournie sur simple demande avec le devis.",
  },
];

export function Faq() {
  return (
    <section id="faq" className="bg-white py-20 sm:py-24">
      <div className="container-page grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <span className="eyebrow">Questions fréquentes</span>
          <h2 className="section-title">Tout ce qu&apos;il faut savoir avant de nous appeler</h2>
          <p className="mt-4 text-lg text-ink/70">Une autre question ? La réponse la plus rapide reste un coup de fil.</p>
          <a href={company.phoneHref} className="btn-primary mt-6">
            <Phone className="h-4 w-4" aria-hidden /> {company.phone}
          </a>
        </div>

        <div className="divide-y divide-forest/10 rounded-3xl border border-forest/10 bg-cream/60">
          {faqs.map((f, i) => (
            <details key={f.q} className="group px-5 sm:px-7" open={i === 0}>
              <summary className="flex cursor-pointer items-center justify-between gap-4 py-5 text-left">
                <h3 className="font-display text-base font-bold text-forest sm:text-lg">{f.q}</h3>
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white ring-1 ring-forest/10 transition group-open:rotate-180 group-open:bg-forest group-open:text-white">
                  <ChevronDown className="h-5 w-5" aria-hidden />
                </span>
              </summary>
              <p className="pb-6 text-[15px] leading-relaxed text-ink/75">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
