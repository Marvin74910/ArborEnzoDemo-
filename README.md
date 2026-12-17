# ARBORENZO — site vitrine (démo)

Site one-page mobile-first pour **ARBORENZO SARL**, paysagiste & élagueur à Ruffieux (Savoie).
Stack : **Next.js 16 (App Router) · React 19 · Tailwind CSS 4 · Lucide React** — 100 % statique, déployable sur Vercel en un clic.

## Démarrer

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

**Déployer** : importer le dépôt sur vercel.com → « Deploy » (aucune configuration nécessaire).

## Structure

| Fichier | Rôle |
|---|---|
| `lib/site.ts` | Coordonnées, note Google, horaires, communes — **source unique à modifier** |
| `app/layout.tsx` | Polices, balises `<meta>`, Open Graph, JSON-LD `LocalBusiness` |
| `app/page.tsx` | Assemblage des sections + JSON-LD `FAQPage` |
| `components/` | Header sticky, Hero, réassurance, services, crédit d'impôt (simulateur), réalisations, zone (carte SVG), avis, FAQ, formulaire, footer, barre d'action mobile |
| `app/mentions-legales` | Mentions légales / RGPD (champs « à compléter ») |
| `app/sitemap.ts`, `app/robots.ts` | SEO technique |
| `public/logo-arborenzo*.png` | Logo détouré (vert forêt / blanc) |

## À faire avant la mise en ligne

- [ ] Remplacer `SITE_URL` dans `lib/site.ts` par le domaine définitif.
- [ ] Remplacer les **3 avis d'illustration** (`components/Reviews.tsx`) par de vrais avis Google, et retirer la mention « maquette ».
- [ ] Remplacer les visuels « Photo du chantier à intégrer » (`components/Realisations.tsx`) par de vraies photos (`next/image`).
- [ ] Brancher l'envoi du formulaire (`components/QuoteForm.tsx`, fonction `onSubmit`) : route API + Resend, Formspree, etc.
- [ ] Compléter les mentions légales (SIRET, capital, RCS, directeur de publication).
- [ ] Faire valider par le gérant : horaires, assurance RC Pro (FAQ), périmètre exact du crédit d'impôt COOP PJS.
