import { useMemo } from "react";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Search, X } from "lucide-react";
import { EMPTY_CAR_FILTERS, type Car, type CarFilters as Filters, countActiveFilters, filterCars, tally } from "@/lib/cars";

const THIS_YEAR = new Date().getFullYear();
const YEARS = Array.from({ length: THIS_YEAR - 1989 }, (_, i) => String(THIS_YEAR - i));
const KM = ["10000", "25000", "50000", "75000", "100000", "150000", "200000", "250000"];
const ALL = "all";

type Props = { cars: Car[]; filters: Filters; onChange: (f: Filters) => void };

const toggle = (arr: string[], v: string) => (arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v]);

function CheckRow({ label, count, checked, onToggle }: { label: string; count: number; checked: boolean; onToggle: () => void }) {
  const disabled = count === 0 && !checked;
  return (
    <label className={`flex items-center gap-3 py-1.5 text-sm cursor-pointer ${disabled ? "opacity-40 cursor-not-allowed" : ""}`}>
      <Checkbox checked={checked} onCheckedChange={onToggle} disabled={disabled} />
      <span className="flex-1 text-foreground">{label}</span>
      <span className="text-xs text-muted-foreground tabular-nums">{count}</span>
    </label>
  );
}

const CarFilters = ({ cars, filters: f, onChange }: Props) => {
  const set = (patch: Partial<Filters>) => onChange({ ...f, ...patch });

  const allBrands = useMemo(() => tally(cars, (c) => c.brand).map(([b]) => b), [cars]);
  const allGears = useMemo(() => tally(cars, (c) => c.gearbox).map(([g]) => g), [cars]);
  const brandCounts = useMemo(() => new Map(tally(filterCars(cars, f, "brands"), (c) => c.brand)), [cars, f]);
  const gearCounts = useMemo(() => new Map(tally(filterCars(cars, f, "gearboxes"), (c) => c.gearbox)), [cars, f]);
  const active = countActiveFilters(f);

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <h2 className="font-bold text-foreground">Filtriraj ponudu</h2>
        {active > 0 && (
          <Button variant="ghost" size="sm" className="h-8 gap-1 text-accent" onClick={() => onChange(EMPTY_CAR_FILTERS)}>
            <X className="h-3.5 w-3.5" /> Očisti ({active})
          </Button>
        )}
      </div>

      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          value={f.q}
          onChange={(e) => set({ q: e.target.value })}
          placeholder="Traži marku ili model..."
          className="pl-9"
          aria-label="Pretraži vozila"
        />
      </div>

      <Accordion type="multiple" defaultValue={["marka", "godiste", "km", "mjenjac"]}>
        <AccordionItem value="marka">
          <AccordionTrigger className="text-sm font-semibold">Marka</AccordionTrigger>
          <AccordionContent>
            {allBrands.length === 0 ? (
              <p className="text-sm text-muted-foreground">Nema podataka.</p>
            ) : (
              <div className="max-h-64 overflow-y-auto pr-1">
                {allBrands.map((b) => (
                  <CheckRow key={b} label={b} count={brandCounts.get(b) ?? 0} checked={f.brands.includes(b)} onToggle={() => set({ brands: toggle(f.brands, b) })} />
                ))}
              </div>
            )}
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="godiste">
          <AccordionTrigger className="text-sm font-semibold">Godište</AccordionTrigger>
          <AccordionContent>
            <div className="grid grid-cols-2 gap-2 p-1">
              {(["yearFrom", "yearTo"] as const).map((k) => (
                <Select key={k} value={f[k] || ALL} onValueChange={(v) => set({ [k]: v === ALL ? "" : v })}>
                  <SelectTrigger aria-label={k === "yearFrom" ? "Godište od" : "Godište do"}>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value={ALL}>{k === "yearFrom" ? "Od godine" : "Do godine"}</SelectItem>
                    {YEARS.map((y) => (
                      <SelectItem key={y} value={y}>{y}.</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              ))}
            </div>
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="km">
          <AccordionTrigger className="text-sm font-semibold">Kilometraža</AccordionTrigger>
          <AccordionContent>
            <div className="p-1">
              <Select value={f.kmMax || ALL} onValueChange={(v) => set({ kmMax: v === ALL ? "" : v })}>
                <SelectTrigger aria-label="Kilometraža do">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value={ALL}>Bilo koja</SelectItem>
                  {KM.map((k) => (
                    <SelectItem key={k} value={k}>do {Number(k).toLocaleString("hr-HR")} km</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="mjenjac" className="border-b-0">
          <AccordionTrigger className="text-sm font-semibold">Mjenjač</AccordionTrigger>
          <AccordionContent>
            {allGears.length === 0 ? (
              <p className="text-sm text-muted-foreground">Nema podataka.</p>
            ) : (
              allGears.map((g) => (
                <CheckRow key={g} label={g} count={gearCounts.get(g) ?? 0} checked={f.gearboxes.includes(g)} onToggle={() => set({ gearboxes: toggle(f.gearboxes, g) })} />
              ))
            )}
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  );
};

export default CarFilters;
