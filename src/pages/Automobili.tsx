import { useState } from "react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Calendar, Gauge, Fuel } from "lucide-react";
import car1 from "@/assets/car-1.jpg";
import car2 from "@/assets/car-2.jpg";
import car3 from "@/assets/car-3.jpg";
import porscheMacan from "@/assets/porsche-macan.jpg";

const Automobili = () => {
  const [language, setLanguage] = useState("hr");

  const translations = {
    hr: {
      title: "Premium Automobili",
      subtitle: "Ručno Odabrana Premium Vozila",
      year: "Godina",
      mileage: "Kilometraža",
      fuel: "Gorivo",
      contact: "Kontaktirajte Nas",
    },
    en: {
      title: "Premium Cars",
      subtitle: "Handpicked Premium Vehicles",
      year: "Year",
      mileage: "Mileage",
      fuel: "Fuel",
      contact: "Contact Us",
    },
    de: {
      title: "Premium Fahrzeuge",
      subtitle: "Handverlesene Premium-Fahrzeuge",
      year: "Jahr",
      mileage: "Kilometerstand",
      fuel: "Kraftstoff",
      contact: "Kontaktieren Sie uns",
    },
  };

  const t = translations[language as keyof typeof translations];

  const cars = [
    {
      id: 1,
      image: car1,
      brand: "Audi",
      model: "A6 Quattro",
      year: 2021,
      price: "€45,900",
      mileage: "28,000 km",
      fuel: language === "hr" ? "Dizel" : language === "en" ? "Diesel" : "Diesel",
    },
    {
      id: 2,
      image: car2,
      brand: "BMW",
      model: "5 Series",
      year: 2022,
      price: "€52,900",
      mileage: "18,000 km",
      fuel: language === "hr" ? "Benzin" : language === "en" ? "Petrol" : "Benzin",
    },
    {
      id: 3,
      image: car3,
      brand: "Mercedes-Benz",
      model: "E-Class",
      year: 2021,
      price: "€48,900",
      mileage: "32,000 km",
      fuel: language === "hr" ? "Hybrid" : "Hybrid",
    },
    {
      id: 4,
      image: porscheMacan,
      brand: "Porsche",
      model: "Macan",
      year: 2020,
      price: "-",
      mileage: "45,000 km",
      fuel: language === "hr" ? "Benzin" : language === "en" ? "Petrol" : "Benzin",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation language={language} onLanguageChange={setLanguage} />
      
      <main className="pt-32 pb-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">
              {t.title}
            </h1>
            <p className="text-xl text-muted-foreground">{t.subtitle}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {cars.map((car) => (
              <Card
                key={car.id}
                className="overflow-hidden hover:shadow-[var(--shadow-premium)] transition-all duration-300 group bg-card"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={car.image}
                    alt={`${car.brand} ${car.model}`}
                    className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <Badge className="absolute top-4 right-4 bg-accent text-accent-foreground">
                    U Dolasku
                  </Badge>
                </div>
                <CardContent className="p-6">
                  <h3 className="text-2xl font-bold mb-2 text-foreground">
                    {car.brand} {car.model}
                  </h3>
                  <p className="text-3xl font-bold text-accent mb-4">{car.price}</p>
                  <div className="space-y-2 text-sm text-muted-foreground">
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4" />
                      <span>
                        {t.year}: {car.year}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Gauge className="h-4 w-4" />
                      <span>
                        {t.mileage}: {car.mileage}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Fuel className="h-4 w-4" />
                      <span>
                        {t.fuel}: {car.fuel}
                      </span>
                    </div>
                  </div>
                </CardContent>
                <CardFooter className="p-6 pt-0">
                  <Button className="w-full bg-accent text-accent-foreground hover:bg-accent/90">
                    {t.contact}
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </main>

      <Footer language={language} />
    </div>
  );
};

export default Automobili;
