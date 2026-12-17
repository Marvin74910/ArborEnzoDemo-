// Données centralisées de l'entreprise : une seule source de vérité
// pour le contenu, le SEO et le balisage JSON-LD.

export const SITE_URL = "https://www.arborenzo.fr"; // à remplacer par le domaine définitif

export const company = {
  name: "ARBORENZO",
  legalName: "ARBORENZO SARL",
  tagline: "Espaces verts & élagage",
  phone: "06 34 62 37 05",
  phoneHref: "tel:0634623705",
  phoneIntl: "+33634623705",
  email: "arborenzo@gmail.com",
  address: {
    street: "301 Route de Montagnet",
    postalCode: "73310",
    city: "Ruffieux",
    region: "Savoie",
    country: "FR",
  },
  geo: { lat: 45.8497, lng: 5.8406 },
  foundingYear: 2021,
  experienceYears: 18,
  rating: { value: "5,0", numeric: 5, count: 25 },
  googleReviewsUrl:
    "https://www.google.com/search?q=ARBORENZO+Ruffieux+avis",
  hours: [
    { days: "Lundi – Vendredi", time: "7h30 – 18h30" },
    { days: "Samedi", time: "Sur rendez-vous" },
    { days: "Dimanche", time: "Fermé (urgences tempête : appelez)" },
  ],
};

export const navLinks = [
  { href: "#services", label: "Services" },
  { href: "#credit-impot", label: "Crédit d'impôt 50 %" },
  { href: "#realisations", label: "Réalisations" },
  { href: "#avis", label: "Avis" },
  { href: "#contact", label: "Contact" },
];

export const serviceOptions = [
  "Élagage / abattage / démontage",
  "Entretien de jardin (tonte, débroussaillage…)",
  "Taille de haies, arbustes ou fruitiers",
  "Plantation",
  "Nettoyage d'allées / terrasses",
  "Entretien de piscine",
  "Contrat d'entretien à l'année",
  "Autre demande / conseil",
];

export const cities = [
  { name: "Ruffieux", note: "Siège de l'entreprise" },
  { name: "Chindrieux", note: "Chautagne" },
  { name: "Serrières-en-Chautagne", note: "Chautagne" },
  { name: "Culoz", note: "Ain" },
  { name: "Seyssel", note: "Haute-Savoie / Ain" },
  { name: "Aix-les-Bains", note: "Lac du Bourget" },
  { name: "Le Bourget-du-Lac", note: "Lac du Bourget" },
  { name: "Bellegarde / Valserhône", note: "Ain" },
];
