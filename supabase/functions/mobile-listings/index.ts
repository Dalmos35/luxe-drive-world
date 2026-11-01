import { corsHeaders } from "npm:@supabase/supabase-js@2/cors";

// Marke koje prikazujemo na stranici Automobili
const MAKES = ["BMW", "MERCEDES-BENZ", "PORSCHE", "VOLVO", "JAGUAR"];
const API = "https://services.mobile.de/search-api/search";

const json = (b: unknown, status = 200) =>
  new Response(JSON.stringify(b), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json", "Cache-Control": "public, max-age=300" },
  });

type Img = Record<string, string>;
const pickImg = (i: Img) => i?.xxl || i?.xl || i?.l || i?.uri || i?.url || i?.m || null;

// deno-lint-ignore no-explicit-any
const normalize = (ad: any) => {
  const reg = String(ad.firstRegistration ?? "");
  const images = Array.isArray(ad.images) ? ad.images.map(pickImg).filter(Boolean) : [];
  const price = Number(ad.price?.consumerPriceGross ?? ad.price?.consumerPriceNet ?? 0) || null;
  return {
    id: String(ad.mobileAdId),
    make: String(ad.make ?? ""),
    model: String(ad.model ?? ""),
    title: String(ad.modelDescription || ad.model || ""),
    year: reg.length >= 4 ? Number(reg.slice(0, 4)) : null,
    mileage: typeof ad.mileage === "number" ? ad.mileage : null,
    fuel: ad.fuel ? String(ad.fuel) : null,
    plugin: Boolean(ad.hybridPlugin),
    powerKw: typeof ad.power === "number" ? ad.power : null,
    gearbox: ad.gearbox ? String(ad.gearbox) : null,
    price,
    description: String(ad.plainTextDescription ?? "").slice(0, 2000),
    images,
  };
};

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });

  const user = Deno.env.get("MOBILE_DE_API_USERNAME");
  const pass = Deno.env.get("MOBILE_DE_API_PASSWORD");
  if (!user || !pass) return json({ configured: false, cars: [] });

  const auth = "Basic " + btoa(`${user}:${pass}`);
  try {
    const results = await Promise.all(
      MAKES.map(async (make) => {
        const qs = new URLSearchParams({
          classification: `refdata/classes/Car/makes/${make}`,
          "page.size": "100",
          "sort.field": "modificationTime",
          "sort.order": "DESCENDING",
        });
        const r = await fetch(`${API}?${qs}`, {
          headers: { Authorization: auth, Accept: "application/vnd.de.mobile.api+json", "Accept-Language": "de" },
        });
        if (!r.ok) {
          const body = await r.text();
          console.error(`mobile.de ${make} [${r.status}]: ${body.slice(0, 500)}`);
          throw new Error(`mobile.de [${r.status}]`);
        }
        const data = await r.json();
        return (data.ads ?? []).map(normalize);
      }),
    );
    const cars = results.flat().filter((c) => c.images.length > 0);
    return json({ configured: true, cars });
  } catch (e) {
    console.error(e);
    return json({ configured: true, error: "Ponudu trenutno nije moguće učitati", cars: [] }, 502);
  }
});
