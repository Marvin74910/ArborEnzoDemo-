"use client";

import { useEffect, useRef, useState } from "react";
import { CheckCircle2, CircleAlert, Clock, LoaderCircle, Mail, MapPin, Phone, Send } from "lucide-react";
import { company, serviceOptions } from "@/lib/site";
import { SELECT_SERVICE_EVENT } from "./ServiceCta";

type Fields = { nom: string; telephone: string; email: string; commune: string; prestation: string; message: string };
type Errors = Partial<Record<keyof Fields | "consent", string>>;

const empty: Fields = { nom: "", telephone: "", email: "", commune: "", prestation: "", message: "" };

function validate(v: Fields, consent: boolean): Errors {
  const e: Errors = {};
  if (v.nom.trim().length < 2) e.nom = "Merci d'indiquer votre nom.";
  const tel = v.telephone.replace(/[\s.\-()]/g, "");
  if (!/^(?:\+33|0033|0)[1-9]\d{8}$/.test(tel)) e.telephone = "Numéro invalide (ex. : 06 12 34 56 78).";
  if (v.email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim())) e.email = "Adresse e-mail invalide.";
  if (v.commune.trim().length < 2) e.commune = "Indiquez la commune du chantier.";
  if (!v.prestation) e.prestation = "Choisissez un type de prestation.";
  if (!consent) e.consent = "Votre accord est nécessaire pour être recontacté.";
  return e;
}

export function QuoteForm() {
  const [values, setValues] = useState<Fields>(empty);
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const formRef = useRef<HTMLFormElement>(null);

  // Pré-sélection depuis les cartes « Demander un devis pour ce service »
  useEffect(() => {
    const onSelect = (e: Event) => {
      const service = (e as CustomEvent<string>).detail;
      setValues((v) => ({ ...v, prestation: service }));
      setStatus("idle");
    };
    window.addEventListener(SELECT_SERVICE_EVENT, onSelect);
    return () => window.removeEventListener(SELECT_SERVICE_EVENT, onSelect);
  }, []);

  const set = (k: keyof Fields) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setValues((v) => ({ ...v, [k]: e.target.value }));
    if (errors[k]) setErrors((er) => ({ ...er, [k]: undefined }));
  };

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const errs = validate(values, consent);
    setErrors(errs);
    if (Object.keys(errs).length) {
      const first = Object.keys(errs)[0];
      formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    setStatus("sending");
    // Démo : aucun envoi réel. Brancher ici une route API (Resend, Formspree, etc.).
    await new Promise((r) => setTimeout(r, 900));
    setStatus("sent");
  }

  const errClass = (k: keyof Errors) => (errors[k] ? "!border-red-400 focus:!ring-red-200" : "");
  const err = (k: keyof Errors) =>
    errors[k] ? (
      <p id={`${k}-error`} role="alert" className="mt-1.5 flex items-center gap-1.5 text-sm text-red-600">
        <CircleAlert className="h-4 w-4" aria-hidden /> {errors[k]}
      </p>
    ) : null;
  const aria = (k: keyof Errors) => ({
    "aria-invalid": Boolean(errors[k]),
    "aria-describedby": errors[k] ? `${k}-error` : undefined,
  });

  return (
    <section id="contact" className="py-20 sm:py-24">
      <div className="container-page grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
        <div>
          <span className="eyebrow">Devis gratuit</span>
          <h2 className="section-title">Parlez-nous de votre jardin, on s&apos;occupe du reste</h2>
          <p className="mt-4 text-lg text-ink/70">
            Réponse sous 24 h, visite sur place offerte, devis détaillé sans engagement — avec le montant après
            crédit d&apos;impôt quand la prestation y est éligible.
          </p>

          <ul className="mt-8 grid gap-3">
            <li>
              <a href={company.phoneHref} className="card flex items-center gap-4 p-4 transition hover:shadow-lift">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-forest text-white">
                  <Phone className="h-5 w-5" aria-hidden />
                </span>
                <span>
                  <span className="block text-sm text-ink/60">Le plus rapide : appelez</span>
                  <span className="block font-display text-xl font-extrabold text-forest">{company.phone}</span>
                </span>
              </a>
            </li>
            <li>
              <a href={`mailto:${company.email}`} className="card flex items-center gap-4 p-4 transition hover:shadow-lift">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-mint text-forest">
                  <Mail className="h-5 w-5" aria-hidden />
                </span>
                <span>
                  <span className="block text-sm text-ink/60">Par e-mail</span>
                  <span className="block font-semibold text-forest">{company.email}</span>
                </span>
              </a>
            </li>
            <li className="flex items-start gap-4 px-4 pt-2 text-[15px] text-ink/70">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-sage" aria-hidden />
              {company.address.street}, {company.address.postalCode} {company.address.city}
            </li>
            <li className="flex items-start gap-4 px-4 text-[15px] text-ink/70">
              <Clock className="mt-0.5 h-5 w-5 shrink-0 text-sage" aria-hidden />
              Du lundi au vendredi, 7h30 – 18h30
            </li>
          </ul>
        </div>

        <div className="card p-6 sm:p-8">
          {status === "sent" ? (
            <div role="status" className="flex min-h-[420px] flex-col items-center justify-center text-center">
              <span className="flex h-16 w-16 items-center justify-center rounded-full bg-mint">
                <CheckCircle2 className="h-9 w-9 text-forest" aria-hidden />
              </span>
              <h3 className="mt-5 text-2xl font-extrabold text-forest">Merci {values.nom.split(" ")[0]}, demande bien reçue !</h3>
              <p className="mt-3 max-w-md text-ink/70">
                Nous vous rappelons sous 24 h au <strong>{values.telephone}</strong> pour convenir d&apos;une visite à{" "}
                {values.commune}. Pour une urgence (arbre dangereux), appelez directement le{" "}
                <a href={company.phoneHref} className="font-semibold text-forest underline">
                  {company.phone}
                </a>
                .
              </p>
              <button
                type="button"
                className="btn-outline mt-6"
                onClick={() => {
                  setValues(empty);
                  setConsent(false);
                  setStatus("idle");
                }}
              >
                Envoyer une autre demande
              </button>
            </div>
          ) : (
            <form ref={formRef} onSubmit={onSubmit} noValidate className="grid gap-5 sm:grid-cols-2">
              <h3 className="text-xl font-bold text-forest sm:col-span-2">Demande de devis gratuit</h3>
              <div>
                <label htmlFor="nom" className="text-sm font-semibold text-ink">
                  Nom et prénom <span className="text-red-500">*</span>
                </label>
                <input id="nom" name="nom" autoComplete="name" value={values.nom} onChange={set("nom")} className={`field ${errClass("nom")}`} placeholder="Marie Dupont" {...aria("nom")} />
                {err("nom")}
              </div>
              <div>
                <label htmlFor="telephone" className="text-sm font-semibold text-ink">
                  Téléphone <span className="text-red-500">*</span>
                </label>
                <input id="telephone" name="telephone" type="tel" inputMode="tel" autoComplete="tel" value={values.telephone} onChange={set("telephone")} className={`field ${errClass("telephone")}`} placeholder="06 12 34 56 78" {...aria("telephone")} />
                {err("telephone")}
              </div>
              <div>
                <label htmlFor="email" className="text-sm font-semibold text-ink">
                  E-mail <span className="font-normal text-ink/50">(facultatif)</span>
                </label>
                <input id="email" name="email" type="email" inputMode="email" autoComplete="email" value={values.email} onChange={set("email")} className={`field ${errClass("email")}`} placeholder="vous@exemple.fr" {...aria("email")} />
                {err("email")}
              </div>
              <div>
                <label htmlFor="commune" className="text-sm font-semibold text-ink">
                  Commune du chantier <span className="text-red-500">*</span>
                </label>
                <input id="commune" name="commune" autoComplete="address-level2" list="communes" value={values.commune} onChange={set("commune")} className={`field ${errClass("commune")}`} placeholder="Ruffieux, Aix-les-Bains…" {...aria("commune")} />
                <datalist id="communes">
                  {["Ruffieux", "Chindrieux", "Serrières-en-Chautagne", "Culoz", "Seyssel", "Aix-les-Bains", "Le Bourget-du-Lac", "Valserhône"].map((c) => (
                    <option key={c} value={c} />
                  ))}
                </datalist>
                {err("commune")}
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="prestation" className="text-sm font-semibold text-ink">
                  Type de prestation <span className="text-red-500">*</span>
                </label>
                <select id="prestation" name="prestation" value={values.prestation} onChange={set("prestation")} className={`field appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2220%22 height=%2220%22 fill=%22none%22 stroke=%22%231B4332%22 stroke-width=%222%22><path d=%22M5 8l5 5 5-5%22/></svg>')] bg-[length:20px] bg-[right_1rem_center] bg-no-repeat pr-12 ${errClass("prestation")}`} {...aria("prestation")}>
                  <option value="" disabled>
                    Choisir une prestation…
                  </option>
                  {serviceOptions.map((o) => (
                    <option key={o} value={o}>
                      {o}
                    </option>
                  ))}
                </select>
                {err("prestation")}
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="message" className="text-sm font-semibold text-ink">
                  Votre projet en quelques mots
                </label>
                <textarea id="message" name="message" rows={4} value={values.message} onChange={set("message")} className="field resize-y" placeholder="Ex. : haie de thuyas de 30 m à tailler, hauteur 2,5 m, accès par le portail…" />
              </div>
              <div className="sm:col-span-2">
                <label className="flex cursor-pointer items-start gap-3 text-sm text-ink/70">
                  <input
                    type="checkbox"
                    name="consent"
                    checked={consent}
                    onChange={(e) => {
                      setConsent(e.target.checked);
                      if (errors.consent) setErrors((er) => ({ ...er, consent: undefined }));
                    }}
                    className="mt-0.5 h-5 w-5 shrink-0 rounded accent-[#1B4332]"
                    {...aria("consent")}
                  />
                  J&apos;accepte que mes informations soient utilisées pour me recontacter au sujet de ma demande. Elles ne
                  sont jamais transmises à des tiers.
                </label>
                {err("consent")}
              </div>
              <div className="sm:col-span-2">
                <button type="submit" disabled={status === "sending"} className="btn-primary w-full !py-4 text-base disabled:opacity-70">
                  {status === "sending" ? (
                    <>
                      <LoaderCircle className="h-5 w-5 animate-spin" aria-hidden /> Envoi en cours…
                    </>
                  ) : (
                    <>
                      <Send className="h-5 w-5" aria-hidden /> Envoyer ma demande de devis
                    </>
                  )}
                </button>
                <p className="mt-3 text-center text-xs text-ink/50">Gratuit et sans engagement · Réponse sous 24 h ouvrées</p>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
