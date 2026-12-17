import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Reassurance } from "@/components/Reassurance";
import { Services } from "@/components/Services";
import { TaxCredit } from "@/components/TaxCredit";
import { Realisations } from "@/components/Realisations";
import { Zone } from "@/components/Zone";
import { Reviews } from "@/components/Reviews";
import { Faq, faqs } from "@/components/Faq";
import { QuoteForm } from "@/components/QuoteForm";
import { Footer } from "@/components/Footer";
import { MobileActionBar } from "@/components/MobileActionBar";

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export default function Home() {
  return (
    <>
      <Header />
      <main id="contenu">
        <Hero />
        <Reassurance />
        <Services />
        <TaxCredit />
        <Realisations />
        <Zone />
        <Reviews />
        <Faq />
        <QuoteForm />
      </main>
      <Footer />
      <MobileActionBar />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
    </>
  );
}
