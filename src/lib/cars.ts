import { carsDb } from "@/integrations/external/carsClient";

export type CarRow = {
  ad_id: string | null;
  brand_model: string | null;
  year: string | null;
  mileage: string | null;
  image_url: string | null;
  vehicle_type: string | null;
  car_number: number | null;
};

export type Car = {
  id: string;
  title: string;
  brand: string;
  year: number | null;
  mileage: number | null;
  image: string | null;
  vehicleType: string | null;
  car_number: number | null;
};

export type CarFilters = {
  q: string;
  brands: string[];
  yearFrom: string;
  yearTo: string;
  kmMax: string;
  vehicleTypes: string[];
};

export type CarSort = "default" | "year_desc" | "year_asc" | "km_asc" | "km_desc";

export const EMPTY_CAR_FILTERS: CarFilters = { q: "", brands: [], yearFrom: "", yearTo: "", kmMax: "", vehicleTypes: [] };

export const BRAND_OPTIONS = ["Audi", "Skoda", "Toyota", "Hyundai", "BMW", "Mercedes-Benz", "Volvo", "Porsche", "Jaguar", "Land Rover/Range Rover"];

const BRAND_ALIASES: [string, string][] = [
  ["land rover", "Land Rover/Range Rover"],
  ["range rover", "Land Rover/Range Rover"],
  ["landrover", "Land Rover/Range Rover"],
  ["mercedes", "Mercedes-Benz"],
  ["škoda", "Skoda"],
  ["skoda", "Skoda"],
  ["bmw", "BMW"],
  ["audi", "Audi"],
  ["toyota", "Toyota"],
  ["hyundai", "Hyundai"],
  ["volvo", "Volvo"],
  ["porsche", "Porsche"],
  ["jaguar", "Jaguar"],
  ["alfa romeo", "Alfa Romeo"],
  ["aston martin", "Aston Martin"],
];

export const brandOf = (title: string) => {
  const t = title.trim().toLowerCase();
  const hit = BRAND_ALIASES.find(([a]) => t.startsWith(a));
  if (hit) return hit[1];
  const first = title.trim().split(/\s+/)[0] ?? "";
  return first ? first.charAt(0).toUpperCase() + first.slice(1) : "Ostalo";
};

// Kilometraža može biti samo broj ("32152") ili cijeli opis s mobile.de
// ("Accident-free • FR 11/2024 • 32,152 km • 210 kW (286 hp) • Diesel").
export const toKm = (v: string | null) => {
  if (!v) return null;
  const withKm = v.match(/(\d[\d.,\s]*)\s*km\b/i);
  const raw = withKm ? withKm[1] : /^[\d.,\s]+$/.test(v.trim()) ? v : null;
  if (!raw) return null;
  const digits = raw.replace(/[^\d]/g, "");
  return digits ? Number(digits) : null;
};

const yearIn = (v: string | null | undefined) => {
  if (!v) return null;
  const fr = v.match(/\bFR\s*(?:\d{1,2}\/)?((?:19|20)\d{2})\b/i);
  if (fr) return Number(fr[1]);
  const m = v.match(/\b(19|20)\d{2}\b/);
  return m ? Number(m[0]) : null;
};

// Godište iz stupca "year"; ako je "N/A", uzima se prva registracija (FR MM/GGGG) iz opisa.
export const toYear = (year: string | null, details: string | null) => {
  const fromYear = yearIn(year);
  if (fromYear) return fromYear;
  const fr = details?.match(/\bFR\s*(?:\d{1,2}\/)?((?:19|20)\d{2})\b/i);
  return fr ? Number(fr[1]) : null;
};

export const mapRow = (r: CarRow, i: number): Car => {
  const title = (r.brand_model ?? "").replace(/\s*\n\s*/g, " ").trim() || "Vozilo";
  return {
    id: r.ad_id?.trim() || `car-${i}`,
    title,
    brand: brandOf(title),
    year: toYear(r.year, r.mileage),
    mileage: toKm(r.mileage),
    image: r.image_url?.trim() || null,
    car_number: r.car_number ?? null,
    vehicleType: /^(nepoznato|n\/a|unknown|-)?$/i.test(r.vehicle_type?.trim() ?? "") ? null : r.vehicle_type!.trim(),
  };
};

export async function fetchCars(): Promise<Car[]> {
  const { data, error } = await carsDb.from("cars").select("ad_id, brand_model, year, mileage, image_url, vehicle_type, car_number");
  if (error) throw error;
  return (data as CarRow[]).map(mapRow);
}

const num = (v: string) => {
  const n = Number(v.replace(/[.\s]/g, ""));
  return v.trim() !== "" && Number.isFinite(n) ? n : null;
};

export const countActiveFilters = (f: CarFilters) =>
  [f.q, f.yearFrom, f.yearTo, f.kmMax].filter((v) => v.trim()).length + f.brands.length + f.vehicleTypes.length;

export function filterCars(cars: Car[], f: CarFilters, ignore?: "brands" | "vehicleTypes"): Car[] {
  const yFrom = num(f.yearFrom);
  const yTo = num(f.yearTo);
  const kMax = num(f.kmMax);
  const q = f.q.trim().toLowerCase();
  return cars.filter((c) => {
    if (ignore !== "brands" && f.brands.length && !f.brands.includes(c.brand)) return false;
    if (ignore !== "vehicleTypes" && f.vehicleTypes.length && !f.vehicleTypes.includes(c.vehicleType ?? "")) return false;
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
