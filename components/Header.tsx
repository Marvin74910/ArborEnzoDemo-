"use client";

import { useEffect, useState } from "react";
import { Menu, Phone, X, ArrowRight } from "lucide-react";
import { company, navLinks } from "@/lib/site";
import { Logo } from "./Logo";

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled || open
          ? "border-b border-forest/10 bg-cream/90 shadow-[0_4px_20px_-12px_rgb(27_67_50/0.25)] backdrop-blur-lg"
          : "bg-cream"
      }`}
    >
      <div className="container-page flex h-[72px] items-center justify-between gap-4 sm:h-20">
        <a href="#top" aria-label="ARBORENZO – retour à l'accueil" onClick={() => setOpen(false)}>
          <Logo priority />
        </a>

        <nav aria-label="Navigation principale" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {navLinks.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="whitespace-nowrap rounded-full px-3 py-2 text-[15px] font-medium text-ink/80 transition hover:bg-mint/60 hover:text-forest"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={company.phoneHref}
            className="hidden items-center gap-2 whitespace-nowrap rounded-full px-3 py-2 text-[15px] font-semibold text-forest transition hover:bg-mint/60 md:inline-flex lg:hidden xl:inline-flex"
          >
            <Phone className="h-4 w-4" aria-hidden />
            {company.phone}
          </a>
          <a href="#contact" className="btn-primary hidden !py-2.5 sm:inline-flex">
            Devis gratuit
          </a>
          <a
            href={company.phoneHref}
            aria-label={`Appeler ARBORENZO au ${company.phone}`}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-forest text-white md:hidden"
          >
            <Phone className="h-5 w-5" aria-hidden />
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="menu-mobile"
            aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-forest/15 bg-white text-forest lg:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Menu mobile */}
      <div
        id="menu-mobile"
        className={`lg:hidden ${open ? "block" : "hidden"} h-[calc(100dvh-72px)] overflow-y-auto border-t border-forest/10 bg-cream`}
      >
        <nav aria-label="Navigation mobile" className="container-page py-6">
          <ul className="divide-y divide-forest/10">
            {navLinks.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-between py-4 font-display text-lg font-semibold text-forest"
                >
                  {l.label}
                  <ArrowRight className="h-5 w-5 text-sage" aria-hidden />
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-8 grid gap-3">
            <a href="#contact" onClick={() => setOpen(false)} className="btn-primary w-full !py-4">
              Demander un devis gratuit
            </a>
            <a href={company.phoneHref} className="btn-outline w-full !py-4">
              <Phone className="h-4 w-4" aria-hidden /> Appeler le {company.phone}
            </a>
          </div>
          <p className="mt-6 text-center text-sm text-ink/60">
            ⭐ {company.rating.value}/5 sur Google · {company.experienceYears} ans d&apos;expérience
          </p>
        </nav>
      </div>
    </header>
  );
}
