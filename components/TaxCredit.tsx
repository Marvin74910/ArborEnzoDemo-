"use client";

import { useState } from "react";
import { ArrowRight, BadgePercent, FileCheck2, Receipt, Wallet } from "lucide-react";

const fmt = (n: number) =>
  new Intl.NumberFormat("fr-FR", { style: "currency", currency: "EUR", maximumFractionDigits: 0 }).format(n);

const CEILING = 5000; // plafond annuel de dépenses pour les petits travaux de jardinage

const steps = [
  { icon: Receipt, title: "Vous réglez la prestation", text: "Tonte, taille de haies, débroussaillage, ramassage des végétaux…" },
  { icon: FileCheck2, title: "Vous recevez l'attestation", text: "Grâce à notre adhésion à la COOP PJS, l'attestation fiscale annuelle vous est fournie." },
  { icon: Wallet, title: "L'État vous rembourse 50 %", text: "Vous déclarez la somme : 50 % sont déduits de votre impôt, ou remboursés si vous n'êtes pas imposable." },
];

export function TaxCredit() {
  const [amount, setAmount] = useState(400);
  const eligible = Math.min(amount, CEILING);
  const credit = eligible / 2;
  const net = amount - credit;

  return (
    <section id="credit-impot" className="relative overflow-hidden bg-forest py-20 text-white sm:py-24">
      <div aria-hidden className="bg-leaves absolute inset-0" />
      <div aria-hidden className="absolute -left-32 top-1/3 h-96 w-96 rounded-full bg-sage/40 blur-3xl" />
      <div className="container-page relative grid gap-12 lg:grid-cols-2 lg:items-center">
        <div>
          <span className="eyebrow !text-sage-light">
            <BadgePercent className="h-4 w-4" aria-hidden /> Crédit d&apos;impôt · COOP PJS
          </span>
          <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">
            Votre entretien de jardin, <span className="text-gold">divisé par 2</span>
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-white/80">
            ARBORENZO est adhérent de la <strong className="text-white">COOP PJS (Paysages &amp; Jardin Services)</strong>.
            Les petits travaux de jardinage chez les particuliers relèvent des services à la personne :
            vous bénéficiez d&apos;un <strong className="text-white">crédit d&apos;impôt de 50 %</strong> sur les sommes
            versées.
          </p>

          <ol className="mt-8 grid gap-5">
            {steps.map(({ icon: Icon, title, text }, i) => (
              <li key={title} className="flex gap-4">
                <span className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white/10 ring-1 ring-white/15">
                  <Icon className="h-5 w-5 text-sage-light" aria-hidden />
                  <span className="absolute -right-1.5 -top-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-gold text-[11px] font-bold text-forest-950">
                    {i + 1}
                  </span>
                </span>
                <div>
                  <p className="font-display font-bold">{title}</p>
                  <p className="mt-0.5 text-[15px] text-white/70">{text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        {/* Simulateur */}
        <div className="rounded-[2rem] bg-white p-6 text-ink shadow-lift sm:p-8">
          <p className="font-display text-lg font-bold text-forest">Simulez votre économie</p>
          <p className="mt-1 text-sm text-ink/60">Montant de vos prestations d&apos;entretien sur l&apos;année</p>

          <div className="mt-6 flex items-end justify-between gap-4">
            <label htmlFor="montant" className="text-sm font-medium text-ink/70">
              Prestation facturée
            </label>
            <output htmlFor="montant" className="font-display text-3xl font-extrabold text-forest">
              {fmt(amount)}
            </output>
          </div>
          <input
            id="montant"
            type="range"
            min={100}
            max={3000}
            step={50}
            value={amount}
            onChange={(e) => setAmount(Number(e.target.value))}
            className="mt-3 w-full accent-[#1B4332]"
          />
          <div className="mt-1 flex justify-between text-xs text-ink/45">
            <span>100 €</span>
            <span>3 000 €</span>
          </div>

          <dl className="mt-6 grid grid-cols-2 gap-3">
            <div className="rounded-2xl bg-mint/60 p-4">
              <dt className="text-xs font-semibold uppercase tracking-wide text-sage">Crédit d&apos;impôt</dt>
              <dd className="mt-1 font-display text-2xl font-extrabold text-forest">- {fmt(credit)}</dd>
            </div>
            <div className="rounded-2xl bg-gold/15 p-4">
              <dt className="text-xs font-semibold uppercase tracking-wide text-wood">Coût réel pour vous</dt>
              <dd className="mt-1 font-display text-2xl font-extrabold text-forest">{fmt(net)}</dd>
            </div>
          </dl>

          <p className="mt-5 rounded-2xl border border-forest/10 bg-cream p-4 text-[15px] leading-relaxed">
            <strong className="text-forest">Exemple :</strong> un entretien de 400 € (tonte + taille de haies) vous
            revient à <strong className="text-forest">200 €</strong> après crédit d&apos;impôt.
          </p>

          <a href="#contact" className="btn-primary mt-6 w-full !py-4">
            Obtenir mon devis éligible <ArrowRight className="h-5 w-5" aria-hidden />
          </a>
          <p className="mt-4 text-xs leading-relaxed text-ink/50">
            Selon la réglementation en vigueur (art. 199 sexdecies du CGI) : plafond de 5 000 € de dépenses par an
            et par foyer pour le jardinage. Concerne l&apos;entretien courant au domicile ; l&apos;abattage et la
            création paysagère en sont exclus. Éligibilité précisée sur chaque devis.
          </p>
        </div>
      </div>
    </section>
  );
}
