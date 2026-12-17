import { MapPin, Navigation } from "lucide-react";
import { cities, company } from "@/lib/site";

// Positions schématiques (projection simple lat/lng) pour la carte illustrée
const pins = [
  { name: "Bellegarde", x: 180, y: 40 },
  { name: "Seyssel", x: 182, y: 170 },
  { name: "Serrières", x: 214, y: 238 },
  { name: "Culoz", x: 128, y: 268 },
  { name: "Chindrieux", x: 222, y: 304 },
  { name: "Aix-les-Bains", x: 282, y: 418 },
  { name: "Le Bourget-du-Lac", x: 214, y: 470 },
];

export function Zone() {
  return (
    <section id="zone" className="bg-sand/60 py-20 sm:py-24">
      <div className="container-page grid items-center gap-12 lg:grid-cols-2">
        <div>
          <span className="eyebrow">Zone d&apos;intervention</span>
          <h2 className="section-title">Paysagiste et élagueur en Chautagne, autour du Lac du Bourget et dans l&apos;Ain</h2>
          <p className="mt-4 text-lg leading-relaxed text-ink/70">
            Basés à <strong className="text-forest">Ruffieux (73310)</strong>, nous intervenons rapidement dans toute la
            Chautagne, sur les rives du Lac du Bourget jusqu&apos;à Aix-les-Bains, ainsi que vers Seyssel, Culoz et
            Bellegarde-sur-Valserhône. Particuliers, copropriétés et collectivités.
          </p>

          <ul className="mt-8 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {cities.map((c) => (
              <li key={c.name} className="flex items-center gap-3 rounded-2xl bg-white px-4 py-3 shadow-soft ring-1 ring-forest/5">
                <MapPin className="h-5 w-5 shrink-0 text-sage" aria-hidden />
                <span>
                  <span className="block font-semibold text-forest">
                    {c.name === "Ruffieux" ? "Paysagiste à Ruffieux" : c.name}
                  </span>
                  <span className="block text-xs text-ink/55">{c.note}</span>
                </span>
              </li>
            ))}
          </ul>
          <p className="mt-5 text-[15px] text-ink/65">
            Votre commune n&apos;apparaît pas ?{" "}
            <a href={company.phoneHref} className="font-semibold text-forest underline underline-offset-4">
              Appelez-nous
            </a>
            , nous nous déplaçons dans toute la Savoie du Nord.
          </p>
        </div>

        <figure className="card relative overflow-hidden p-4 sm:p-6">
          <svg viewBox="0 0 400 520" role="img" aria-labelledby="carte-titre" className="h-auto w-full">
            <title id="carte-titre">
              Carte schématique de la zone d&apos;intervention autour de Ruffieux et du Lac du Bourget
            </title>
            <defs>
              <radialGradient id="zoneGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#52b788" stopOpacity="0.35" />
                <stop offset="100%" stopColor="#52b788" stopOpacity="0" />
              </radialGradient>
            </defs>
            <rect width="400" height="520" rx="20" fill="#F8F9F5" />
            {/* Rhône */}
            <path
              d="M175 0 C 185 60, 170 110, 182 170 S 160 250, 150 300 S 120 380, 110 520"
              fill="none"
              stroke="#9fd3c7"
              strokeWidth="6"
              strokeLinecap="round"
            />
            {/* Lac du Bourget */}
            <path
              d="M214 322 C 236 330, 246 370, 244 410 C 242 450, 236 488, 222 498 C 206 490, 202 450, 204 410 C 206 370, 200 330, 214 322 Z"
              fill="#b7e0d6"
              stroke="#8ccbbb"
            />
            <text x="250" y="380" fontSize="11" fill="#2D6A4F" fontStyle="italic">Lac du Bourget</text>
            {/* Rayon d'intervention */}
            <circle cx="200" cy="272" r="210" fill="url(#zoneGlow)" />
            <circle cx="200" cy="272" r="150" fill="none" stroke="#2D6A4F" strokeOpacity="0.25" strokeDasharray="4 6" />
            {pins.map((p) => (
              <g key={p.name}>
                <circle cx={p.x} cy={p.y} r="5" fill="#2D6A4F" />
                <text x={p.x + 10} y={p.y + 4} fontSize="12" fontWeight="600" fill="#1C1917">
                  {p.name}
                </text>
              </g>
            ))}
            {/* Ruffieux */}
            <circle cx="200" cy="272" r="18" fill="#1B4332" fillOpacity="0.15" />
            <circle cx="200" cy="272" r="9" fill="#1B4332" stroke="#fff" strokeWidth="3" />
            <rect x="214" y="258" width="92" height="28" rx="14" fill="#1B4332" />
            <text x="260" y="277" fontSize="13" fontWeight="700" fill="#fff" textAnchor="middle">Ruffieux</text>
          </svg>
          <figcaption className="mt-3 flex items-center justify-between gap-3 text-sm text-ink/60">
            <span className="inline-flex items-center gap-1.5">
              <Navigation className="h-4 w-4 text-sage" aria-hidden /> {company.address.street}, {company.address.postalCode}{" "}
              {company.address.city}
            </span>
            <span className="hidden sm:inline">Carte schématique</span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
