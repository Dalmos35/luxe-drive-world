import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import heroImage from "@/assets/hero-car.jpg";

interface HeroProps {
  language: string;
}

const Hero = ({ language }: HeroProps) => {
  const navigate = useNavigate();
  
  const translations = {
    hr: {
      title: "Luksuzni Rabljeni Automobili",
      subtitle: "Doživite Luksuz po Najboljim Cijenama",
      description:
        "Otkrijte našu ekskluzivnu kolekciju rabljenih automobila Audi, BMW, Mercedes-Benz, Porsche i Volvo. Svaki automobil je pažljivo pregledan i dolazi s našom garancijom kvalitete.",
      cta: "Automobili",
    },
    en: {
      title: "Premium Used Cars",
      subtitle: "Experience Luxury at Unbeatable Prices",
      description:
        "Discover our exclusive collection of certified pre-owned Audi, BMW, Mercedes-Benz, Porsche, and Volvo vehicles. Every car is carefully inspected and comes with our quality guarantee.",
      cta: "View Inventory",
    },
    de: {
      title: "Premium Gebrauchtwagen",
      subtitle: "Erleben Sie Luxus zu unschlagbaren Preisen",
      description:
        "Entdecken Sie unsere exklusive Kollektion von zertifizierten Gebrauchtwagen von Audi, BMW, Mercedes-Benz, Porsche und Volvo. Jedes Fahrzeug wird sorgfältig geprüft und kommt mit unserer Qualitätsgarantie.",
      cta: "Inventar ansehen",
    },
  };

  const t = translations[language as keyof typeof translations];

  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20">
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: `url(${heroImage})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-transparent" />
      </div>

      <div className="container mx-auto px-4 z-10">
        <div className="max-w-2xl animate-fade-in">
          <h1 className="text-5xl md:text-7xl font-bold mb-4 text-foreground">
            {t.title}
          </h1>
          <p className="text-2xl md:text-3xl text-accent font-semibold mb-6">
            {t.subtitle}
          </p>
          <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
            {t.description}
          </p>
          <Button
            size="lg"
            className="bg-accent text-accent-foreground hover:bg-accent/90 gap-2 group"
            onClick={() => navigate("/automobili")}
          >
            {t.cta}
            <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
