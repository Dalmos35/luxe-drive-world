import { useState, useMemo } from "react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import SEOHead from "@/components/SEOHead";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Calculator, Car, TrendingUp, Copy, Check, HelpCircle } from "lucide-react";
import { toast } from "@/hooks/use-toast";

/**
 * PPMV se računa po službenoj formuli RH (Zakon o PPMV-u):
 *  Osnovica = Novonabavna cijena * postotak prema CO2
 *  Postotak prema CO2 (benzin/dizel) — pojednostavljene tranše:
 *    do 85 g/km → 1%
 *    86–120     → 4%
 *    121–140    → 6%
 *    141–170    → 9%
 *    171–200    → 12%
 *    201–225    → 14%
 *    226–250    → 16%
 *    251+       → 18%
 *  Dizel dodatak: +50 € po g/km iznad 80 g/km (do max 500 €) — pojednostavljeno.
 *  Umanjenje za starost vozila (mjeseci od prve registracije):
 *    do 12 mj → 0%
 *    13–24    → 12%
 *    25–48    → 25%
 *    49–72    → 40%
 *    73–96    → 55%
 *    97–120   → 70%
 *    121+     → 80%
 *  Hibrid (PHEV): umanjenje % = električni domet (km), max 100% (≥100 km → PPMV = 0)
 */
function calculatePPMV(params: {
  novonabavnaCijena: number;
  fuel: "benzin" | "dizel";
  co2: number;
  isHybrid: boolean;
  electricRange: number;
  monthsOld: number;
}) {
  const { novonabavnaCijena, fuel, co2, isHybrid, electricRange, monthsOld } = params;
  if (!novonabavnaCijena || novonabavnaCijena <= 0) return 0;

  let pct = 0;
  if (co2 <= 85) pct = 0.01;
  else if (co2 <= 120) pct = 0.04;
  else if (co2 <= 140) pct = 0.06;
  else if (co2 <= 170) pct = 0.09;
  else if (co2 <= 200) pct = 0.12;
  else if (co2 <= 225) pct = 0.14;
  else if (co2 <= 250) pct = 0.16;
  else pct = 0.18;

  let ppmv = novonabavnaCijena * pct;

  if (fuel === "dizel" && co2 > 80) {
    ppmv += Math.min((co2 - 80) * 50, 500);
  }

  // Starost
  let ageReduction = 0;
  if (monthsOld <= 12) ageReduction = 0;
  else if (monthsOld <= 24) ageReduction = 0.12;
  else if (monthsOld <= 48) ageReduction = 0.25;
  else if (monthsOld <= 72) ageReduction = 0.4;
  else if (monthsOld <= 96) ageReduction = 0.55;
  else if (monthsOld <= 120) ageReduction = 0.7;
  else ageReduction = 0.8;

  ppmv = ppmv * (1 - ageReduction);

  // Hibrid umanjenje
  if (isHybrid && electricRange > 0) {
    if (electricRange >= 100) return 0;
    ppmv = ppmv * (1 - electricRange / 100);
  }

  return Math.max(0, Math.round(ppmv * 100) / 100);
}

const PPMVCalculator = () => {
  const [vehicleType, setVehicleType] = useState<"rabljeno" | "novo">("rabljeno");
  const [novonabavnaCijena, setNovonabavnaCijena] = useState("30000");
  const [fuel, setFuel] = useState<"benzin" | "dizel">("benzin");
  const [co2, setCo2] = useState("150");
  const [isHybrid, setIsHybrid] = useState(false);
  const [electricRange, setElectricRange] = useState("0");
  const [regMonth, setRegMonth] = useState("1");
  const [regYear, setRegYear] = useState("2020");

  // Dodatni troškovi
  const [oglasenaCijena, setOglasenaCijena] = useState("20000");
  const [prijevoz, setPrijevoz] = useState("500");
  const [homologacija, setHomologacija] = useState("83");
  const [fzoeu, setFzoeu] = useState("120");
  const [potvrdaProiz, setPotvrdaProiz] = useState<"da" | "ne">("ne");

  const monthsOld = useMemo(() => {
    if (vehicleType === "novo") return 0;
    const now = new Date();
    const reg = new Date(parseInt(regYear), parseInt(regMonth) - 1, 1);
    const months = (now.getFullYear() - reg.getFullYear()) * 12 + (now.getMonth() - reg.getMonth());
    return Math.max(0, months);
  }, [vehicleType, regMonth, regYear]);

  const ppmv = useMemo(
    () =>
      calculatePPMV({
        novonabavnaCijena: parseFloat(novonabavnaCijena) || 0,
        fuel,
        co2: parseFloat(co2) || 0,
        isHybrid,
        electricRange: parseFloat(electricRange) || 0,
        monthsOld,
      }),
    [novonabavnaCijena, fuel, co2, isHybrid, electricRange, monthsOld]
  );

  const ukupno = useMemo(() => {
    const base = parseFloat(oglasenaCijena) || 0;
    const t = parseFloat(prijevoz) || 0;
    const h = parseFloat(homologacija) || 0;
    const f = parseFloat(fzoeu) || 0;
    const p = potvrdaProiz === "da" ? 53 : 0;
    return Math.round((base + ppmv + t + h + f + p) * 100) / 100;
  }, [oglasenaCijena, ppmv, prijevoz, homologacija, fzoeu, potvrdaProiz]);

  const [copied, setCopied] = useState(false);
  const handleCopy = () => {
    const text = `🚗 Izračun uvoza vozila — NaviMotion
Novonabavna cijena: ${novonabavnaCijena} €
Gorivo: ${fuel.toUpperCase()}
CO2: ${co2} g/km
${isHybrid ? `Hibrid, el. domet: ${electricRange} km\n` : ""}Prva registracija: ${regMonth}/${regYear}

PPMV: ${ppmv.toFixed(2)} €
Oglašena cijena: ${oglasenaCijena} €
Prijevoz: ${prijevoz} €
Homologacija: ${homologacija} €
FZOEU: ${fzoeu} €
${potvrdaProiz === "da" ? "Potvrda proizvođača: 53 €\n" : ""}
UKUPNO DO REGISTRACIJE: ${ukupno.toFixed(2)} €`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    toast({ title: "Kopirano!", description: "Izračun je spreman za slanje." });
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6">
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-foreground">
            <Car className="h-5 w-5 text-accent" />
            Izračun PPMV-a
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-5">
          <RadioGroup
            value={vehicleType}
            onValueChange={(v) => setVehicleType(v as "rabljeno" | "novo")}
            className="flex gap-4"
          >
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="rabljeno" id="rabljeno" />
              <Label htmlFor="rabljeno" className="cursor-pointer">Rabljeno vozilo</Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="novo" id="novo" />
              <Label htmlFor="novo" className="cursor-pointer">Novo vozilo</Label>
            </div>
          </RadioGroup>

          <div>
            <Label htmlFor="novonabavna">Novonabavna cijena vozila (€) <span className="text-xs text-muted-foreground">— cijena kada je vozilo bilo novo</span></Label>
            <Input
              id="novonabavna"
              type="number"
              value={novonabavnaCijena}
              onChange={(e) => setNovonabavnaCijena(e.target.value)}
              className="mt-1"
            />
          </div>

          <div>
            <Label>Vrsta goriva</Label>
            <RadioGroup
              value={fuel}
              onValueChange={(v) => setFuel(v as "benzin" | "dizel")}
              className="flex gap-4 mt-2"
            >
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="benzin" id="benzin" />
                <Label htmlFor="benzin" className="cursor-pointer">Benzin</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="dizel" id="dizel" />
                <Label htmlFor="dizel" className="cursor-pointer">Dizel</Label>
              </div>
            </RadioGroup>
          </div>

          <div>
            <Label htmlFor="co2">Emisija CO₂ (g/km)</Label>
            <Input
              id="co2"
              type="number"
              value={co2}
              onChange={(e) => setCo2(e.target.value)}
              className="mt-1"
            />
          </div>

          <div>
            <Label>Hibridno vozilo (PHEV)?</Label>
            <RadioGroup
              value={isHybrid ? "da" : "ne"}
              onValueChange={(v) => setIsHybrid(v === "da")}
              className="flex gap-4 mt-2"
            >
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="da" id="hyb-da" />
                <Label htmlFor="hyb-da" className="cursor-pointer">Da</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="ne" id="hyb-ne" />
                <Label htmlFor="hyb-ne" className="cursor-pointer">Ne</Label>
              </div>
            </RadioGroup>
          </div>

          {isHybrid && (
            <div>
              <Label htmlFor="erange">Električni domet (km)</Label>
              <Input
                id="erange"
                type="number"
                value={electricRange}
                onChange={(e) => setElectricRange(e.target.value)}
                className="mt-1"
              />
              <p className="text-xs text-muted-foreground mt-1">
                Ako je domet ≥ 100 km, PPMV = 0 €
              </p>
            </div>
          )}

          {vehicleType === "rabljeno" && (
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="month">Mjesec prve reg.</Label>
                <select
                  id="month"
                  value={regMonth}
                  onChange={(e) => setRegMonth(e.target.value)}
                  className="mt-1 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                >
                  {Array.from({ length: 12 }, (_, i) => (
                    <option key={i + 1} value={i + 1}>{i + 1}</option>
                  ))}
                </select>
              </div>
              <div>
                <Label htmlFor="year">Godina prve reg.</Label>
                <select
                  id="year"
                  value={regYear}
                  onChange={(e) => setRegYear(e.target.value)}
                  className="mt-1 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                >
                  {Array.from({ length: 32 }, (_, i) => 2026 - i).map((y) => (
                    <option key={y} value={y}>{y}</option>
                  ))}
                </select>
              </div>
            </div>
          )}

          <div className="bg-accent/10 border border-accent rounded-lg p-6 text-center">
            <p className="text-sm text-muted-foreground mb-1">POSEBNI POREZ NA MOTORNA VOZILA (PPMV)</p>
            <p className="text-4xl font-bold text-accent">{ppmv.toFixed(2)} €</p>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="text-foreground">Ukupni trošak do registracije</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="oglas">Oglašena cijena vozila u EU (€)</Label>
            <Input id="oglas" type="number" value={oglasenaCijena} onChange={(e) => setOglasenaCijena(e.target.value)} className="mt-1" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="prij">Prijevoz (€)</Label>
              <Input id="prij" type="number" value={prijevoz} onChange={(e) => setPrijevoz(e.target.value)} className="mt-1" />
            </div>
            <div>
              <Label htmlFor="hom">Homologacija (€)</Label>
              <Input id="hom" type="number" value={homologacija} onChange={(e) => setHomologacija(e.target.value)} className="mt-1" />
            </div>
            <div>
              <Label htmlFor="fzoeu">FZOEU naknada (€)</Label>
              <Input id="fzoeu" type="number" value={fzoeu} onChange={(e) => setFzoeu(e.target.value)} className="mt-1" />
            </div>
            <div>
              <Label>Potvrda proizvođača</Label>
              <RadioGroup value={potvrdaProiz} onValueChange={(v) => setPotvrdaProiz(v as "da" | "ne")} className="flex gap-4 mt-2">
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="da" id="pot-da" />
                  <Label htmlFor="pot-da" className="cursor-pointer text-sm">Potrebna (53 €)</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="ne" id="pot-ne" />
                  <Label htmlFor="pot-ne" className="cursor-pointer text-sm">Nije</Label>
                </div>
              </RadioGroup>
            </div>
          </div>

          <div className="bg-primary/5 border border-primary/30 rounded-lg p-6 text-center">
            <p className="text-sm text-muted-foreground mb-1">UKUPNA CIJENA DO REGISTRACIJE</p>
            <p className="text-3xl font-bold text-foreground">{ukupno.toFixed(2)} €</p>
          </div>

          <Button onClick={handleCopy} variant="outline" className="w-full">
            {copied ? <Check className="h-4 w-4 mr-2" /> : <Copy className="h-4 w-4 mr-2" />}
            {copied ? "Kopirano" : "Kopiraj izračun"}
          </Button>

          <p className="text-xs text-muted-foreground text-center">
            Svi izračuni su informativnog karaktera i ne predstavljaju konačnu ponudu.
          </p>
        </CardContent>
      </Card>
    </div>
  );
};

const LeasingCalculator = () => {
  const [cijena, setCijena] = useState("30000");
  const [ucescePct, setUcescePct] = useState(20);
  const [ucesceEur, setUcesceEur] = useState("6000");
  const [kamata, setKamata] = useState("6.5");
  const [dynamic, setDynamic] = useState<"mjesecno" | "godisnje">("mjesecno");
  const [showResults, setShowResults] = useState(false);

  const handlePctClick = (pct: number) => {
    setUcescePct(pct);
    const c = parseFloat(cijena) || 0;
    setUcesceEur(((c * pct) / 100).toFixed(0));
  };

  const handleEurChange = (val: string) => {
    setUcesceEur(val);
    const c = parseFloat(cijena) || 0;
    const u = parseFloat(val) || 0;
    setUcescePct(c > 0 ? Math.round((u / c) * 100) : 0);
  };

  const calculateRate = (years: number) => {
    const principal = (parseFloat(cijena) || 0) - (parseFloat(ucesceEur) || 0);
    const annualRate = (parseFloat(kamata) || 0) / 100;
    if (principal <= 0) return 0;

    if (dynamic === "mjesecno") {
      const n = years * 12;
      const r = annualRate / 12;
      if (r === 0) return principal / n;
      return (principal * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    } else {
      const n = years;
      const r = annualRate;
      if (r === 0) return principal / n;
      return (principal * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    }
  };

  const results = [2, 3, 4, 5, 6, 7].map((y) => ({
    years: y,
    rate: calculateRate(y),
  }));

  const handleCopy = () => {
    const text = `💰 Izračun leasinga — NaviMotion
Cijena vozila: ${cijena} €
Učešće: ${ucesceEur} € (${ucescePct}%)
Kamatna stopa: ${kamata}%
Dinamika: ${dynamic === "mjesecno" ? "Mjesečno" : "Godišnje"}

${results.map((r) => `${r.years} god → ${r.rate.toFixed(2)} €/${dynamic === "mjesecno" ? "mj" : "god"}`).join("\n")}`;
    navigator.clipboard.writeText(text);
    toast({ title: "Kopirano!", description: "Izračun je spreman za slanje." });
  };

  return (
    <Card className="bg-card border-border">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-foreground">
          <TrendingUp className="h-5 w-5 text-accent" />
          Izračun rate financijskog leasinga
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-5">
        <div>
          <Label htmlFor="cijena">Cijena vozila (€)</Label>
          <Input
            id="cijena"
            type="number"
            value={cijena}
            onChange={(e) => {
              setCijena(e.target.value);
              const c = parseFloat(e.target.value) || 0;
              setUcesceEur(((c * ucescePct) / 100).toFixed(0));
            }}
            className="mt-1"
          />
        </div>

        <div>
          <Label>Učešće</Label>
          <div className="flex flex-wrap gap-2 mt-2">
            {[0, 10, 20, 25, 33, 50].map((pct) => (
              <Button
                key={pct}
                type="button"
                variant={ucescePct === pct ? "default" : "outline"}
                size="sm"
                onClick={() => handlePctClick(pct)}
              >
                {pct}%
              </Button>
            ))}
          </div>
          <div className="grid grid-cols-2 gap-3 mt-3">
            <div>
              <Label htmlFor="ueur" className="text-xs">Iznos (€)</Label>
              <Input id="ueur" type="number" value={ucesceEur} onChange={(e) => handleEurChange(e.target.value)} className="mt-1" />
            </div>
            <div>
              <Label htmlFor="upct" className="text-xs">Postotak (%)</Label>
              <Input id="upct" type="number" value={ucescePct} readOnly className="mt-1 bg-muted" />
            </div>
          </div>
        </div>

        <div>
          <Label htmlFor="kamata">Kamatna stopa (%)</Label>
          <Input id="kamata" type="number" step="0.1" value={kamata} onChange={(e) => setKamata(e.target.value)} className="mt-1" />
        </div>

        <div>
          <Label>Način plaćanja</Label>
          <RadioGroup
            value={dynamic}
            onValueChange={(v) => setDynamic(v as "mjesecno" | "godisnje")}
            className="flex gap-4 mt-2"
          >
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="mjesecno" id="mj" />
              <Label htmlFor="mj" className="cursor-pointer">Mjesečno</Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="godisnje" id="god" />
              <Label htmlFor="god" className="cursor-pointer">Godišnje</Label>
            </div>
          </RadioGroup>
        </div>

        <Button onClick={() => setShowResults(true)} className="w-full bg-accent text-accent-foreground hover:bg-accent/90">
          Izračunaj
        </Button>

        {showResults && (
          <>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2">
              {results.map((r) => (
                <div key={r.years} className="bg-primary/5 border border-primary/20 rounded-lg p-4 text-center">
                  <p className="text-xs text-muted-foreground">{r.years} godina</p>
                  <p className="text-lg font-bold text-foreground mt-1">
                    {r.rate.toFixed(2)} €
                  </p>
                  <p className="text-xs text-muted-foreground">/ {dynamic === "mjesecno" ? "mj" : "god"}</p>
                </div>
              ))}
            </div>

            <Button onClick={handleCopy} variant="outline" className="w-full">
              <Copy className="h-4 w-4 mr-2" />
              Kopiraj izračun
            </Button>
          </>
        )}

        <p className="text-xs text-muted-foreground text-center">
          Svi izračuni su informativnog karaktera i ne predstavljaju konačnu ponudu leasinga.
        </p>
      </CardContent>
    </Card>
  );
};

const Kalkulator = () => {
  return (
    <div className="min-h-screen bg-background">
      <SEOHead
        title="Kalkulator uvoza auta i leasinga | NaviMotion Split"
        description="Besplatan kalkulator PPMV-a za uvoz auta iz EU i leasing kalkulator. Brzi i točni izračun troškova uvoza vozila u Hrvatsku."
        canonical="https://navimotion.hr/kalkulator"
      />
      <Navigation />
      <main className="pt-32 pb-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-accent/10 rounded-full mb-4">
              <Calculator className="h-4 w-4 text-accent" />
              <span className="text-sm font-medium text-accent">Besplatni kalkulatori</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Kalkulator uvoza auta i leasinga
            </h1>
            <p className="text-lg text-muted-foreground">
              Brzi i točni izračun PPMV-a, troškova uvoza vozila iz EU i mjesečnih rata leasinga.
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <Tabs defaultValue="uvoz" className="w-full">
              <TabsList className="grid w-full grid-cols-2 mb-8">
                <TabsTrigger value="uvoz" className="flex items-center gap-2">
                  <Car className="h-4 w-4" />
                  Kalkulator uvoza (PPMV)
                </TabsTrigger>
                <TabsTrigger value="leasing" className="flex items-center gap-2">
                  <TrendingUp className="h-4 w-4" />
                  Leasing kalkulator
                </TabsTrigger>
              </TabsList>

              <TabsContent value="uvoz">
                <PPMVCalculator />
              </TabsContent>

              <TabsContent value="leasing">
                <LeasingCalculator />
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </main>
      <Footer language="hr" />
    </div>
  );
};

export default Kalkulator;
