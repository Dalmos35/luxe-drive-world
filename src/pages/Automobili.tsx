import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import Navigation from "@/components/Navigation";
import SEOHead from "@/components/SEOHead";
import Footer from "@/components/Footer";
import CarFilters from "@/components/CarFilters";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { Calendar, Gauge, Fuel, Facebook, Phone, Zap, Camera, SlidersHorizontal, Cog } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import {
  BRANDS,
  EMPTY_FILTERS,
  type Filters,
  type Listing,
  type SortKey,
  applyFilters,
  brandName,
  countActive,
  countBy,
  fuelLabel,
  gearLabel,
  sortCars,
} from "@/lib/carSearch";

export type { Listing };

const PHONE = "+385915491899";
const PHONE_LABEL = "+385 91 549 1899";
const PAGE = 24;

const SORTS: { value: SortKey; label: string }[] = [
  { value: "newest", label: "Najnovije" },
  { value: "price_asc", label: "Cijena: najniža" },
  { value: "price_desc", label: "Cijena: najviša" },
  { value: "km_asc", label: "Kilometraža: najmanja" },
  { value: "year_desc", label: "Godište: najnovije" },
];

const fmtPrice = (p: number | null) =>
  p ? `${p.toLocaleString("hr-HR", { maximumFractionDigits: 0 })} €` : "Na upit";
const fmtKm = (km: number | null) => (km != null ? `${km.toLocaleString("hr-HR")} km` : "-");
const fmtPower = (kw: number | null) => (kw ? `${kw} kW (${Math.round(kw * 1.36)} KS)` : null);

const fetchListings = async (): Promise<{ configured: boolean; cars: Listing[] }> => {
  const { data, error } = await supabase.functions.invoke("mobile-listings", { method: "GET" });
  if (error) throw error;
  return data;
};

const Automobili = () => {
  const [selected, setSelected] = useState<Listing | null>(null);
  const [filters, setFilters] = useState<Filters>(EMPTY_FILTERS);
  const [sort, setSort] = useState<SortKey>("newest");
  const [limit, setLimit] = useState(PAGE);
  const [sheetOpen, setSheetOpen] = useState(false);

  const { data, isLoading, isError } = useQuery({
    queryKey: ["mobile-listings"],
    queryFn: fetchListings,
    staleTime: 5 * 60_000,
  });

  const cars = useMemo(() => data?.cars ?? [], [data]);
  const results = useMemo(() => sortCars(applyFilters(cars, filters), sort), [cars, filters, sort]);
  const brandCounts = useMemo(() => countBy(cars, (c) => brandName(c.make)), [cars]);
  const active = countActive(filters);

  useEffect(() => setLimit(PAGE), [filters, sort]);

  const pickBrand = (b: string) =>
    setFilters((f) => ({ ...f, makes: f.makes.length === 1 && f.makes[0] === b ? [] : [b], models: [] }));

  const filterPanel = <CarFilters cars={cars} filters={filters} onChange={setFilters} />;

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

      <main className="pt-20">
        {/* Header band */}
        <section className="bg-muted/50 border-b border-border">
          <div className="container mx-auto px-4 py-8 md:py-10">
            <nav className="text-sm text-muted-foreground mb-2" aria-label="Breadcrumb">
              <Link to="/" className="hover:text-accent">Početna</Link> <span className="mx-1">›</span> Automobili
            </nav>
            <h1 className="text-3xl md:text-4xl font-bold text-foreground">Premium rabljena vozila</h1>
            <p className="text-muted-foreground mt-1">
              {isLoading ? "Učitavanje ponude..." : `${cars.length.toLocaleString("hr-HR")} vozila u ponudi`} · naša ponuda i ponuda partnera
            </p>
          </div>
        </section>

        <div className="container mx-auto px-4 py-8 pb-20">
          <div className="grid lg:grid-cols-[280px_1fr] gap-8">
            {/* Sidebar (desktop) */}
            <aside className="hidden lg:block">
              <div className="sticky top-24 bg-card border border-border rounded-lg p-4 max-h-[calc(100vh-7rem)] overflow-y-auto">
                {filterPanel}
              </div>
            </aside>

            <section>
              {/* Toolbar */}
              <div className="flex flex-wrap items-center gap-3 pb-4 border-b border-border">
                <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
                  <SheetTrigger asChild>
                    <Button variant="outline" className="lg:hidden gap-2">
                      <SlidersHorizontal className="h-4 w-4" /> Filtri{active > 0 ? ` (${active})` : ""}
                    </Button>
                  </SheetTrigger>
                  <SheetContent side="left" className="w-[320px] overflow-y-auto">
                    <SheetHeader className="sr-only">
                      <SheetTitle>Filtri</SheetTitle>
                    </SheetHeader>
                    <div className="pt-6">{filterPanel}</div>
                    <Button className="w-full mt-4 bg-accent text-accent-foreground hover:bg-accent/90" onClick={() => setSheetOpen(false)}>
                      Prikaži {results.length} vozila
                    </Button>
                  </SheetContent>
                </Sheet>
                <p className="text-sm text-muted-foreground" aria-live="polite">
                  <span className="font-bold text-foreground">{results.length.toLocaleString("hr-HR")} vozila</span> pronađeno
                </p>
                <div className="ml-auto w-full sm:w-56">
                  <Select value={sort} onValueChange={(v) => setSort(v as SortKey)}>
                    <SelectTrigger aria-label="Sortiraj">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {SORTS.map((s) => (
                        <SelectItem key={s.value} value={s.value}>{s.label}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Brand quick picks */}
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2 py-4 border-b border-border mb-6">
                {BRANDS.map((b) => {
                  const on = filters.makes.length === 1 && filters.makes[0] === b;
                  return (
                    <button
                      key={b}
                      onClick={() => pickBrand(b)}
                      className={`text-left px-3 py-2 rounded-md text-sm font-semibold transition-colors ${
                        on ? "bg-accent text-accent-foreground" : "hover:bg-muted text-foreground"
                      }`}
                    >
                      {b} <span className={`font-normal text-xs ${on ? "" : "text-muted-foreground"}`}>{brandCounts.get(b) ?? 0}</span>
                    </button>
                  );
                })}
              </div>

              {isLoading ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                  {Array.from({ length: 6 }).map((_, i) => (
                    <Card key={i} className="overflow-hidden">
                      <Skeleton className="h-52 w-full rounded-none" />
                      <CardContent className="p-4 space-y-3">
                        <Skeleton className="h-5 w-3/4" />
                        <Skeleton className="h-4 w-1/2" />
                        <Skeleton className="h-6 w-1/3" />
                      </CardContent>
                    </Card>
                  ))}
                </div>
              ) : results.length === 0 ? (
                <div className="max-w-xl mx-auto text-center bg-card border border-border rounded-lg p-10 shadow-lg">
                  <h2 className="text-2xl font-bold text-foreground mb-3">
                    {isError
                      ? "Ponudu trenutno nije moguće učitati"
                      : cars.length === 0
                        ? "Ponuda se upravo ažurira"
                        : "Nema vozila za odabrane filtre"}
                  </h2>
                  <p className="text-muted-foreground mb-6">
                    {cars.length > 0
                      ? "Promijenite filtre ili nas nazovite – pronaći ćemo vozilo po vašoj želji."
                      : "Nova vozila uskoro stižu na stranicu. Nazovite nas za trenutnu ponudu."}
                  </p>
                  <div className="flex flex-wrap justify-center gap-3">
                    {cars.length > 0 && active > 0 && (
                      <Button variant="outline" onClick={() => setFilters(EMPTY_FILTERS)}>Očisti filtre</Button>
                    )}
                    <Button asChild className="bg-accent text-accent-foreground hover:bg-accent/90 gap-2">
                      <a href={`tel:${PHONE}`}>
                        <Phone className="h-4 w-4" /> {PHONE_LABEL}
                      </a>
                    </Button>
                  </div>
                </div>
              ) : (
                <>
                  <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                    {results.slice(0, limit).map((car) => (
                      <Card
                        key={car.id}
                        className="overflow-hidden hover:shadow-[var(--shadow-premium)] transition-all duration-300 group bg-card flex flex-col cursor-pointer"
                        onClick={() => setSelected(car)}
                      >
                        <div className="relative overflow-hidden">
                          <img
                            src={car.images[0]}
                            alt={`${brandName(car.make)} ${car.title}`}
                            loading="lazy"
                            className="w-full h-52 object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                          <Badge className="absolute bottom-3 right-3 bg-primary/90 text-primary-foreground gap-1">
                            <Camera className="h-3 w-3" /> {car.images.length}
                          </Badge>
                        </div>
                        <CardContent className="p-4 flex-1 flex flex-col">
                          <h3 className="font-bold text-foreground line-clamp-1" title={`${brandName(car.make)} ${car.title}`}>
                            {brandName(car.make)} {car.title}
                          </h3>
                          <p className="text-sm text-muted-foreground mt-0.5">
                            {car.year ?? "-"} · {fuelLabel(car)} · {gearLabel(car.gearbox)}
                          </p>
                          <p className="text-2xl font-bold text-accent my-3">{fmtPrice(car.price)}</p>
                          <div className="mt-auto pt-3 border-t border-border grid grid-cols-2 gap-y-1.5 text-sm text-muted-foreground">
                            <span className="flex items-center gap-1.5"><Calendar className="h-3.5 w-3.5" /> {car.year ?? "-"}</span>
                            <span className="flex items-center gap-1.5"><Gauge className="h-3.5 w-3.5" /> {fmtKm(car.mileage)}</span>
                            {fmtPower(car.powerKw) && (
                              <span className="flex items-center gap-1.5"><Zap className="h-3.5 w-3.5" /> {fmtPower(car.powerKw)}</span>
                            )}
                            <span className="flex items-center gap-1.5"><Fuel className="h-3.5 w-3.5" /> {fuelLabel(car)}</span>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                  {results.length > limit && (
                    <div className="text-center mt-8">
                      <Button variant="outline" size="lg" onClick={() => setLimit((l) => l + PAGE)}>
                        Prikaži još ({results.length - limit})
                      </Button>
                    </div>
                  )}
                </>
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
            </section>
          </div>
        </div>

        <Dialog open={selected !== null} onOpenChange={(o) => !o && setSelected(null)}>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
            {selected && (
              <div className="space-y-4">
                <div>
                  <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-2">
                    {brandName(selected.make)} {selected.title}
                  </h2>
                  <p className="text-2xl font-bold text-accent mb-4">{fmtPrice(selected.price)}</p>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-sm text-muted-foreground">
                    <div className="flex items-center gap-2"><Calendar className="h-4 w-4" /> {selected.year ?? "-"}</div>
                    <div className="flex items-center gap-2"><Gauge className="h-4 w-4" /> {fmtKm(selected.mileage)}</div>
                    <div className="flex items-center gap-2"><Fuel className="h-4 w-4" /> {fuelLabel(selected)}</div>
                    <div className="flex items-center gap-2"><Cog className="h-4 w-4" /> {gearLabel(selected.gearbox)}</div>
                    {fmtPower(selected.powerKw) && (
                      <div className="flex items-center gap-2"><Zap className="h-4 w-4" /> {fmtPower(selected.powerKw)}</div>
                    )}
                  </div>
                </div>
                <Carousel className="w-full">
                  <CarouselContent>
                    {selected.images.map((img, idx) => (
                      <CarouselItem key={idx}>
                        <img
                          src={img}
                          alt={`${brandName(selected.make)} ${selected.title} - slika ${idx + 1}`}
                          className="w-full h-[260px] sm:h-[400px] object-cover rounded-lg"
                        />
                      </CarouselItem>
                    ))}
                  </CarouselContent>
                  <CarouselPrevious className="left-2" />
                  <CarouselNext className="right-2" />
                </Carousel>
                {selected.description && (
                  <p className="text-sm text-muted-foreground whitespace-pre-line">{selected.description}</p>
                )}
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
