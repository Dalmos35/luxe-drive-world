import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import Navigation from "@/components/Navigation";
import SEOHead from "@/components/SEOHead";
import Footer from "@/components/Footer";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { Calendar, Gauge, Fuel, Facebook, Phone, Zap } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";

export type Listing = {
  id: string;
  make: string;
  model: string;
  title: string;
  year: number | null;
  mileage: number | null;
  fuel: string | null;
  plugin: boolean;
  powerKw: number | null;
  gearbox: string | null;
  price: number | null;
  description: string;
  images: string[];
};

const BRANDS = ["BMW", "Mercedes-Benz", "Porsche", "Volvo", "Jaguar"];
const PHONE = "+385915491899";
const PHONE_LABEL = "+385 91 549 1899";

const FUEL: Record<string, string> = {
  PETROL: "Benzin",
  DIESEL: "Dizel",
  ELECTRICITY: "Električni",
  HYBRID: "Hibrid",
  HYBRID_DIESEL: "Hibrid dizel",
  LPG: "Plin (LPG)",
  CNG: "Plin (CNG)",
  HYDROGENIUM: "Vodik",
  OTHER: "Ostalo",
};

const brandName = (make: string) =>
  BRANDS.find((b) => b.toUpperCase() === make.toUpperCase()) ?? make;

const fuelLabel = (c: Listing) => {
  const f = c.fuel ? FUEL[c.fuel] ?? c.fuel : "-";
  return c.plugin ? "Plug-In Hibrid" : f;
};

const fmtPrice = (p: number | null) =>
  p ? `${p.toLocaleString("hr-HR", { maximumFractionDigits: 0 })} €` : "Na upit";
const fmtKm = (km: number | null) => (km != null ? `${km.toLocaleString("hr-HR")} km` : "-");

const fetchListings = async (): Promise<{ configured: boolean; cars: Listing[] }> => {
  const { data, error } = await supabase.functions.invoke("mobile-listings", { method: "GET" });
  if (error) throw error;
  return data;
};

const Automobili = () => {
  const [selected, setSelected] = useState<Listing | null>(null);
  const [brand, setBrand] = useState<string>("Sve");
  const { data, isLoading, isError } = useQuery({
    queryKey: ["mobile-listings"],
    queryFn: fetchListings,
    staleTime: 5 * 60_000,
  });

  const cars = data?.cars ?? [];
  const visible = useMemo(
    () => (brand === "Sve" ? cars : cars.filter((c) => brandName(c.make) === brand)),
    [cars, brand],
  );

  return (
    <div className="min-h-screen bg-background">
      <SEOHead
        title="Rabljeni Automobili Split - BMW, Mercedes, Porsche, Volvo, Jaguar | NaviMotion"
        description="Premium rabljeni automobili Split - BMW, Mercedes-Benz, Porsche, Volvo i Jaguar. Provjerena vozila s jamstvom iz ponude NaviMotiona i partnera."
        canonical="https://navimotion.hr/automobili"
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "NaviMotion Premium Rabljeni Automobili",
          url: "https://navimotion.hr/automobili",
          numberOfItems: cars.length,
          itemListElement: cars.slice(0, 50).map((c, i) => ({
            "@type": "ListItem",
            position: i + 1,
            item: {
              "@type": "Car",
              name: `${brandName(c.make)} ${c.title}`,
              modelDate: c.year ? String(c.year) : undefined,
              mileageFromOdometer: c.mileage != null ? { "@type": "QuantitativeValue", value: c.mileage, unitCode: "KMT" } : undefined,
              offers: {
                "@type": "Offer",
                price: c.price ?? undefined,
                priceCurrency: "EUR",
                availability: "https://schema.org/InStock",
                seller: { "@type": "AutoDealer", name: "NaviMotion j.d.o.o." },
              },
            },
          })),
        }}
      />
      <Navigation />

      <main className="pt-32 pb-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-10 max-w-3xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">Premium Automobili</h1>
            <p className="text-lg text-muted-foreground mb-4">
              Naša ponuda i ponuda partnera – provjerena vozila
            </p>
            <ul className="text-left space-y-2 mb-6 text-muted-foreground">
              {[
                "Jamstvo na povijest vozila i kilometražu",
                "Jamstvo na 100% ispravnost pri preuzimanju",
                "Mogućnost produljenja jamstva do 12 mjeseci",
                "Gratis polica osiguranja za nove klijente",
              ].map((b) => (
                <li key={b} className="flex items-start gap-2">
                  <span className="text-accent mt-1">•</span>
                  <span>{b}</span>
                </li>
              ))}
            </ul>
            <p className="text-sm text-muted-foreground italic">
              Tražite specifičan model? Javite nam se ili pogledajte naše{" "}
              <Link to="/usluge" className="text-accent hover:underline">usluge</Link>.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-2 mb-10">
            {["Sve", ...BRANDS].map((b) => (
              <Button
                key={b}
                size="sm"
                variant={brand === b ? "default" : "outline"}
                onClick={() => setBrand(b)}
              >
                {b}
              </Button>
            ))}
          </div>

          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
              {Array.from({ length: 6 }).map((_, i) => (
                <Card key={i} className="overflow-hidden">
                  <Skeleton className="h-64 w-full rounded-none" />
                  <CardContent className="p-6 space-y-3">
                    <Skeleton className="h-6 w-3/4" />
                    <Skeleton className="h-8 w-1/3" />
                    <Skeleton className="h-4 w-1/2" />
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : visible.length === 0 ? (
            <div className="max-w-xl mx-auto text-center bg-card border border-border rounded-lg p-10 shadow-lg">
              <h2 className="text-2xl font-bold text-foreground mb-3">
                {isError ? "Ponudu trenutno nije moguće učitati" : "Ponuda se upravo ažurira"}
              </h2>
              <p className="text-muted-foreground mb-6">
                Nova vozila uskoro stižu na stranicu. Nazovite nas za trenutnu ponudu
                {brand !== "Sve" ? ` vozila ${brand}` : ""}.
              </p>
              <Button asChild className="bg-accent text-accent-foreground hover:bg-accent/90 gap-2">
                <a href={`tel:${PHONE}`}>
                  <Phone className="h-4 w-4" /> {PHONE_LABEL}
                </a>
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
              {visible.map((car) => (
                <Card
                  key={car.id}
                  className="overflow-hidden hover:shadow-[var(--shadow-premium)] transition-all duration-300 group bg-card flex flex-col"
                >
                  <div className="relative overflow-hidden">
                    <img
                      src={car.images[0]}
                      alt={`${brandName(car.make)} ${car.title}`}
                      loading="lazy"
                      className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500 cursor-pointer"
                      onClick={() => setSelected(car)}
                    />
                    <Badge className="absolute top-4 right-4 bg-primary text-primary-foreground">Dostupno</Badge>
                  </div>
                  <CardContent className="p-6 flex-1">
                    <h3 className="text-2xl font-bold mb-2 text-foreground">
                      {brandName(car.make)} {car.title}
                    </h3>
                    <p className="text-3xl font-bold text-accent mb-4">{fmtPrice(car.price)}</p>
                    <div className="space-y-2 text-sm text-muted-foreground">
                      <div className="flex items-center gap-2">
                        <Calendar className="h-4 w-4" /> <span>Godina: {car.year ?? "-"}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Gauge className="h-4 w-4" /> <span>Kilometraža: {fmtKm(car.mileage)}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Fuel className="h-4 w-4" /> <span>Gorivo: {fuelLabel(car)}</span>
                      </div>
                      {car.powerKw && (
                        <div className="flex items-center gap-2">
                          <Zap className="h-4 w-4" />
                          <span>Snaga: {car.powerKw} kW ({Math.round(car.powerKw * 1.36)} KS)</span>
                        </div>
                      )}
                    </div>
                  </CardContent>
                  <CardFooter className="p-6 pt-0">
                    <Button asChild className="w-full bg-accent text-accent-foreground hover:bg-accent/90 gap-2">
                      <a href={`tel:${PHONE}`}>
                        <Phone className="h-4 w-4" /> Kontaktirajte nas {PHONE_LABEL}
                      </a>
                    </Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          )}

          <div className="flex flex-wrap items-center justify-center gap-4 mt-12">
            <Button
              variant="outline"
              size="lg"
              className="gap-2"
              onClick={() => window.open("https://www.facebook.com/profile.php?id=61581104423446&locale=hr_HR", "_blank")}
            >
              <Facebook className="h-5 w-5" /> Facebook
            </Button>
            <Button variant="outline" size="lg" onClick={() => window.open("https://www.njuskalo.hr/trgovina/st-karlo", "_blank")}>
              Njuškalo
            </Button>
            <Button variant="outline" size="lg" onClick={() => window.open("https://www.index.hr/oglasi/korisnik/NaviMotion", "_blank")}>
              Index Oglasi
            </Button>
          </div>
        </div>

        <Dialog open={selected !== null} onOpenChange={(o) => !o && setSelected(null)}>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
            {selected && (
              <div className="space-y-4">
                <div>
                  <h2 className="text-3xl font-bold text-foreground mb-2">
                    {brandName(selected.make)} {selected.title}
                  </h2>
                  <p className="text-2xl font-bold text-accent mb-4">{fmtPrice(selected.price)}</p>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm text-muted-foreground mb-4">
                    <div className="flex items-center gap-2"><Calendar className="h-4 w-4" /> Godina: {selected.year ?? "-"}</div>
                    <div className="flex items-center gap-2"><Gauge className="h-4 w-4" /> {fmtKm(selected.mileage)}</div>
                    <div className="flex items-center gap-2"><Fuel className="h-4 w-4" /> {fuelLabel(selected)}</div>
                  </div>
                </div>
                <Carousel className="w-full">
                  <CarouselContent>
                    {selected.images.map((img, idx) => (
                      <CarouselItem key={idx}>
                        <img
                          src={img}
                          alt={`${brandName(selected.make)} ${selected.title} - slika ${idx + 1}`}
                          className="w-full h-[400px] object-cover rounded-lg"
                        />
                      </CarouselItem>
                    ))}
                  </CarouselContent>
                  <CarouselPrevious />
                  <CarouselNext />
                </Carousel>
                <Button asChild className="w-full bg-accent text-accent-foreground hover:bg-accent/90 gap-2">
                  <a href={`tel:${PHONE}`}>
                    <Phone className="h-4 w-4" /> Kontaktirajte nas {PHONE_LABEL}
                  </a>
                </Button>
              </div>
            )}
          </DialogContent>
        </Dialog>
      </main>

      <Footer language="hr" />
    </div>
  );
};

export default Automobili;
