import { createClient } from "npm:@supabase/supabase-js@2";

const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};
const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { ...cors, "Content-Type": "application/json" } });

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: cors });
  try {
    const url = Deno.env.get("SUPABASE_URL")!;
    const service = createClient(url, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
    const token = (req.headers.get("Authorization") ?? "").replace("Bearer ", "");
    const { data: userData, error: userErr } = await service.auth.getUser(token);
    if (userErr || !userData.user) return json({ error: "Niste prijavljeni." }, 401);
    const { data: role } = await service
      .from("user_roles").select("role").eq("user_id", userData.user.id).eq("role", "admin").maybeSingle();
    if (!role) return json({ error: "Samo administrator salona može izrađivati nacrte." }, 403);

    const { topic, keyPoints, keyword, category, length } = await req.json();
    if (!topic || typeof topic !== "string") return json({ error: "Unesite temu članka." }, 400);

    const apiKey = Deno.env.get("LOVABLE_API_KEY");
    if (!apiKey) return json({ error: "AI nije konfiguriran." }, 500);

    const instructions = `Ti si urednik bloga NaviMotion j.d.o.o., salona premium rabljenih automobila (Mercedes-Benz, BMW, Audi, Porsche, Volvo) sa sjedištem u Splitu i prodajnim salonom u Ulici Marka Kazotića 8A, Kaštel Lukšić. Usluge: prodaja, otkup, najam standardnih vozila, uvoz iz EU.
Piši na hrvatskom jeziku, prirodno i stručno, SEO optimizirano za lokalno tržište (Split, Dalmacija).
Ne izmišljaj konkretne podatke o salonu (cijene vozila, jamstva, brojke) koji nisu navedeni u ključnim podacima.
Vrati ISKLJUČIVO sljedeći format:
NASLOV: ...
SEO NASLOV: ... (do 60 znakova)
META OPIS: ... (do 155 znakova)
SAŽETAK: ... (1-2 rečenice)
KATEGORIJA: ...
---
Tijelo članka u markdownu: koristi samo "## " i "### " naslove, "- " liste, **podebljano** i poveznice [tekst](/putanja). Na kraj dodaj sekciju s poveznicama na /automobili i /#contact.`;
    const input = `Tema: ${topic}
Ključna riječ: ${keyword || "(odaberi sam)"}
Kategorija: ${category || "(odaberi sam)"}
Željena duljina: ${length || "oko 700 riječi"}
Ključni podaci:
${keyPoints || "(nema)"}`;

    const res = await fetch("https://ai.gateway.lovable.dev/v1/responses", {
      method: "POST",
      signal: req.signal,
      headers: { "Content-Type": "application/json", "Lovable-API-Key": apiKey, "X-Lovable-AIG-SDK": "fetch" },
      body: JSON.stringify({
        model: "openai/gpt-6-astra",
        instructions,
        input,
        stream: true,
        store: false,
        reasoning: { effort: "medium", summary: "auto" },
        include: ["reasoning.encrypted_content"],
      }),
    });
    if (!res.ok || !res.body) {
      const t = await res.text();
      console.error("gateway", res.status, t);
      let msg = "Izrada nacrta nije uspjela. Pokušajte kasnije.";
      if (res.status === 429) msg = "Previše zahtjeva, pokušajte za minutu.";
      if (res.status === 402) msg = "Nema dovoljno AI kredita. Dodajte kredite u postavkama radnog prostora.";
      try { const j = JSON.parse(t); if (res.status === 403 && j?.error?.message) msg = j.error.message; } catch { /* ignore */ }
      return json({ error: msg }, res.status);
    }

    const reader = res.body.getReader();
    const dec = new TextDecoder();
    let buf = "", text = "", streamErr = "";
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      buf += dec.decode(value, { stream: true });
      const lines = buf.split("\n");
      buf = lines.pop() ?? "";
      for (const line of lines) {
        if (!line.startsWith("data:")) continue;
        const d = line.slice(5).trim();
        if (!d || d === "[DONE]") continue;
        try {
          const ev = JSON.parse(d);
          if (ev.type === "response.output_text.delta") text += ev.delta;
          else if (ev.type === "error" || ev.type === "response.failed")
            streamErr = ev.error?.message ?? ev.response?.error?.message ?? "Greška";
        } catch { /* partial */ }
      }
    }
    if (!text.trim()) return json({ error: streamErr || "Model nije vratio tekst." }, 502);
    return json({ draft: text });
  } catch (e) {
    if (req.signal.aborted) return new Response(null, { status: 499 });
    console.error(e);
    return json({ error: "Neočekivana greška." }, 500);
  }
});
