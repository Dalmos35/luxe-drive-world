import { useState } from "react";
import { Link } from "react-router-dom";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { Calendar, Gauge, Fuel, Facebook, Phone } from "lucide-react";
import car1 from "@/assets/car-1.jpg";
import car2 from "@/assets/car-2.jpg";
import porscheMacan from "@/assets/porsche-macan.jpg";
import mercedesFrontNew from "@/assets/mercedes-front-new.jpg";
import mercedesFrontNew2 from "@/assets/mercedes-front-new-2.jpg";
import mercedesRearNew from "@/assets/mercedes-rear-new.jpg";
import mercedesTrunkOpenNew from "@/assets/mercedes-trunk-open-new.jpg";
import mercedesDashboardNew from "@/assets/mercedes-dashboard-new.jpg";
import mercedesDisplay from "@/assets/mercedes-display.jpg";

const Automobili = () => {
  const [language, setLanguage] = useState("hr");
  const [galleryOpen, setGalleryOpen] = useState(false);

  const translations = {
    hr: {
      title: "Premium Automobili",
      intro: "U našoj ponudi pronaći ćete provjerena vozila",
      bullet1: "Vozila od prvog vlasnika",
      bullet2: "Jamstvo na povijest vozila i kilometražu",
      bullet3: "Jamstvo na 100% ispravnost pri preuzimanju",
      bullet4: "Mogućnost produljenja jamstva do 12 mjeseci",
      bullet5: "Gratis polica osiguranja za nove klijente",
      footer: "Tražite specifičan model? Javite nam se – možda je u dolasku ili vam ga možemo dovesti kroz naš paket usluga uvoza vozila po narudžbi.",
      year: "Godina",
      mileage: "Kilometraža",
      fuel: "Gorivo",
      contact: "Kontaktirajte Nas",
    },
    en: {
      title: "Premium Cars",
      intro: "In our offer you will find verified vehicles",
      bullet1: "First owner vehicles",
      bullet2: "Warranty on vehicle history and mileage",
      bullet3: "Warranty on 100% condition upon pickup",
      bullet4: "Possibility of extending warranty up to 12 months",
      bullet5: "Free insurance policy for new clients",
      footer: "Looking for a specific model? Contact us – it may be arriving or we can bring it through our custom vehicle import service package.",
      year: "Year",
      mileage: "Mileage",
      fuel: "Fuel",
      contact: "Contact Us",
    },
    de: {
      title: "Premium Fahrzeuge",
      intro: "In unserem Angebot finden Sie geprüfte Fahrzeuge",
      bullet1: "Fahrzeuge vom Erstbesitzer",
      bullet2: "Garantie auf Fahrzeuggeschichte und Kilometerstand",
      bullet3: "Garantie auf 100% Zustand bei Übernahme",
      bullet4: "Möglichkeit der Garantieverlängerung bis zu 12 Monate",
      bullet5: "Kostenlose Versicherungspolice für Neukunden",
      footer: "Suchen Sie ein bestimmtes Modell? Kontaktieren Sie uns – es könnte unterwegs sein oder wir können es durch unser individuelles Fahrzeugimport-Servicepaket besorgen.",
      year: "Jahr",
      mileage: "Kilometerstand",
      fuel: "Kraftstoff",
      contact: "Kontaktieren Sie uns",
    },
  };

  const t = translations[language as keyof typeof translations];

  const cars = [
    {
      id: 3,
      image: mercedesFrontNew,
      brand: "Mercedes-Benz",
      model: "GLC 300e",
      year: 2021,
      price: "€38,000",
      mileage: "102,920 km",
      fuel: language === "hr" ? "Plug In Hibrid Benzin/Struja" : language === "en" ? "Plug-In Hybrid Petrol/Electric" : "Plug-In Hybrid Benzin/Strom",
    },
    {
      id: 1,
      image: car1,
      brand: "Audi",
      model: "A6 Quattro",
      year: 2021,
      price: "-",
      mileage: "28,000 km",
      fuel: language === "hr" ? "Dizel" : language === "en" ? "Diesel" : "Diesel",
    },
    {
      id: 2,
      image: car2,
      brand: "BMW",
      model: "5 Series",
      year: 2022,
      price: "-",
      mileage: "18,000 km",
      fuel: language === "hr" ? "Benzin" : language === "en" ? "Petrol" : "Benzin",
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
          <div className="text-center mb-12 max-w-3xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
              {t.title}
            </h1>
            <p className="text-lg text-muted-foreground mb-4">{t.intro}</p>
            <ul className="text-left space-y-2 mb-6 text-muted-foreground">
              <li className="flex items-start gap-2">
                <span className="text-accent mt-1">•</span>
                <span>{t.bullet1}</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-accent mt-1">•</span>
                <span>{t.bullet2}</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-accent mt-1">•</span>
                <span>{t.bullet3}</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-accent mt-1">•</span>
                <span>{t.bullet4}</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-accent mt-1">•</span>
                <span>{t.bullet5}</span>
              </li>
            </ul>
            <p className="text-sm text-muted-foreground italic">
              {language === "hr" ? (
                <>
                  Tražite specifičan model? Javite nam se – možda je u dolasku ili vam ga možemo dovesti kroz naš{" "}
                  <Link to="/usluge" className="text-accent hover:underline">
                    paket usluga uvoza vozila po narudžbi
                  </Link>
                  .
                </>
              ) : language === "en" ? (
                <>
                  Looking for a specific model? Contact us – it may be arriving or we can bring it through our{" "}
                  <Link to="/usluge" className="text-accent hover:underline">
                    custom vehicle import service package
                  </Link>
                  .
                </>
              ) : (
                <>
                  Suchen Sie ein bestimmtes Modell? Kontaktieren Sie uns – es könnte unterwegs sein oder wir können es durch unser{" "}
                  <Link to="/usluge" className="text-accent hover:underline">
                    individuelles Fahrzeugimport-Servicepaket
                  </Link>
                  {" "}besorgen.
                </>
              )}
            </p>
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
                    className={`w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500 ${car.id === 3 ? 'cursor-pointer' : ''}`}
                    onClick={() => car.id === 3 && setGalleryOpen(true)}
                  />
                  {(car.id === 1 || car.id === 2 || car.id === 4) && (
                    <Badge className="absolute top-4 right-4 bg-accent text-accent-foreground">
                      U Dolasku
                    </Badge>
                  )}
                  {car.id === 3 && (
                    <Badge className="absolute top-4 right-4 bg-accent text-accent-foreground">
                      Dostupno
                    </Badge>
                  )}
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
                  <Button 
                    className="w-full bg-accent text-accent-foreground hover:bg-accent/90 gap-2"
                    onClick={() => window.location.href = "tel:+385915491899"}
                  >
                    <Phone className="h-4 w-4" />
                    {t.contact} +385 91 549 1899
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>

          <div className="flex items-center justify-center gap-4 mt-12">
            <Button
              variant="outline"
              size="lg"
              className="gap-2"
              onClick={() => window.open("https://www.facebook.com/profile.php?id=61581104423446&locale=hr_HR", "_blank")}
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

        <Dialog open={galleryOpen} onOpenChange={setGalleryOpen}>
          <DialogContent className="max-w-4xl">
            <Carousel className="w-full">
              <CarouselContent>
                <CarouselItem>
                  <img src={mercedesFrontNew} alt="Mercedes-Benz GLC 300e - Front View" className="w-full h-[500px] object-cover rounded-lg" />
                </CarouselItem>
                <CarouselItem>
                  <img src={mercedesFrontNew2} alt="Mercedes-Benz GLC 300e - Front View 2" className="w-full h-[500px] object-cover rounded-lg" />
                </CarouselItem>
                <CarouselItem>
                  <img src={mercedesRearNew} alt="Mercedes-Benz GLC 300e - Rear View" className="w-full h-[500px] object-cover rounded-lg" />
                </CarouselItem>
                <CarouselItem>
                  <img src={mercedesTrunkOpenNew} alt="Mercedes-Benz GLC 300e - Trunk Open" className="w-full h-[500px] object-cover rounded-lg" />
                </CarouselItem>
                <CarouselItem>
                  <img src={mercedesDashboardNew} alt="Mercedes-Benz GLC 300e - Dashboard" className="w-full h-[500px] object-cover rounded-lg" />
                </CarouselItem>
                <CarouselItem>
                  <img src={mercedesDisplay} alt="Mercedes-Benz GLC 300e - Display Screen" className="w-full h-[500px] object-cover rounded-lg" />
                </CarouselItem>
              </CarouselContent>
              <CarouselPrevious />
              <CarouselNext />
            </Carousel>
          </DialogContent>
        </Dialog>
      </main>

      <Footer language={language} />
    </div>
  );
};

export default Automobili;
