import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "@/hooks/use-toast";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Gauge, Info } from "lucide-react";

// Okvirne cijene novog vozila (€) po modelu — pojednostavljeni model procjene
const MODELI: Record<string, Record<string, number>> = {
  Audi: { A1: 26000, A3: 35000, A4: 47000, A5: 52000, A6: 62000, A8: 105000, Q2: 32000, Q3: 43000, Q5: 60000, Q7: 85000, Q8: 95000, "e-tron": 80000 },
  BMW: { "Serija 1": 35000, "Serija 2": 40000, "Serija 3": 48000, "Serija 4": 55000, "Serija 5": 64000, "Serija 7": 115000, X1: 44000, X2: 46000, X3: 60000, X4: 66000, X5: 88000, X6: 95000, i4: 60000, iX: 90000 },
  "Mercedes-Benz": { "A klasa": 36000, "B klasa": 38000, "C klasa": 50000, "E klasa": 65000, "S klasa": 120000, CLA: 44000, GLA: 44000, GLB: 48000, GLC: 62000, GLE: 88000, GLS: 110000, EQC: 75000 },
  Porsche: { Macan: 82000, Cayenne: 115000, Panamera: 125000, "911": 135000, Taycan: 110000 },
  Volvo: { XC40: 43000, XC60: 62000, XC90: 85000, S60: 50000, S90: 62000, V60: 52000, V90: 64000 },
  Volkswagen: { Polo: 22000, Golf: 31000, "T-Roc": 30000, Passat: 42000, Arteon: 50000, Tiguan: 41000, Touareg: 78000, "ID.3": 40000, "ID.4": 48000 },
  Škoda: { Fabia: 19000, Scala: 23000, Octavia: 30000, Superb: 42000, Kamiq: 25000, Karoq: 32000, Kodiaq: 44000, Enyaq: 48000 },
  Toyota: { Yaris: 21000, Corolla: 29000, "C-HR": 33000, RAV4: 43000, Camry: 42000 },
  Renault: { Clio: 19000, Megane: 27000, Captur: 25000, Kadjar: 30000, Austral: 35000 },
  Peugeot: { "208": 21000, "308": 29000, "2008": 26000, "3008": 37000, "5008": 41000, "508": 42000 },
  Hyundai: { i20: 19000, i30: 25000, Tucson: 35000, "Santa Fe": 48000, Kona: 28000 },
  Kia: { Ceed: 25000, Sportage: 35000, Sorento: 48000, Niro: 34000 },
  Ford: { Fiesta: 20000, Focus: 27000, Kuga: 36000, Mondeo: 38000 },
  "Alfa Romeo": { Giulietta: 28000, Giulia: 48000, Stelvio: 55000, Tonale: 40000 },
  "Aston Martin": { Vantage: 160000, DB11: 210000, DBX: 230000 },
  Bentley: { "Continental GT": 250000, Bentayga: 230000, "Flying Spur": 240000 },
  BYD: { Atto3: 40000, Seal: 46000, Dolphin: 32000 },
  Cadillac: { XT4: 45000, XT5: 55000, Escalade: 110000 },
  Chevrolet: { Spark: 12000, Cruze: 20000, Captiva: 30000, Camaro: 50000 },
  Citroën: { C3: 19000, C4: 26000, "C5 Aircross": 33000, Berlingo: 26000 },
  Cupra: { Born: 40000, Formentor: 40000, Leon: 33000, Ateca: 42000 },
  Dacia: { Sandero: 14000, Logan: 13000, Duster: 20000, Jogger: 19000, Spring: 18000 },
  Dodge: { Challenger: 50000, Charger: 48000, RAM: 65000 },
  DS: { "DS 3": 32000, "DS 4": 38000, "DS 7": 48000 },
  Ferrari: { Roma: 230000, "296 GTB": 300000, "F8 Tributo": 260000, Purosangue: 400000 },
  Fiat: { Panda: 15000, "500": 18000, Tipo: 20000, "500X": 26000, Doblo: 24000 },
  Honda: { Jazz: 24000, Civic: 32000, "HR-V": 32000, "CR-V": 42000 },
  Jaguar: { XE: 48000, XF: 58000, "F-Pace": 65000, "E-Pace": 50000, "I-Pace": 85000 },
  Jeep: { Renegade: 30000, Compass: 38000, Wrangler: 60000, "Grand Cherokee": 75000 },
  Lamborghini: { Huracan: 250000, Urus: 260000, Revuelto: 500000 },
  Lancia: { Ypsilon: 18000, Delta: 25000 },
  Lexus: { CT: 32000, IS: 48000, ES: 55000, NX: 58000, RX: 75000, UX: 42000 },
  Maserati: { Ghibli: 85000, Levante: 95000, Quattroporte: 120000, Grecale: 80000 },
  Mazda: { Mazda2: 20000, Mazda3: 28000, Mazda6: 36000, "CX-30": 31000, "CX-5": 38000, "CX-60": 52000 },
  McLaren: { GT: 210000, "720S": 280000, Artura: 240000 },
  MG: { ZS: 25000, HS: 30000, MG4: 35000 },
  Mini: { Cooper: 28000, Countryman: 38000, Clubman: 34000 },
  Mitsubishi: { "Space Star": 15000, ASX: 25000, "Eclipse Cross": 32000, Outlander: 42000, L200: 38000 },
  Nissan: { Micra: 18000, Juke: 25000, Qashqai: 32000, "X-Trail": 42000, Leaf: 38000 },
  Opel: { Corsa: 20000, Astra: 27000, Insignia: 37000, Mokka: 27000, Crossland: 24000, Grandland: 33000 },
  Polestar: { "Polestar 2": 52000, "Polestar 3": 90000 },
  "Rolls-Royce": { Ghost: 330000, Cullinan: 380000, Phantom: 470000 },
  Seat: { Ibiza: 19000, Leon: 27000, Arona: 23000, Ateca: 31000, Tarraco: 40000 },
  Smart: { ForTwo: 22000, ForFour: 23000, "#1": 40000 },
  SsangYong: { Tivoli: 22000, Korando: 30000, Rexton: 45000 },
  Subaru: { Impreza: 27000, XV: 30000, Forester: 38000, Outback: 44000 },
  Suzuki: { Swift: 17000, Ignis: 16000, Vitara: 25000, "S-Cross": 28000, Jimny: 25000 },
  Tesla: { "Model 3": 45000, "Model Y": 50000, "Model S": 100000, "Model X": 110000 },
  "Land Rover": { Evoque: 55000, Discovery: 75000, "Range Rover Sport": 110000 },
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

  const [showForm, setShowForm] = useState(false);
  const [ime, setIme] = useState("");
  const [tel, setTel] = useState("");
  const [mail, setMail] = useState("");
  const [nap, setNap] = useState("");
  const [slanje, setSlanje] = useState(false);
  const [poslano, setPoslano] = useState(false);

  const posalji = async (e: React.FormEvent) => {
    e.preventDefault();
    setSlanje(true);
    const { error } = await supabase.functions.invoke("otkup-request", {
      body: {
        ime, telefon: tel, email: mail, napomena: nap, marka, model,
        godina: parseInt(godina), kilometraza: parseInt(km) || 0,
        snaga_kw: kw ? parseInt(kw) : null, procjena_eur: rez?.mid ?? null,
      },
    });
    setSlanje(false);
    if (error) { toast({ title: "Slanje nije uspjelo", description: "Provjerite podatke ili nas nazovite.", variant: "destructive" }); return; }
    setPoslano(true);
    (window as any).gtag?.("event", "otkup_form_submit", { send_to: "AW-17728213783" });
  };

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
            <Select value={marka} onValueChange={(v) => { setMarka(v); setModel(""); setRez(null); setShowForm(false); setPoslano(false); }}>
              <SelectTrigger className="mt-1"><SelectValue placeholder="Odaberite marku" /></SelectTrigger>
              <SelectContent>
                {Object.keys(MODELI).sort((a, b) => a.localeCompare(b, "hr")).map((m) => <SelectItem key={m} value={m}>{m}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label>Model</Label>
            <Select value={model} onValueChange={(v) => { setModel(v); setRez(null); setShowForm(false); setPoslano(false); }} disabled={!marka}>
              <SelectTrigger className="mt-1"><SelectValue placeholder={marka ? "Odaberite model" : "Prvo odaberite marku"} /></SelectTrigger>
              <SelectContent>
                {marka && Object.keys(MODELI[marka]).map((m) => <SelectItem key={m} value={m}>{m}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label>Godina</Label>
            <Select value={godina} onValueChange={(v) => { setGodina(v); setRez(null); setShowForm(false); setPoslano(false); }}>
              <SelectTrigger className="mt-1"><SelectValue /></SelectTrigger>
              <SelectContent>
                {GODINE.map((g) => <SelectItem key={g} value={String(g)}>{g}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label htmlFor="proc-km">Kilometraža</Label>
            <Input id="proc-km" type="number" min={0} placeholder="npr. 120000" className="mt-1" value={km} onChange={(e) => { setKm(e.target.value); setRez(null); setShowForm(false); setPoslano(false); }} />
          </div>
          <div className="sm:col-span-2">
            <Label htmlFor="proc-kw">Snaga (kW)</Label>
            <Input id="proc-kw" type="number" min={0} placeholder="npr. 140" className="mt-1" value={kw} onChange={(e) => { setKw(e.target.value); setRez(null); setShowForm(false); setPoslano(false); }} />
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
              <Button asChild><a href="tel:+385915491899">Zatraži ponudu za otkup: +385 91 549 1899</a></Button>
              <Button variant="outline" onClick={() => setShowForm(true)}>Pošalji upit</Button>
              <Button asChild variant="outline"><a href="/automobili">Pregledaj ponudu vozila</a></Button>
            </div>
            <p className="text-sm text-muted-foreground pt-2">
              Ili nas nazovite:{" "}
              <a href="tel:+385915491899" className="text-accent font-semibold hover:underline">+385 91 549 1899</a>
            </p>
          </div>
        )}

        {rez && showForm && (
          poslano ? (
            <div className="rounded-lg border border-accent/40 bg-accent/10 p-6 text-center text-foreground">
              Hvala! Zaprimili smo vaš zahtjev za otkup {marka} {model}. Javit ćemo vam se uskoro.
            </div>
          ) : (
            <form onSubmit={posalji} className="rounded-lg border border-border bg-background/50 p-6 space-y-4 animate-fade-in">
              <h3 className="text-lg font-semibold text-foreground">Zatraži ponudu za otkup</h3>
              <p className="text-sm text-muted-foreground">Vozilo: <span className="text-accent font-medium">{marka} {model}, {godina}., {parseInt(km).toLocaleString("hr-HR")} km</span></p>
              <div className="grid sm:grid-cols-2 gap-4">
                <div><Label htmlFor="o-ime">Ime i prezime *</Label><Input id="o-ime" required minLength={2} maxLength={100} className="mt-1" value={ime} onChange={(e) => setIme(e.target.value)} /></div>
                <div><Label htmlFor="o-tel">Telefon *</Label><Input id="o-tel" type="tel" required minLength={6} maxLength={30} className="mt-1" value={tel} onChange={(e) => setTel(e.target.value)} /></div>
                <div className="sm:col-span-2"><Label htmlFor="o-mail">Email</Label><Input id="o-mail" type="email" maxLength={255} className="mt-1" value={mail} onChange={(e) => setMail(e.target.value)} /></div>
                <div className="sm:col-span-2"><Label htmlFor="o-nap">Napomena (stanje, oprema, servisna povijest)</Label><Textarea id="o-nap" maxLength={1000} className="mt-1" value={nap} onChange={(e) => setNap(e.target.value)} /></div>
              </div>
              <Button type="submit" className="w-full" disabled={slanje}>{slanje ? "Šaljem..." : "Pošalji zahtjev"}</Button>
            </form>
          )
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
