import { useState } from "react";
import { Link } from "react-router-dom";
import Navigation from "@/components/Navigation";
import SEOHead from "@/components/SEOHead";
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
import mercedesGlcWhiteFront from "@/assets/mercedes-glc-white-front.jpg";
import mercedesGlcWhiteInterior from "@/assets/mercedes-glc-white-interior.jpg";
import mercedesGlcWhiteDashboard from "@/assets/mercedes-glc-white-dashboard.jpg";
import mercedesGlcWhiteGauges from "@/assets/mercedes-glc-white-gauges.jpg";
import mercedesGlcWhiteWheel from "@/assets/mercedes-glc-white-wheel.jpg";
import mercedesGlcWhiteTrunkButton from "@/assets/mercedes-glc-white-trunk-button.jpg";
import mercedesGlcWhiteTrunkButton2 from "@/assets/mercedes-glc-white-trunk-button2.jpg";
import mercedesGlcWhiteTrunk from "@/assets/mercedes-glc-white-trunk.jpg";
import volvoFrontNight from "@/assets/volvo-xc60-front-night.jpg.asset.json";
import volvoFront from "@/assets/volvo-xc60-front.jpg.asset.json";
import volvoRear from "@/assets/volvo-xc60-rear.jpg.asset.json";
import volvoSide from "@/assets/volvo-xc60-side.jpg.asset.json";
import volvoInterior from "@/assets/volvo-xc60-interior.jpg.asset.json";
import volvoPanorama from "@/assets/volvo-xc60-panorama.jpg.asset.json";
import volvoDashboard from "@/assets/volvo-xc60-dashboard.jpg.asset.json";
import volvoSwarovski from "@/assets/volvo-xc60-swarovski.jpg.asset.json";
import volvoHarman from "@/assets/volvo-xc60-harman.jpg.asset.json";
import volvo360 from "@/assets/volvo-xc60-360camera.jpg.asset.json";

const Automobili = () => {
  const [selectedCar, setSelectedCar] = useState<number | null>(null);
  const language = "hr";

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
      id: 5,
      image: mercedesGlcWhiteFront,
      brand: "Mercedes-Benz",
      model: "GLC 300e 2xAMG, Night Paket, Park Assist",
      year: 2021,
      price: "€39,000",
      mileage: "131,957 km",
      fuel: language === "hr" ? "Plug In Hibrid Benzin/Struja" : language === "en" ? "Plug-In Hybrid Petrol/Electric" : "Plug-In Hybrid Benzin/Strom",
      description: language === "hr" 
        ? "Mercedes Benz GLC 300e, 9g automatik\n2x AMG\nNight Paket\n360 kamere\nPark assist\nNavigacija\nCar play\nDigital extras\n2 kabela za punjac\nAlu 19\" Michelin nove gume\n\nLeazinga bez ucesca\nUskoro kartice do 36 rata\nPoklon tehnicki i polica osiguranja.\nMoguc dogovor oko cijene." 
        : language === "en" 
        ? "Mercedes Benz GLC 300e, 9g automatic\n2x AMG\nNight Package\n360 cameras\nPark assist\nNavigation\nCar play\nDigital extras\n2 charging cables\n19\" Michelin alloy wheels with new tires\n\nLeasing without down payment\nPayment cards up to 36 installments coming soon\nFree technical inspection and insurance policy.\nPrice negotiable."
        : "Mercedes Benz GLC 300e, 9g Automatik\n2x AMG\nNight-Paket\n360 Kameras\nPark Assist\nNavigation\nCar play\nDigital Extras\n2 Ladekabel\n19\" Michelin Alufelgen mit neuen Reifen\n\nLeasing ohne Anzahlung\nKartenzahlung bis 36 Raten bald verfügbar\nKostenlose technische Inspektion und Versicherungspolice.\nPreis verhandelbar.",
      gallery: [mercedesGlcWhiteFront, mercedesGlcWhiteInterior, mercedesGlcWhiteDashboard, mercedesGlcWhiteGauges, mercedesGlcWhiteWheel, mercedesGlcWhiteTrunkButton, mercedesGlcWhiteTrunkButton2, mercedesGlcWhiteTrunk],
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
      description: language === "hr" 
        ? "Dolazi uskoro! Audi A6 Quattro s provjerenom kilometražom i servisnom poviješću. Vrhunska oprema i izvanredne performanse." 
        : language === "en" 
        ? "Coming soon! Audi A6 Quattro with verified mileage and service history. Top equipment and excellent performance."
        : "Kommt bald! Audi A6 Quattro mit geprüftem Kilometerstand und Servicehistorie. Top-Ausstattung und hervorragende Leistung.",
      gallery: [car1],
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
      description: language === "hr" 
        ? "Dolazi uskoro! BMW 5 serije s niskom kilometražom. Sportski elegantno vozilo s modernom tehnologijom i luksuznom opremom." 
        : language === "en" 
        ? "Coming soon! BMW 5 Series with low mileage. Sporty elegant vehicle with modern technology and luxury equipment."
        : "Kommt bald! BMW 5er Serie mit niedriger Laufleistung. Sportlich elegantes Fahrzeug mit moderner Technologie und luxuriöser Ausstattung.",
      gallery: [car2],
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
      description: language === "hr" 
        ? "Dolazi uskoro! Porsche Macan - sportski SUV s izuzetnim performansama. Savršena kombinacija komfora i sportskih karakteristika." 
        : language === "en" 
        ? "Coming soon! Porsche Macan - sporty SUV with exceptional performance. Perfect combination of comfort and sporty characteristics."
        : "Kommt bald! Porsche Macan - sportlicher SUV mit außergewöhnlicher Leistung. Perfekte Kombination aus Komfort und sportlichen Eigenschaften.",
      gallery: [porscheMacan],
    },
    {
      id: 6,
      image: volvoFront.url,
      brand: "Volvo",
      model: "XC60 T8",
      year: 2019,
      price: "-",
      mileage: "167,000 km",
      fuel: language === "hr" ? "Plug In Hibrid" : language === "en" ? "Plug-In Hybrid" : "Plug-In Hybrid",
      description: "Momentum oprema - max oprema, Swarovski mjenjač, 360° kamere, CarPlay / Android Auto, punjači, kuka, panorama, Harman & Kardon ozvučenje, Virtual Dashboard, Jamstvo godinu dana.",
      gallery: [volvoFront.url, volvoFrontNight.url, volvoSide.url, volvoRear.url, volvoInterior.url, volvoPanorama.url, volvoDashboard.url, volvo360.url, volvoSwarovski.url, volvoHarman.url],
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <SEOHead
        title="Rabljeni Automobili Split - Mercedes, BMW, Audi | NaviMoto"
        description="Premium rabljeni automobili Split - Mercedes-Benz GLC, BMW, Audi, Porsche, Volvo. Provjerena vozila s garancijom. Najbolje cijene luksuznih rabljenih auta u Hrvatskoj."
        canonical="https://navimoto.lovable.app/automobili"
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "NaviMoto Premium Rabljeni Automobili",
          description: "Kolekcija premium rabljenih automobila u Splitu",
          url: "https://navimoto.lovable.app/automobili",
          numberOfItems: cars.length,
          itemListElement: cars.map((car, i) => ({
            "@type": "ListItem",
            position: i + 1,
            item: {
              "@type": "Car",
              name: `${car.brand} ${car.model}`,
              modelDate: String(car.year),
              mileageFromOdometer: { "@type": "QuantitativeValue", value: car.mileage },
              fuelType: car.fuel,
              offers: {
                "@type": "Offer",
                price: car.price.replace(/[^0-9]/g, ""),
                priceCurrency: "EUR",
                availability: "https://schema.org/InStock",
                seller: { "@type": "AutoDealer", name: "NaviMotion j.d.o.o." }
              }
            }
          }))
        }}
      />
      <Navigation />
      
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
            <p className="text-base text-muted-foreground italic mt-2">
              <a 
                href="https://www.njuskalo.hr/auti/mercedes-benz-glc-300-4matic-automatik-oglas-48886378" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-accent hover:underline transition-all duration-300 hover:scale-105 inline-block"
              >
                Pogledajte našu Njuškalo ponudu!
              </a>
            </p>
            <p className="text-base text-muted-foreground italic mt-2">
              <a 
                href="https://www.index.hr/oglasi/korisnik/NaviMotion" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-accent hover:underline transition-all duration-300 hover:scale-105 inline-block"
              >
                Pogledajte našu Index ponudu!
              </a>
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
                    className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500 cursor-pointer"
                    onClick={() => setSelectedCar(car.id)}
                  />
                  {(car.id === 1 || car.id === 2 || car.id === 4) && (
                    <Badge className="absolute top-4 right-4 bg-accent text-accent-foreground">
                      U Dolasku
                    </Badge>
                  )}
                  {car.id === 5 && (
                    <Badge className="absolute top-4 right-4 bg-destructive text-destructive-foreground">
                      Prodano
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
              onClick={() => window.open("https://www.njuskalo.hr/trgovina/st-karlo", "_blank")}
            >
              Njuškalo
            </Button>
          </div>
        </div>

        <Dialog open={selectedCar !== null} onOpenChange={() => setSelectedCar(null)}>
          <DialogContent className="max-w-4xl">
            {selectedCar && cars.find(c => c.id === selectedCar) && (() => {
              const car = cars.find(c => c.id === selectedCar)!;
              return (
                <div className="space-y-4">
                  <div>
                    <h2 className="text-3xl font-bold text-foreground mb-2">
                      {car.brand} {car.model}
                    </h2>
                    <p className="text-2xl font-bold text-accent mb-4">{car.price}</p>
                    <div className="grid grid-cols-3 gap-4 text-sm text-muted-foreground mb-4">
                      <div className="flex items-center gap-2">
                        <Calendar className="h-4 w-4" />
                        <span>{t.year}: {car.year}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Gauge className="h-4 w-4" />
                        <span>{t.mileage}: {car.mileage}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Fuel className="h-4 w-4" />
                        <span>{t.fuel}: {car.fuel}</span>
                      </div>
                    </div>
                    <p className="text-muted-foreground">{car.description}</p>
                  </div>
                  <Carousel className="w-full">
                    <CarouselContent>
                      {car.gallery.map((img, idx) => (
                        <CarouselItem key={idx}>
                          <img 
                            src={img} 
                            alt={`${car.brand} ${car.model} - Image ${idx + 1}`} 
                            className="w-full h-[400px] object-cover rounded-lg" 
                          />
                        </CarouselItem>
                      ))}
                    </CarouselContent>
                    <CarouselPrevious />
                    <CarouselNext />
                  </Carousel>
                  <Button 
                    className="w-full bg-accent text-accent-foreground hover:bg-accent/90 gap-2"
                    onClick={() => window.location.href = "tel:+385915491899"}
                  >
                    <Phone className="h-4 w-4" />
                    {t.contact} +385 91 549 1899
                  </Button>
                </div>
              );
            })()}
          </DialogContent>
        </Dialog>
      </main>

      <Footer language="hr" />
    </div>
  );
};

export default Automobili;
