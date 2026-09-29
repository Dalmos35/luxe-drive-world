import { useEffect } from "react";
import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import BrandShowcase from "@/components/BrandShowcase";
import About from "@/components/About";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import SEOHead from "@/components/SEOHead";

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "AutoDealer",
      "@id": "https://navimoto.lovable.app/#organization",
      name: "NaviMotion j.d.o.o.",
      alternateName: "NaviMoto",
      url: "https://navimoto.lovable.app",
      logo: "https://storage.googleapis.com/gpt-engineer-file-uploads/qjhfM9ZfwbdYgMqnbYWgxob9MZ93/social-images/social-1759738062135-logo.png",
      description: "Premium rabljena vozila Split - Mercedes-Benz, BMW, Audi, Porsche, Volvo. Otkup, prodaja i najam luksuznih automobila u Hrvatskoj.",
      telephone: ["+385915491899", "+385997568398"],
      email: "info@navimotion.hr",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Gajeva 20",
        addressLocality: "Split",
        postalCode: "21000",
        addressCountry: "HR",
        addressRegion: "Splitsko-dalmatinska"
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: 43.5081,
        longitude: 16.4402
      },
      areaServed: [
        { "@type": "City", name: "Split" },
        { "@type": "City", name: "Zagreb" },
        { "@type": "Country", name: "Hrvatska" }
      ],
      sameAs: [
        "https://www.facebook.com/profile.php?id=61581104423446",
        "https://www.instagram.com/navi.motion/",
        "https://www.njuskalo.hr/trgovina/st-karlo"
      ],
      openingHoursSpecification: {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "09:00",
        closes: "18:00"
      },
      priceRange: "€€€",
      currenciesAccepted: "EUR",
      paymentAccepted: "Cash, Bank Transfer"
    },
    {
      "@type": "WebSite",
      "@id": "https://navimoto.lovable.app/#website",
      url: "https://navimoto.lovable.app",
      name: "NaviMoto - Luksuzni Rabljeni Automobili Split",
      publisher: { "@id": "https://navimoto.lovable.app/#organization" },
      inLanguage: "hr"
    },
    {
      "@type": "WebPage",
      "@id": "https://navimoto.lovable.app/#webpage",
      url: "https://navimoto.lovable.app",
      name: "NaviMoto - Luksuzni Rabljeni Automobili Split | Otkup i Najam",
      isPartOf: { "@id": "https://navimoto.lovable.app/#website" },
      about: { "@id": "https://navimoto.lovable.app/#organization" },
      description: "NaviMoto - premium rabljena vozila Split. Mercedes, BMW, Audi, Porsche, Volvo. Otkup automobila, najam vozila, prodaja premium rabljenih automobila u Hrvatskoj.",
      inLanguage: "hr"
    }
  ]
};

const Index = () => {
  useEffect(() => {
    if (!window.location.hash) return;
    const t = setTimeout(() => document.querySelector(window.location.hash)?.scrollIntoView({ behavior: "smooth" }), 300);
    return () => clearTimeout(t);
  }, []);
  return (
    <div className="min-h-screen bg-background">
      <SEOHead
        title="NaviMoto - Luksuzni Rabljeni Automobili Split | Otkup i Najam Automobila"
        description="NaviMoto - premium rabljena vozila Split. Mercedes-Benz, BMW, Audi, Porsche, Volvo. Otkup automobila, najam vozila, prodaja luksuznih rabljenih automobila u Hrvatskoj. Garancija kvalitete."
        canonical="https://navimoto.lovable.app/"
        jsonLd={jsonLd}
      />
      <Navigation />
      <Hero language="hr" />
      <BrandShowcase language="hr" />
      <About language="hr" />
      <Contact language="hr" />
      <Footer language="hr" />
    </div>
  );
};

export default Index;
