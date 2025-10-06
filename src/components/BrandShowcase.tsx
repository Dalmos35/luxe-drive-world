import audiLogo from "@/assets/audi-logo.jpg";
import bmwLogo from "@/assets/bmw-logo.jpg";
import mercedesLogo from "@/assets/mercedes-logo.jpg";
import volvoLogo from "@/assets/volvo-logo.jpg";
import porscheLogo from "@/assets/porsche-logo.jpg";
import { Facebook } from "lucide-react";
import { Button } from "@/components/ui/button";

interface BrandShowcaseProps {
  language: string;
}

const BrandShowcase = ({ language }: BrandShowcaseProps) => {
  const translations = {
    hr: {
      title: "Premium Brendovi Koje Nudimo",
    },
    en: {
      title: "Premium Brands We Carry",
    },
    de: {
      title: "Premium-Marken, die wir führen",
    },
  };

  const t = translations[language as keyof typeof translations];

  const brands = [
    { name: "Audi", logo: audiLogo },
    { name: "BMW", logo: bmwLogo },
    { name: "Mercedes-Benz", logo: mercedesLogo },
    { name: "Volvo", logo: volvoLogo },
    { name: "Porsche", logo: porscheLogo },
  ];

  return (
    <section className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-foreground">
          {t.title}
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 max-w-6xl mx-auto">
          {brands.map((brand) => (
            <div
              key={brand.name}
              className="flex items-center justify-center p-8 bg-card rounded-lg hover:scale-105 transition-transform duration-300"
            >
              <img
                src={brand.logo}
                alt={brand.name}
                className="w-full h-20 object-contain opacity-80 hover:opacity-100 transition-opacity"
              />
            </div>
          ))}
        </div>
        
        <div className="flex items-center justify-center gap-4 mt-12">
          <Button
            variant="outline"
            size="lg"
            className="gap-2"
            onClick={() => window.open("https://www.facebook.com/permalink.php?story_fbid=pfbid0ksUVvxKfkuy4Hw8LWXhCawuYRg24nie42FFT8EUGPpBSpTK6opXdH3zMUxKHcRUPl&id=61581104423446", "_blank")}
          >
            <Facebook className="h-5 w-5" />
            Facebook
          </Button>
          <Button
            variant="outline"
            size="lg"
            onClick={() => window.open("https://www.njuskalo.hr", "_blank")}
          >
            Njuškalo
          </Button>
        </div>
      </div>
    </section>
  );
};

export default BrandShowcase;
