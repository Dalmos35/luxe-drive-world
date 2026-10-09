import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Gauge, Info } from "lucide-react";

// Okvirne cijene novog vozila (€) po modelu — pojednostavljeni model procjene
const MODELI: Record<string, Record<string, number>> = {
  Audi: { A3: 35000, A4: 45000, A6: 60000, Q3: 42000, Q5: 58000, Q7: 80000 },
  BMW: { "Serija 1": 34000, "Serija 3": 47000, "Serija 5": 62000, X1: 43000, X3: 58000, X5: 85000 },
  "Mercedes-Benz": { "A klasa": 35000, "C klasa": 48000, "E klasa": 63000, GLA: 43000, GLC: 60000, GLE: 85000 },
  Porsche: { Macan: 80000, Cayenne: 110000, Panamera: 120000, "911": 130000 },
  Volvo: { XC40: 42000, XC60: 60000, XC90: 80000, S60: 48000, V60: 50000 },
  Volkswagen: { Polo: 22000, Golf: 30000, Passat: 40000, Tiguan: 40000, Touareg: 75000 },
  Škoda: { Fabia: 19000, Octavia: 29000, Superb: 40000, Kodiaq: 42000 },
  Toyota: { Yaris: 21000, Corolla: 28000, "C-HR": 32000, RAV4: 42000 },
  Renault: { Clio: 19000, Megane: 26000, Captur: 25000 },
  Peugeot: { "208": 20000, "308": 28000, "3008": 36000, "5008": 40000 },
};

const GODINE = Array.from({ length: 30 }, (_, i) => new Date().getFullYear() - i);

export function procijeni(novo: number, godina: number, km: number, kw: number) {
  const starost = Math.max(0, new Date().getFullYear() - godina);
  // prva godina -20%, zatim ~12% godišnje, uz donju granicu
  let v = novo * (starost === 0 ? 0.88 : 0.8 * Math.pow(0.88, starost - 1));
  const ocekivaniKm = Math.max(starost, 1) * 18000;
  const razlika = (km - ocekivaniKm) / 10000;
  v *= Math.min(1.15, Math.max(0.6, 1 - razlika * 0.025));
  if (kw > 0) v *= Math.min(1.12, Math.max(0.9, 1 + (kw - 110) / 1500));
  v = Math.max(v, 1000);
  return { min: Math.round((v * 0.9) / 100) * 100, max: Math.round((v * 1.1) / 100) * 100, mid: Math.round(v / 100) * 100 };
}

const fmt = (n: number) => n.toLocaleString("hr-HR") + " €";

const ProcjenaCalculator = () => {
  const [marka, setMarka] = useState("");
  const [model, setModel] = useState("");
  const [godina, setGodina] = useState(String(new Date().getFullYear() - 5));
  const [km, setKm] = useState("");
  const [kw, setKw] = useState("");
  const [rez, setRez] = useState<ReturnType<typeof procijeni> | null>(null);

  const moze = marka && model && godina && km;

  const izracunaj = () => {
    if (!moze) return;
    setRez(procijeni(MODELI[marka][model], parseInt(godina), parseFloat(km) || 0, parseFloat(kw) || 0));
  };

  return (
    <Card className="bg-card border-border">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-foreground">
          <Gauge className="h-5 w-5 text-accent" />
          Procjena vrijednosti automobila
        </CardTitle>
        <p className="text-sm text-muted-foreground">Pet osnovnih podataka · besplatno · bez registracije</p>
      </CardHeader>
      <CardContent className="space-y-5">
        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <Label>Marka</Label>
            <Select value={marka} onValueChange={(v) => { setMarka(v); setModel(""); setRez(null); }}>
              <SelectTrigger className="mt-1"><SelectValue placeholder="Odaberite marku" /></SelectTrigger>
              <SelectContent>
                {Object.keys(MODELI).map((m) => <SelectItem key={m} value={m}>{m}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label>Model</Label>
            <Select value={model} onValueChange={(v) => { setModel(v); setRez(null); }} disabled={!marka}>
              <SelectTrigger className="mt-1"><SelectValue placeholder={marka ? "Odaberite model" : "Prvo odaberite marku"} /></SelectTrigger>
              <SelectContent>
                {marka && Object.keys(MODELI[marka]).map((m) => <SelectItem key={m} value={m}>{m}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label>Godina</Label>
            <Select value={godina} onValueChange={(v) => { setGodina(v); setRez(null); }}>
              <SelectTrigger className="mt-1"><SelectValue /></SelectTrigger>
              <SelectContent>
                {GODINE.map((g) => <SelectItem key={g} value={String(g)}>{g}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label htmlFor="proc-km">Kilometraža</Label>
            <Input id="proc-km" type="number" min={0} placeholder="npr. 120000" className="mt-1" value={km} onChange={(e) => { setKm(e.target.value); setRez(null); }} />
          </div>
          <div className="sm:col-span-2">
            <Label htmlFor="proc-kw">Snaga (kW)</Label>
            <Input id="proc-kw" type="number" min={0} placeholder="npr. 140" className="mt-1" value={kw} onChange={(e) => { setKw(e.target.value); setRez(null); }} />
          </div>
        </div>

        <Button onClick={izracunaj} disabled={!moze} className="w-full" size="lg">
          Izračunaj procjenu
        </Button>

        {rez && (
          <div className="rounded-lg border border-accent/40 bg-accent/10 p-6 text-center space-y-2 animate-fade-in">
            <p className="text-sm text-muted-foreground">Okvirna tržišna vrijednost — {marka} {model}, {godina}.</p>
            <p className="text-4xl font-bold text-accent">{fmt(rez.mid)}</p>
            <p className="text-foreground">Raspon: {fmt(rez.min)} – {fmt(rez.max)}</p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center pt-3">
              <Button asChild><a href="/#contact">Zatraži ponudu za otkup</a></Button>
              <Button asChild variant="outline"><a href="/automobili">Pregledaj ponudu vozila</a></Button>
            </div>
          </div>
        )}

        <div className="flex gap-3 rounded-lg bg-muted p-4 text-sm text-muted-foreground">
          <Info className="h-5 w-5 text-accent shrink-0" />
          <p>
            Ovo je okvirna procjena, a ne službena kataloška vrijednost. Konačna cijena ovisi o stanju, opremi i servisnoj
            povijesti vozila — za točnu ponudu otkupa javite nam se.
          </p>
        </div>
      </CardContent>
    </Card>
  );
};

export default ProcjenaCalculator;
