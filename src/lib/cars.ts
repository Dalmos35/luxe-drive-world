import { carsDb } from "@/integrations/external/carsClient";

export type CarRow = {
  ad_id: string | null;
  brand_model: string | null;
  year: string | null;
  mileage: string | null;
  image_url: string | null;
  vehicle_type?: string | null;
  gearbox?: string | null;
  transmition?: string | null;
  transmission?: string | null;
};

export type Car = {
  id: string;
  title: string;
  brand: string;
  year: number | null;
  mileage: number | null;
  image: string | null;
  gearbox: string;
  vehicleType: string | null;
};

export type CarFilters = {
  q: string;
  brands: string[];
  yearFrom: string;
  yearTo: string;
  kmMax: string;
  gearboxes: string[];
};

export type CarSort = "default" | "year_desc" | "year_asc" | "km_asc" | "km_desc";

export const EMPTY_CAR_FILTERS: CarFilters = { q: "", brands: [], yearFrom: "", yearTo: "", kmMax: "", gearboxes: [] };

const MULTI_WORD_BRANDS = ["Mercedes-Benz", "Mercedes Benz", "Land Rover", "Alfa Romeo", "Aston Martin", "Rolls Royce", "Rolls-Royce"];

export const brandOf = (title: string) => {
  const t = title.trim();
  const multi = MULTI_WORD_BRANDS.find((b) => t.toLowerCase().startsWith(b.toLowerCase()));
  if (multi) return multi === "Mercedes Benz" ? "Mercedes-Benz" : multi;
  const first = t.split(/\s+/)[0] ?? "";
  return first ? first.charAt(0).toUpperCase() + first.slice(1) : "Ostalo";
};

const toInt = (v: string | null) => {
  if (!v) return null;
  const digits = v.replace(/[^\d]/g, "");
  return digits ? Number(digits) : null;
};

const toYear = (v: string | null) => {
  const m = v?.match(/(19|20)\d{2}/);
  return m ? Number(m[0]) : null;
};

const GEAR: Record<string, string> = {
  automatic: "Automatski",
  automatik: "Automatski",
  automatic_gear: "Automatski",
  auto: "Automatski",
  automatski: "Automatski",
  manual: "Ručni",
  manual_gear: "Ručni",
  schaltgetriebe: "Ručni",
  ručni: "Ručni",
  rucni: "Ručni",
  semiautomatic: "Poluautomatski",
  semiautomatic_gear: "Poluautomatski",
  halbautomatik: "Poluautomatski",
};

export const gearboxLabel = (v: string | null) => {
  const k = (v ?? "").trim().toLowerCase();
  if (!k) return "Nije navedeno";
  return GEAR[k] ?? v!.trim();
};

export const mapRow = (r: CarRow, i: number): Car => {
  const title = (r.brand_model ?? "").trim() || "Vozilo";
  return {
    id: r.ad_id?.trim() || `car-${i}`,
    title,
    brand: brandOf(title),
    year: toYear(r.year),
    mileage: toInt(r.mileage),
    image: r.image_url?.trim() || null,
    gearbox: gearboxLabel(r.gearbox ?? r.transmition ?? r.transmission ?? null),
    vehicleType: r.vehicle_type?.trim() || null,
  };
};

export async function fetchCars(): Promise<Car[]> {
  const { data, error } = await carsDb.from("cars").select("*");
  if (error) throw error;
  return (data as CarRow[]).map(mapRow);
}

const num = (v: string) => {
  const n = Number(v.replace(/[.\s]/g, ""));
  return v.trim() !== "" && Number.isFinite(n) ? n : null;
};

export const countActiveFilters = (f: CarFilters) =>
  [f.q, f.yearFrom, f.yearTo, f.kmMax].filter((v) => v.trim()).length + f.brands.length + f.gearboxes.length;

export function filterCars(cars: Car[], f: CarFilters, ignore?: "brands" | "gearboxes"): Car[] {
  const yFrom = num(f.yearFrom);
  const yTo = num(f.yearTo);
  const kMax = num(f.kmMax);
  const q = f.q.trim().toLowerCase();
  return cars.filter((c) => {
    if (ignore !== "brands" && f.brands.length && !f.brands.includes(c.brand)) return false;
    if (ignore !== "gearboxes" && f.gearboxes.length && !f.gearboxes.includes(c.gearbox)) return false;
    if (yFrom != null && (c.year == null || c.year < yFrom)) return false;
    if (yTo != null && (c.year == null || c.year > yTo)) return false;
    if (kMax != null && (c.mileage == null || c.mileage > kMax)) return false;
    if (q && !c.title.toLowerCase().includes(q)) return false;
    return true;
  });
}

export function sortCarList(cars: Car[], sort: CarSort): Car[] {
  const out = [...cars];
  const nn = (v: number | null, f: number) => (v == null ? f : v);
  switch (sort) {
    case "year_desc":
      return out.sort((a, b) => nn(b.year, 0) - nn(a.year, 0));
    case "year_asc":
      return out.sort((a, b) => nn(a.year, Infinity) - nn(b.year, Infinity));
    case "km_asc":
      return out.sort((a, b) => nn(a.mileage, Infinity) - nn(b.mileage, Infinity));
    case "km_desc":
      return out.sort((a, b) => nn(b.mileage, -Infinity) - nn(a.mileage, -Infinity));
    default:
      return out;
  }
}

export function tally(cars: Car[], key: (c: Car) => string) {
  const m = new Map<string, number>();
  for (const c of cars) m.set(key(c), (m.get(key(c)) ?? 0) + 1);
  return [...m.entries()].sort((a, b) => a[0].localeCompare(b[0], "hr"));
}
