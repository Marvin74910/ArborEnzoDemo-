import { Camera, Fence, Flower2, TreeDeciduous, Trees } from "lucide-react";

const projects = [
  {
    icon: TreeDeciduous,
    title: "Démontage d'un arbre par rétention",
    place: "Jardin en bord de toiture · Chautagne",
    tone: "from-forest to-sage",
    big: true,
  },
  { icon: Fence, title: "Taille d'une haie de 40 m", place: "Lotissement · Aix-les-Bains", tone: "from-sage to-[#40916c]" },
  { icon: Trees, title: "Débroussaillage d'un talus", place: "Terrain en pente · Culoz", tone: "from-[#5c4a32] to-wood" },
  { icon: Flower2, title: "Entretien de jardin à l'année", place: "Maison familiale · Ruffieux", tone: "from-[#40916c] to-sage-light" },
];

export function Realisations() {
  return (
    <section id="realisations" className="py-20 sm:py-24">
      <div className="container-page">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <span className="eyebrow">Réalisations</span>
            <h2 className="section-title">Des chantiers soignés, du premier au dernier coup de râteau</h2>
          </div>
          <p className="max-w-sm text-[15px] text-ink/65">
            Chaque intervention se termine par un nettoyage complet : vous retrouvez votre jardin plus propre
            qu&apos;avant notre arrivée.
          </p>
        </div>

        <div className="mt-10 grid auto-rows-[200px] gap-4 sm:grid-cols-2 lg:auto-rows-[220px] lg:grid-cols-3">
          {projects.map(({ icon: Icon, title, place, tone, big }) => (
            <figure
              key={title}
              className={`group relative overflow-hidden rounded-3xl bg-gradient-to-br ${tone} shadow-soft ${
                big ? "sm:col-span-2 sm:row-span-2 lg:col-span-1" : ""
              }`}
            >
              <div aria-hidden className="bg-leaves absolute inset-0" />
              <Icon
                aria-hidden
                strokeWidth={1}
                className="absolute -right-6 -top-6 h-48 w-48 text-white/15 transition duration-500 group-hover:scale-110"
              />
              <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-black/20 px-3 py-1 text-xs font-medium text-white/90 backdrop-blur">
                <Camera className="h-3.5 w-3.5" aria-hidden /> Photo du chantier à intégrer
              </span>
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/45 to-transparent p-5 pt-12">
                <p className="font-display text-lg font-bold text-white">{title}</p>
                <p className="text-sm text-white/75">{place}</p>
              </figcaption>
            </figure>
          ))}
          <a
            href="#contact"
            className="flex flex-col items-start justify-end rounded-3xl border-2 border-dashed border-forest/20 bg-white p-6 transition hover:border-sage hover:bg-mint/30"
          >
            <p className="font-display text-lg font-bold text-forest">Votre jardin, prochain chantier ?</p>
            <p className="mt-1 text-sm text-ink/65">Visite et devis gratuits sous 24 h.</p>
            <span className="mt-4 text-sm font-semibold text-sage underline underline-offset-4">Demander un devis →</span>
          </a>
        </div>
      </div>
    </section>
  );
}
