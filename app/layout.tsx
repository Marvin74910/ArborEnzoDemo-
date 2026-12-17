import type { Metadata, Viewport } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { SITE_URL, company } from "@/lib/site";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  weight: ["600", "700", "800"],
  display: "swap",
});

const title = "Paysagiste & Élagueur à Ruffieux (73) | ARBORENZO – Crédit d'impôt 50 %";
const description =
  "ARBORENZO, paysagiste et élagueur à Ruffieux : élagage, abattage, entretien de jardin, taille de haies en Chautagne, Aix-les-Bains et autour du Lac du Bourget. 18 ans d'expérience, 5,0/5 sur Google, crédit d'impôt 50 %. Devis gratuit.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: title, template: "%s | ARBORENZO" },
  description,
  keywords: [
    "paysagiste Ruffieux",
    "élagage Ruffieux",
    "élagueur Savoie",
    "abattage arbre Aix-les-Bains",
    "entretien jardin Chautagne",
    "paysagiste Lac du Bourget",
    "taille de haies Savoie",
    "élagage Seyssel",
    "paysagiste Culoz",
    "crédit d'impôt jardinage 50%",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: SITE_URL,
    siteName: "ARBORENZO",
    title,
    description,
    images: [{ url: "/og-image.jpg", width: 512, height: 512, alt: "Logo ARBORENZO – Espaces verts & élagage" }],
  },
  twitter: { card: "summary", title, description, images: ["/og-image.jpg"] },
  icons: { apple: "/apple-touch-icon.png" },
  formatDetection: { telephone: true, email: true, address: true },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#1B4332",
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": ["LocalBusiness", "HomeAndConstructionBusiness"],
  "@id": `${SITE_URL}/#business`,
  name: company.name,
  legalName: company.legalName,
  description,
  url: SITE_URL,
  logo: `${SITE_URL}/logo-arborenzo.png`,
  image: `${SITE_URL}/og-image.jpg`,
  telephone: company.phoneIntl,
  email: company.email,
  foundingDate: String(company.foundingYear),
  priceRange: "€€",
  address: {
    "@type": "PostalAddress",
    streetAddress: company.address.street,
    postalCode: company.address.postalCode,
    addressLocality: company.address.city,
    addressRegion: company.address.region,
    addressCountry: company.address.country,
  },
  geo: { "@type": "GeoCoordinates", latitude: company.geo.lat, longitude: company.geo.lng },
  areaServed: [
    "Ruffieux", "Chindrieux", "Serrières-en-Chautagne", "Culoz", "Seyssel",
    "Aix-les-Bains", "Le Bourget-du-Lac", "Valserhône", "Chautagne", "Savoie",
  ].map((name) => ({ "@type": "Place", name })),
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "07:30",
      closes: "18:30",
    },
  ],
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: company.rating.numeric,
    reviewCount: company.rating.count,
    bestRating: 5,
  },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Prestations paysagères et d'élagage",
    itemListElement: [
      "Élagage, abattage et démontage d'arbres",
      "Entretien des espaces verts",
      "Taille de haies, arbustes et arbres fruitiers",
      "Plantation",
      "Nettoyage d'allées et entretien de piscines",
    ].map((name) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name } })),
  },
  memberOf: { "@type": "Organization", name: "COOP PJS – Paysages & Jardin Services" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${inter.variable} ${jakarta.variable}`}>
      <body>
        <a
          href="#contenu"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2"
        >
          Aller au contenu
        </a>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
