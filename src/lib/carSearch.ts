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

export type Filters = {
  q: string;
  makes: string[];
  models: string[];
  priceMin: string;
  priceMax: string;
  yearFrom: string;
  yearTo: string;
  kmMax: string;
  powerMin: string;
  fuels: string[];
  gearboxes: string[];
};

export type SortKey = "newest" | "price_asc" | "price_desc" | "km_asc" | "year_desc";

export const EMPTY_FILTERS: Filters = {
  q: "",
  makes: [],
  models: [],
  priceMin: "",
  priceMax: "",
  yearFrom: "",
  yearTo: "",
  kmMax: "",
  powerMin: "",
  fuels: [],
  gearboxes: [],
};

export const BRANDS = ["BMW", "Mercedes-Benz", "Porsche", "Volvo", "Jaguar"];

export const brandName = (make: string) =>
  BRANDS.find((b) => b.toUpperCase() === make.toUpperCase()) ?? make;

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

export const fuelLabel = (c: Pick<Listing, "fuel" | "plugin">) =>
  c.plugin ? "Plug-In Hibrid" : c.fuel ? FUEL[c.fuel] ?? c.fuel : "-";

const GEAR: Record<string, string> = {
  MANUAL_GEAR: "Ručni",
  AUTOMATIC_GEAR: "Automatski",
  SEMIAUTOMATIC_GEAR: "Poluautomatski",
};

export const gearLabel = (g: string | null) => (g ? GEAR[g] ?? g : "-");

const num = (v: string) => {
  const n = Number(v.replace(/\./g, "").replace(",", "."));
  return v.trim() !== "" && Number.isFinite(n) ? n : null;
};

export const countActive = (f: Filters) =>
  [f.q, f.priceMin, f.priceMax, f.yearFrom, f.yearTo, f.kmMax, f.powerMin].filter((v) => v.trim()).length +
  f.makes.length +
  f.models.length +
  f.fuels.length +
  f.gearboxes.length;

/** Filters ignoring a given facet – used to compute counts for that facet. */
export function applyFilters(cars: Listing[], f: Filters, ignore?: keyof Filters): Listing[] {
  const pMin = num(f.priceMin);
  const pMax = num(f.priceMax);
  const yFrom = num(f.yearFrom);
  const yTo = num(f.yearTo);
  const kMax = num(f.kmMax);
  const pwMin = num(f.powerMin);
  const q = f.q.trim().toLowerCase();

  return cars.filter((c) => {
    const make = brandName(c.make);
    if (ignore !== "makes" && f.makes.length && !f.makes.includes(make)) return false;
    if (ignore !== "models" && f.models.length && !f.models.includes(`${make}|${c.model}`)) return false;
    if (ignore !== "fuels" && f.fuels.length && !f.fuels.includes(fuelLabel(c))) return false;
    if (ignore !== "gearboxes" && f.gearboxes.length && !f.gearboxes.includes(gearLabel(c.gearbox))) return false;
    if (pMin != null && (c.price == null || c.price < pMin)) return false;
    if (pMax != null && (c.price == null || c.price > pMax)) return false;
    if (yFrom != null && (c.year == null || c.year < yFrom)) return false;
    if (yTo != null && (c.year == null || c.year > yTo)) return false;
    if (kMax != null && (c.mileage == null || c.mileage > kMax)) return false;
    if (pwMin != null && (c.powerKw == null || c.powerKw * 1.36 < pwMin)) return false;
    if (q && !`${make} ${c.model} ${c.title}`.toLowerCase().includes(q)) return false;
    return true;
  });
}

export function sortCars(cars: Listing[], sort: SortKey): Listing[] {
  const out = [...cars];
  const nn = (v: number | null, fallback: number) => (v == null ? fallback : v);
  switch (sort) {
    case "price_asc":
      return out.sort((a, b) => nn(a.price, Infinity) - nn(b.price, Infinity));
    case "price_desc":
      return out.sort((a, b) => nn(b.price, -Infinity) - nn(a.price, -Infinity));
    case "km_asc":
      return out.sort((a, b) => nn(a.mileage, Infinity) - nn(b.mileage, Infinity));
    case "year_desc":
      return out.sort((a, b) => nn(b.year, 0) - nn(a.year, 0));
    default:
      return out;
  }
}

export function countBy<T extends string>(cars: Listing[], key: (c: Listing) => T) {
  const m = new Map<T, number>();
  for (const c of cars) m.set(key(c), (m.get(key(c)) ?? 0) + 1);
  return m;
}
