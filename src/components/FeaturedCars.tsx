import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { Calendar, Gauge, Fuel } from "lucide-react";
import { useState } from "react";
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
import garantiqBanner from "@/assets/garantiq-banner.jpg";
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
interface FeaturedCarsProps {
  language: string;
}
const FeaturedCars = ({
  language
}: FeaturedCarsProps) => {
  const [galleryOpen, setGalleryOpen] = useState(false);
  const [galleryOpen2, setGalleryOpen2] = useState(false);
  const [galleryOpen3, setGalleryOpen3] = useState(false);
  const translations = {
    hr: {
      title: "Premium Automobili",
      subtitle: "Ručno Odabrana Premium Vozila",
      year: "Godina",
      mileage: "Kilometraža",
      fuel: "Gorivo",
      contact: "Kontaktirajte Nas",
      requestQuote: "Zatraži ponudu",
      certified: "Certificirano",
      sold: "Prodano",
      comingSoon: "U Dolasku",
      available: "Dostupno",
      description: "Opis"
    },
    en: {
      title: "Featured Inventory",
      subtitle: "Handpicked Premium Vehicles",
      year: "Year",
      mileage: "Mileage",
      fuel: "Fuel",
      contact: "Contact Us",
      requestQuote: "Request a Quote",
      certified: "Certified",
      sold: "Sold",
      comingSoon: "Coming Soon",
      available: "Available",
      description: "Description"
    },
    de: {
      title: "Ausgewähltes Inventar",
      subtitle: "Handverlesene Premium-Fahrzeuge",
      year: "Jahr",
      mileage: "Kilometerstand",
      fuel: "Kraftstoff",
      contact: "Kontaktieren Sie uns",
      requestQuote: "Angebot anfordern",
      certified: "Zertifiziert",
      sold: "Verkauft",
      comingSoon: "Bald Verfügbar",
      available: "Verfügbar",
      description: "Beschreibung"
    }
  };
  const t = translations[language as keyof typeof translations];
  const volvoDescription =
    "Momentum oprema - max oprema, Swarovski mjenjač, 360° kamere, CarPlay / Android Auto, punjači, kuka, panorama, Harman & Kardon ozvučenje, Virtual Dashboard, Jamstvo godinu dana.";
  const cars = [{
    id: 1,
    image: car1,
    brand: "Audi",
    model: "A6 Quattro",
    year: 2021,
    price: "-",
    mileage: "28,000 km",
    fuel: language === "hr" ? "Dizel" : language === "en" ? "Diesel" : "Diesel"
  }, {
    id: 2,
    image: car2,
    brand: "BMW",
    model: "5 Series",
    year: 2022,
    price: "-",
    mileage: "18,000 km",
    fuel: language === "hr" ? "Benzin" : language === "en" ? "Petrol" : "Benzin"
  }, {
    id: 3,
    image: mercedesFrontNew,
    brand: "Mercedes-Benz",
    model: "GLC 300e",
    year: 2021,
    price: "€40,000",
    mileage: "102,920 km",
    fuel: language === "hr" ? "Plug In Hibrid Benzin/Struja" : language === "en" ? "Plug-In Hybrid Petrol/Electric" : "Plug-In Hybrid Benzin/Strom"
  }, {
    id: 4,
    image: porscheMacan,
    brand: "Porsche",
    model: "Macan",
    year: 2020,
    price: "-",
    mileage: "45,000 km",
    fuel: language === "hr" ? "Benzin" : language === "en" ? "Petrol" : "Benzin"
  }, {
    id: 5,
    image: mercedesGlcWhiteFront,
    brand: "Mercedes-Benz",
    model: "GLC 300e 2xAMG",
    year: 2021,
    price: "€39,000",
    mileage: "131,957 km",
    fuel: language === "hr" ? "Plug In Hibrid Benzin/Struja" : language === "en" ? "Plug-In Hybrid Petrol/Electric" : "Plug-In Hybrid Benzin/Strom"
  }, {
    id: 6,
    image: volvoFront.url,
    brand: "Volvo",
    model: "XC60 T8",
    year: 2019,
    price: "-",
    mileage: "167,000 km",
    fuel: language === "hr" ? "Plug In Hibrid" : language === "en" ? "Plug-In Hybrid" : "Plug-In Hybrid",
    description: volvoDescription
  }];
  return <section id="inventory" className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">
            {t.title}
          </h2>
          <p className="text-xl text-muted-foreground">{t.subtitle}</p>
        </div>

        <div className="max-w-7xl mx-auto mb-8 md:mb-10 px-2 sm:px-0">
          <img
            src={garantiqBanner}
            alt="Garantiq automobilsko jamstvo - 24 mjeseca uključeno u cijenu"
            className="w-full h-20 sm:h-28 md:h-36 lg:h-44 object-cover object-center rounded-lg shadow-[var(--shadow-premium)]"
            loading="lazy"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {cars.map(car => <Card key={car.id} className="overflow-hidden hover:shadow-[var(--shadow-premium)] transition-all duration-300 group bg-card flex flex-col">
              <div className="relative overflow-hidden">
                <img src={car.image} alt={`${car.brand} ${car.model}`} className={`w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500 ${(car.id === 3 || car.id === 5 || car.id === 6) ? 'cursor-pointer' : ''} ${(car.id === 3 || car.id === 5) ? 'opacity-75' : ''}`} onClick={() => {
                  if (car.id === 3) setGalleryOpen(true);
                  if (car.id === 5) setGalleryOpen2(true);
                  if (car.id === 6) setGalleryOpen3(true);
                }} />
                {(car.id === 1 || car.id === 2 || car.id === 4) && (
                  <Badge className="absolute top-4 right-4 bg-accent text-accent-foreground">
                    {t.comingSoon}
                  </Badge>
                )}
                {(car.id === 3 || car.id === 5) && (
                  <Badge className="absolute top-4 right-4 bg-destructive text-destructive-foreground">
                    {t.sold}
                  </Badge>
                )}
                {car.id === 6 && (
                  <Badge className="absolute top-4 right-4 bg-primary text-primary-foreground">
                    {t.available}
                  </Badge>
                )}
              </div>
              <CardContent className="p-6 flex-1">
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
                {car.description && (
                  <div className="mt-4 pt-4 border-t border-border">
                    <p className="text-xs font-semibold text-foreground mb-1 uppercase tracking-wide">
                      {t.description}
                    </p>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {car.description}
                    </p>
                  </div>
                )}
              </CardContent>
              <CardFooter className="p-6 pt-0">
                <Button
                  className="w-full bg-accent text-accent-foreground hover:bg-accent/90"
                  onClick={() => {
                    const vozilo = `${car.brand} ${car.model}`;
                    if (typeof window !== "undefined" && (window as any).gtag) {
                      (window as any).gtag("event", "request_quote_click", {
                        event_category: "engagement",
                        event_label: vozilo,
                        vehicle_brand: car.brand,
                        vehicle_model: car.model,
                        vehicle_year: car.year,
                        send_to: "AW-17728213783",
                      });
                    }
                    window.dispatchEvent(
                      new CustomEvent("prefill-vozilo", { detail: vozilo })
                    );
                    const url = new URL(window.location.href);
                    url.hash = "contact";
                    url.searchParams.set("vozilo", vozilo);
                    window.history.replaceState({}, "", url.toString());
                    document
                      .getElementById("request-quote")
                      ?.scrollIntoView({ behavior: "smooth", block: "start" });
                  }}
                >
                  {t.requestQuote}
                </Button>
              </CardFooter>
            </Card>)}
        </div>

        <Dialog open={galleryOpen} onOpenChange={setGalleryOpen}>
          <DialogContent className="max-w-4xl">
            <Carousel className="w-full">
              <CarouselContent>
                <CarouselItem><img src={mercedesFrontNew} alt="Mercedes-Benz GLC 300e - Front View" className="w-full h-[500px] object-cover rounded-lg" /></CarouselItem>
                <CarouselItem><img src={mercedesFrontNew2} alt="Mercedes-Benz GLC 300e - Front View 2" className="w-full h-[500px] object-cover rounded-lg" /></CarouselItem>
                <CarouselItem><img src={mercedesRearNew} alt="Mercedes-Benz GLC 300e - Rear View" className="w-full h-[500px] object-cover rounded-lg" /></CarouselItem>
                <CarouselItem><img src={mercedesTrunkOpenNew} alt="Mercedes-Benz GLC 300e - Trunk Open" className="w-full h-[500px] object-cover rounded-lg" /></CarouselItem>
                <CarouselItem><img src={mercedesDashboardNew} alt="Mercedes-Benz GLC 300e - Dashboard" className="w-full h-[500px] object-cover rounded-lg" /></CarouselItem>
                <CarouselItem><img src={mercedesDisplay} alt="Mercedes-Benz GLC 300e - Display Screen" className="w-full h-[500px] object-cover rounded-lg" /></CarouselItem>
              </CarouselContent>
              <CarouselPrevious />
              <CarouselNext />
            </Carousel>
          </DialogContent>
        </Dialog>

        <Dialog open={galleryOpen2} onOpenChange={setGalleryOpen2}>
          <DialogContent className="max-w-4xl">
            <Carousel className="w-full">
              <CarouselContent>
                <CarouselItem><img src={mercedesGlcWhiteFront} alt="Mercedes-Benz GLC 300e 2xAMG - Front View" className="w-full h-[500px] object-cover rounded-lg" /></CarouselItem>
                <CarouselItem><img src={mercedesGlcWhiteInterior} alt="Mercedes-Benz GLC 300e 2xAMG - Interior" className="w-full h-[500px] object-cover rounded-lg" /></CarouselItem>
                <CarouselItem><img src={mercedesGlcWhiteDashboard} alt="Mercedes-Benz GLC 300e 2xAMG - Dashboard" className="w-full h-[500px] object-cover rounded-lg" /></CarouselItem>
                <CarouselItem><img src={mercedesGlcWhiteGauges} alt="Mercedes-Benz GLC 300e 2xAMG - Gauges" className="w-full h-[500px] object-cover rounded-lg" /></CarouselItem>
                <CarouselItem><img src={mercedesGlcWhiteWheel} alt="Mercedes-Benz GLC 300e 2xAMG - Wheel" className="w-full h-[500px] object-cover rounded-lg" /></CarouselItem>
                <CarouselItem><img src={mercedesGlcWhiteTrunkButton} alt="Mercedes-Benz GLC 300e 2xAMG - Trunk Button" className="w-full h-[500px] object-cover rounded-lg" /></CarouselItem>
                <CarouselItem><img src={mercedesGlcWhiteTrunkButton2} alt="Mercedes-Benz GLC 300e 2xAMG - Trunk Control" className="w-full h-[500px] object-cover rounded-lg" /></CarouselItem>
                <CarouselItem><img src={mercedesGlcWhiteTrunk} alt="Mercedes-Benz GLC 300e 2xAMG - Trunk" className="w-full h-[500px] object-cover rounded-lg" /></CarouselItem>
              </CarouselContent>
              <CarouselPrevious />
              <CarouselNext />
            </Carousel>
          </DialogContent>
        </Dialog>

        <Dialog open={galleryOpen3} onOpenChange={setGalleryOpen3}>
          <DialogContent className="max-w-4xl">
            <Carousel className="w-full">
              <CarouselContent>
                <CarouselItem><img src={volvoFront.url} alt="Volvo XC60 T8 - Front" className="w-full h-[500px] object-cover rounded-lg" /></CarouselItem>
                <CarouselItem><img src={volvoFrontNight.url} alt="Volvo XC60 T8 - Front noć" className="w-full h-[500px] object-cover rounded-lg" /></CarouselItem>
                <CarouselItem><img src={volvoSide.url} alt="Volvo XC60 T8 - Bočno" className="w-full h-[500px] object-cover rounded-lg" /></CarouselItem>
                <CarouselItem><img src={volvoRear.url} alt="Volvo XC60 T8 - Stražnja strana" className="w-full h-[500px] object-cover rounded-lg" /></CarouselItem>
                <CarouselItem><img src={volvoInterior.url} alt="Volvo XC60 T8 - Interijer" className="w-full h-[500px] object-cover rounded-lg" /></CarouselItem>
                <CarouselItem><img src={volvoPanorama.url} alt="Volvo XC60 T8 - Panorama krov" className="w-full h-[500px] object-cover rounded-lg" /></CarouselItem>
                <CarouselItem><img src={volvoDashboard.url} alt="Volvo XC60 T8 - Virtual Dashboard" className="w-full h-[500px] object-cover rounded-lg" /></CarouselItem>
                <CarouselItem><img src={volvo360.url} alt="Volvo XC60 T8 - 360° kamera" className="w-full h-[500px] object-cover rounded-lg" /></CarouselItem>
                <CarouselItem><img src={volvoSwarovski.url} alt="Volvo XC60 T8 - Swarovski mjenjač" className="w-full h-[500px] object-cover rounded-lg" /></CarouselItem>
                <CarouselItem><img src={volvoHarman.url} alt="Volvo XC60 T8 - Harman/Kardon ozvučenje" className="w-full h-[500px] object-cover rounded-lg" /></CarouselItem>
              </CarouselContent>
              <CarouselPrevious />
              <CarouselNext />
            </Carousel>
          </DialogContent>
        </Dialog>
      </div>
    </section>;
};
export default FeaturedCars;
