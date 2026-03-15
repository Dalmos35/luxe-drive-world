import Navigation from "@/components/Navigation";
import Najam from "@/components/Najam";
import Footer from "@/components/Footer";
import SEOHead from "@/components/SEOHead";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "NaviMoto Najam Vozila Split",
  provider: {
    "@type": "AutoDealer",
    name: "NaviMotion j.d.o.o.",
    url: "https://navimoto.lovable.app"
  },
  areaServed: [
    { "@type": "City", name: "Split" },
    { "@type": "City", name: "Zagreb" }
  ],
  serviceType: "Najam vozila",
  description: "Najam premium automobila u Splitu i Zagrebu. Mercedes-Benz, BMW, Audi - dnevni, tjedni i mjesečni najam."
};

const NajamPage = () => {
  return (
    <div className="min-h-screen bg-background">
      <SEOHead
        title="Najam Automobila Split | NaviMoto Premium Rent-a-Car"
        description="Najam luksuznih automobila Split i Zagreb. Mercedes-Benz, BMW, Audi najam. Dnevni, tjedni i mjesečni najam premium vozila. Povoljne cijene, brza rezervacija."
        canonical="https://navimoto.lovable.app/najam"
        jsonLd={jsonLd}
      />
      <Navigation />
      <div className="pt-20">
        <Najam language="hr" />
      </div>
      <Footer language="hr" />
    </div>
  );
};

export default NajamPage;
