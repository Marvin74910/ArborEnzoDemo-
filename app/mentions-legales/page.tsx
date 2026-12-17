import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { company } from "@/lib/site";
import { Logo } from "@/components/Logo";

export const metadata: Metadata = {
  title: "Mentions légales",
  description: "Mentions légales et politique de confidentialité du site ARBORENZO, paysagiste à Ruffieux.",
  alternates: { canonical: "/mentions-legales" },
  robots: { index: false, follow: true },
};

export default function MentionsLegales() {
  return (
    <div className="min-h-screen">
      <header className="border-b border-forest/10 bg-cream">
        <div className="container-page flex h-20 items-center justify-between">
          <Link href="/" aria-label="Retour à l'accueil">
            <Logo />
          </Link>
          <Link href="/" className="btn-outline !py-2.5">
            <ArrowLeft className="h-4 w-4" aria-hidden /> Accueil
          </Link>
        </div>
      </header>
      <main className="container-page max-w-3xl py-16">
        <p className="rounded-2xl bg-gold/15 p-4 text-sm text-wood">
          Site de démonstration : les informations marquées « à compléter » doivent être renseignées avant la mise en
          ligne.
        </p>
        <h1 className="mt-8 text-4xl font-extrabold text-forest">Mentions légales</h1>
        <div className="mt-8 space-y-8 text-[15px] leading-relaxed text-ink/80 [&_h2]:mb-2 [&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-forest">
          <section>
            <h2>Éditeur du site</h2>
            <p>
              {company.legalName} – Société à responsabilité limitée au capital de [à compléter] €
              <br />
              Siège social : {company.address.street}, {company.address.postalCode} {company.address.city}
              <br />
              SIRET : [à compléter] – RCS Chambéry : [à compléter] – TVA intracommunautaire : [à compléter]
              <br />
              Téléphone : <a href={company.phoneHref} className="underline">{company.phone}</a> – E-mail :{" "}
              <a href={`mailto:${company.email}`} className="underline">{company.email}</a>
              <br />
              Directeur de la publication : [à compléter], gérant.
            </p>
          </section>
          <section>
            <h2>Hébergement</h2>
            <p>Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis – vercel.com</p>
          </section>
          <section>
            <h2>Propriété intellectuelle</h2>
            <p>
              Le logo, les textes et les éléments graphiques de ce site sont la propriété de {company.legalName}. Toute
              reproduction sans autorisation préalable est interdite.
            </p>
          </section>
          <section id="confidentialite">
            <h2>Données personnelles</h2>
            <p>
              Les informations transmises via le formulaire de devis (nom, téléphone, e-mail, commune, description du
              projet) sont utilisées uniquement pour répondre à votre demande et établir un devis. Elles ne sont ni
              vendues ni transmises à des tiers et sont conservées au maximum 3 ans après le dernier contact.
              Conformément au RGPD, vous disposez d&apos;un droit d&apos;accès, de rectification et de suppression de
              vos données en écrivant à {company.email}.
            </p>
          </section>
          <section>
            <h2>Crédit d&apos;impôt</h2>
            <p>
              Les informations relatives au crédit d&apos;impôt de 50 % sont fournies à titre indicatif, selon la
              législation en vigueur sur les services à la personne (article 199 sexdecies du Code général des impôts).
              L&apos;éligibilité de chaque prestation est précisée sur le devis.
            </p>
          </section>
        </div>
      </main>
    </div>
  );
}
