import Image from "next/image";

export function Logo({ variant = "dark", priority = false }: { variant?: "dark" | "light"; priority?: boolean }) {
  const light = variant === "light";
  return (
    <span className="flex items-center gap-2.5">
      <Image
        src={light ? "/logo-arborenzo-white.png" : "/logo-arborenzo.png"}
        alt="Logo ARBORENZO – arboriste grimpeur dans un arbre"
        width={617}
        height={640}
        priority={priority}
        className="h-12 w-auto sm:h-14"
        sizes="56px"
      />
      <span className="flex flex-col leading-none">
        <span
          className={`font-display text-lg font-extrabold tracking-[0.14em] sm:text-xl ${
            light ? "text-white" : "text-forest"
          }`}
        >
          ARBOR<span className={light ? "text-sage-light" : "text-sage"}>’</span>ENZO
        </span>
        <span
          className={`mt-1 text-[11px] font-medium italic tracking-wide ${
            light ? "text-white/70" : "text-sage"
          }`}
        >
          Espaces verts &amp; élagage
        </span>
      </span>
    </span>
  );
}
