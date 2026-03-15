import Navigation from "@/components/Navigation";
import Services from "@/components/Services";
import Footer from "@/components/Footer";
import SEOHead from "@/components/SEOHead";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "NaviMoto Usluge - Otkup i Prodaja Automobila",
  provider: {
    "@type": "AutoDealer",
    name: "NaviMotion j.d.o.o.",
    url: "https://navimoto.lovable.app"
  },
  areaServed: { "@type": "Country", name: "Hrvatska" },
  serviceType: ["Otkup automobila", "Prodaja rabljenih vozila", "Uvoz vozila iz EU"],
  description: "Profesionalne usluge otkupa, prodaje i uvoza premium rabljenih automobila u Hrvatskoj."
};

const Usluge = () => {
  return (
    <div className="min-h-screen bg-background">
      <SEOHead
        title="Usluge - Otkup Automobila Split | NaviMoto Prodaja i Uvoz Vozila"
        description="NaviMoto usluge: otkup automobila Split, prodaja premium rabljenih vozila, uvoz iz EU. Mercedes, BMW, Audi, Porsche. Najbolje cijene, garancija kvalitete."
        canonical="https://navimoto.lovable.app/usluge"
        jsonLd={jsonLd}
      />
      <Navigation />
      <div className="pt-20">
        <Services language="hr" />
      </div>
      <Footer language="hr" />
    </div>
  );
};

export default Usluge;
