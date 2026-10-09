import { corsHeaders } from "npm:@supabase/supabase-js@2/cors";
import { createClient } from "npm:@supabase/supabase-js@2";
import { z } from "npm:zod@3";

const Body = z.object({
  ime: z.string().trim().min(2).max(100),
  telefon: z.string().trim().min(6).max(30),
  email: z.string().trim().email().max(255).optional().or(z.literal("")),
  marka: z.string().trim().min(1).max(60),
  model: z.string().trim().min(1).max(60),
  godina: z.number().int().min(1980).max(2100),
  kilometraza: z.number().int().min(0).max(2000000),
  snaga_kw: z.number().int().min(0).max(2000).nullable().optional(),
  procjena_eur: z.number().int().min(0).max(10000000).nullable().optional(),
  napomena: z.string().trim().max(1000).optional(),
});

const json = (b: unknown, status = 200) =>
  new Response(JSON.stringify(b), { status, headers: { ...corsHeaders, "Content-Type": "application/json" } });

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (req.method !== "POST") return json({ error: "Method not allowed" }, 405);
  let raw: unknown;
  try { raw = await req.json(); } catch { return json({ error: "Neispravan zahtjev" }, 400); }
  const p = Body.safeParse(raw);
  if (!p.success) return json({ error: p.error.flatten().fieldErrors }, 400);

  const supabase = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);

  // jednostavno ograničenje: max 5 zahtjeva s istog broja u sat vremena
  const since = new Date(Date.now() - 3600_000).toISOString();
  const { count } = await supabase.from("otkup_requests").select("id", { count: "exact", head: true })
    .eq("telefon", p.data.telefon).gte("created_at", since);
  if ((count ?? 0) >= 5) return json({ error: "Previše zahtjeva, pokušajte kasnije." }, 429);

  const { data, error } = await supabase.from("otkup_requests")
    .insert({ ...p.data, email: p.data.email || null }).select("id").single();
  if (error) { console.error(error); return json({ error: "Spremanje nije uspjelo" }, 500); }
  return json({ ok: true, id: data.id });
});
