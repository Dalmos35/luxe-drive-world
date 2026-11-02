import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import Navigation from "@/components/Navigation";
import SEOHead from "@/components/SEOHead";
import Footer from "@/components/Footer";
import CarFilters from "@/components/CarFilters";
import QuickFilters from "@/components/QuickFilters";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Calendar, Gauge, Tag, Phone, SlidersHorizontal, Facebook, CarFront, Hash, ShieldCheck } from "lucide-react";
import {
  EMPTY_CAR_FILTERS,
  type Car,
  type CarFilters as Filters,
  type CarSort,
  countActiveFilters,
  fetchCars,
  filterCars,
  sortCarList,
} from "@/lib/cars";

const PHONE = "+385915491899";
const PHONE_LABEL = "+385 91 549 1899";
const PAGE = 24;

const SORTS: { value: CarSort; label: string }[] = [
  { value: "default", label: "Najnovije dodano" },
  { value: "year_desc", label: "Godište: najnovije" },
  { value: "year_asc", label: "Godište: najstarije" },
  { value: "km_asc", label: "Kilometraža: najmanja" },
  { value: "km_desc", label: "Kilometraža: najveća" },
];

const fmtKm = (km: number | null) => (km != null ? `${km.toLocaleString("hr-HR")} km` : "Nije navedeno");
const fmtYear = (y: number | null) => (y ? `${y}.` : "Nije navedeno");

// Vodeni žig u kutu svake slike. Zamijenite ikonu pravim NaviMotion logom kad bude spreman.
function Watermark() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute bottom-2 right-2 flex items-center gap-1.5 rounded-full border border-primary/40 bg-background/75 px-2.5 py-1 text-primary backdrop-blur-sm shadow-sm"
    >
      <ShieldCheck className="h-3.5 w-3.5" />
      <span className="text-[10px] font-semibold uppercase tracking-[0.18em]">NaviMotion</span>
    </div>
  );
}

// Slika se prikazuje cijela (object-contain) na čistoj svijetloj podlozi.
function CarImage({ car, className, hoverZoom = false }: { car: Car; className: string; hoverZoom?: boolean }) {
  const [broken, setBroken] = useState(false);
  if (!car.image || broken) {
    return (
      <div className={`${className} relative flex flex-col items-center justify-center gap-2 bg-muted text-muted-foreground`}>
        <CarFront className="h-10 w-10" />
        <span className="text-xs">Fotografija uskoro</span>
        <Watermark />
      </div>
    );
  }
  return (
    <div className={`${className} relative overflow-hidden bg-white flex items-center justify-center p-2`}>
      <img
        src={car.image}
        alt={car.title}
        loading="lazy"
        onError={() => setBroken(true)}
        className="w-full h-full object-contain mix-blend-multiply [clip-path:inset(24%_0_12%_0)] -translate-y-[6%] scale-110"
      />
      <Watermark />
    </div>
  );
}

function Spec({ icon: Icon, label, value }: { icon: typeof Calendar; label: string; value: string }) {
  return (
    <div className="flex items-start gap-2">
      <Icon className="h-4 w-4 mt-0.5 text-accent shrink-0" />
      <div className="min-w-0">
        <p className="text-[11px] uppercase tracking-wide text-muted-foreground">{label}</p>
        <p className="text-sm font-semibold text-foreground truncate">{value}</p>
      </div>
    </div>
  );
}

const Automobili = () => {
  const [selected, setSelected] = useState<Car | null>(null);
  const [filters, setFilters] = useState<Filters>(EMPTY_CAR_FILTERS);
  const [sort, setSort] = useState<CarSort>("default");
  const [limit, setLimit] = useState(PAGE);
  const [sheetOpen, setSheetOpen] = useState(false);

  const { data, isLoading, isError } = useQuery({ queryKey: ["cars"], queryFn: fetchCars, staleTime: 60_000 });

  const cars = useMemo(() => data ?? [], [data]);
  const results = useMemo(() => sortCarList(filterCars(cars, filters), sort), [cars, filters, sort]);
  const active = countActiveFilters(filters);

  useEffect(() => setLimit(PAGE), [filters, sort]);

  const filterPanel = <CarFilters filters={filters} onChange={setFilters} />;

  return (
    <div className="min-h-screen bg-background">
      <SEOHead
        title="Rabljeni Automobili Split - Ponuda Vozila | NaviMotion"
        description="Pregledajte aktualnu ponudu rabljenih automobila u NaviMotionu, Split i Kaštel Lukšić. Filtrirajte po marki, tipu vozila, godištu i kilometraži."
        canonical="https://navimotion.hr/automobili"
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "NaviMotion ponuda vozila",
          url: "https://navimotion.hr/automobili",
          numberOfItems: cars.length,
          itemListElement: cars.slice(0, 50).map((c, i) => ({
            "@type": "ListItem",
            position: i + 1,
            item: {
              "@type": "Car",
              name: c.title,
              brand: c.brand,
              modelDate: c.year ? String(c.year) : undefined,
              image: c.image ?? undefined,
              mileageFromOdometer: c.mileage != null ? { "@type": "QuantitativeValue", value: c.mileage, unitCode: "KMT" } : undefined,
            },
          })),
        }}
      />
      <Navigation />

      <main className="pt-20">
        <section className="bg-muted/50 border-b border-border">
          <div className="container mx-auto px-4 py-8 md:py-10">
            <nav className="text-sm text-muted-foreground mb-2" aria-label="Putanja">
              <Link to="/" className="hover:text-accent">Početna</Link> <span className="mx-1">›</span> Automobili
            </nav>
            <h1 className="text-3xl md:text-4xl font-bold text-foreground">Ponuda vozila</h1>
            <p className="text-muted-foreground mt-1">
              {isLoading ? "Učitavanje ponude..." : `${cars.length.toLocaleString("hr-HR")} vozila u ponudi`}
            </p>
          </div>
        </section>

        <div className="container mx-auto px-4 py-8 pb-20">
          <div className="grid lg:grid-cols-[280px_1fr] gap-8">
            <aside className="hidden lg:block">
              <div className="sticky top-24 bg-card border border-border rounded-lg p-4 max-h-[calc(100vh-7rem)] overflow-y-auto">
                {filterPanel}
              </div>
            </aside>

            <section>
              <QuickFilters cars={cars} filters={filters} onChange={setFilters} />
              <div className="flex flex-wrap items-center gap-3 pb-4 mb-6 border-b border-border">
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
                <div className="ml-auto w-full sm:w-60">
                  <Select value={sort} onValueChange={(v) => setSort(v as CarSort)}>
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

              {isLoading ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                  {Array.from({ length: 6 }).map((_, i) => (
                    <Card key={i} className="overflow-hidden">
                      <Skeleton className="aspect-[4/3] w-full rounded-none" />
                      <CardContent className="p-4 space-y-3">
                        <Skeleton className="h-5 w-3/4" />
                        <Skeleton className="h-10 w-full" />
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
                        ? "Trenutno nema vozila u ponudi"
                        : "Nema vozila za odabrane filtre"}
                  </h2>
                  <p className="text-muted-foreground mb-6">
                    {cars.length > 0
                      ? "Promijenite filtre ili nas nazovite – pronaći ćemo vozilo po vašoj želji."
                      : "Nova vozila uskoro stižu. Nazovite nas za aktualnu ponudu."}
                  </p>
                  <div className="flex flex-wrap justify-center gap-3">
                    {cars.length > 0 && active > 0 && (
                      <Button variant="outline" onClick={() => setFilters(EMPTY_CAR_FILTERS)}>Očisti filtre</Button>
                    )}
                    <Button asChild className="bg-accent text-accent-foreground hover:bg-accent/90 gap-2">
                      <a href={`tel:${PHONE}`}><Phone className="h-4 w-4" /> {PHONE_LABEL}</a>
                    </Button>
                  </div>
                </div>
              ) : (
                <>
                  <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                    {results.slice(0, limit).map((car) => (
                      <Card
                        key={car.id}
                        role="button"
                        tabIndex={0}
                        onClick={() => setSelected(car)}
                        onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && setSelected(car)}
                        className="overflow-hidden group bg-card flex flex-col cursor-pointer transition-all duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-premium)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                      >
                        <div className="relative overflow-hidden">
                          <div className="relative w-full aspect-[4/3] bg-white rounded-t-xl overflow-hidden flex items-center justify-center p-2 border-b border-gray-100">
                            {/* Main Car Image with blend mode to drop its background */}
                            <img
                              src={car.image ?? undefined}
                              alt={car.title}
                              className="w-full h-full object-contain mix-blend-multiply [clip-path:inset(24%_0_12%_0)] -translate-y-[6%] scale-110"
                              loading="lazy"
                            />
                            {/* Anchored Database Number Badge */}
                            <div className="absolute top-3 left-3 bg-black/80 backdrop-blur-sm text-white text-sm font-bold w-8 h-8 flex items-center justify-center rounded-full z-10 border border-white/20 shadow-md">
                              {car.car_number}
                            </div>
                            {/* NaviMotion Logo / Watermark Placeholder */}
                            <div className="absolute bottom-3 right-3 bg-black text-white text-xs font-bold px-3 py-1.5 rounded shadow-lg tracking-wider">
                              NaviMotion
                            </div>
                          </div>
                          <Badge className="absolute top-4 left-14 bg-primary/90 text-primary-foreground">{car.brand}</Badge>
                          {car.vehicleType && (
                            <Badge className="absolute top-3 right-3 bg-accent text-accent-foreground">{car.vehicleType}</Badge>
                          )}
                        </div>
                        <CardContent className="p-4 flex-1 flex flex-col gap-4">
                          <h3 className="font-bold text-lg text-foreground line-clamp-2" title={car.title}>{car.title}</h3>
                          <dl className="mt-auto pt-3 border-t border-border space-y-2 text-sm">
                            {[
                              { icon: Calendar, label: "Godište", value: fmtYear(car.year) },
                              { icon: Gauge, label: "Kilometraža", value: fmtKm(car.mileage) },
                              { icon: Tag, label: "Tip vozila", value: car.vehicleType ?? "Nije navedeno" },
                            ].map(({ icon: Icon, label, value }) => (
                              <div key={label} className="flex items-center gap-2">
                                <Icon className="h-4 w-4 text-accent shrink-0" />
                                <dt className="text-muted-foreground">{label}</dt>
                                <dd className="ml-auto font-semibold text-foreground text-right">{value}</dd>
                              </div>
                            ))}
                          </dl>
                          <Button variant="outline" className="w-full group-hover:border-accent group-hover:text-accent">
                            Pogledaj detalje
                          </Button>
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
                <Button variant="outline" size="lg" className="gap-2" onClick={() => window.open("https://www.facebook.com/profile.php?id=61581104423446&locale=hr_HR", "_blank")}>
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
          <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
            {selected && (
              <div className="space-y-5">
                <DialogTitle className="text-2xl md:text-3xl font-bold text-foreground pr-6">{selected.title}</DialogTitle>
                {selected.vehicleType && <Badge className="bg-accent text-accent-foreground">{selected.vehicleType}</Badge>}
                <CarImage car={selected} className="w-full aspect-[16/10] rounded-lg" />
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 bg-muted/50 rounded-lg p-4">
                  <Spec icon={Calendar} label="Godište" value={fmtYear(selected.year)} />
                  <Spec icon={Gauge} label="Kilometraža" value={fmtKm(selected.mileage)} />
                  <Spec icon={Tag} label="Tip vozila" value={selected.vehicleType ?? "Nije navedeno"} />
                  <Spec icon={Hash} label="Šifra oglasa" value={selected.id.startsWith("car-") ? "-" : selected.id} />
                </div>
                <Button asChild className="w-full bg-accent text-accent-foreground hover:bg-accent/90 gap-2">
                  <a href={`tel:${PHONE}`}><Phone className="h-4 w-4" /> Nazovite nas {PHONE_LABEL}</a>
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
