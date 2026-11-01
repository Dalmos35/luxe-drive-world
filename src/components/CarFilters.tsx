import { useMemo } from "react";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Search, X } from "lucide-react";
import {
  BRANDS,
  EMPTY_FILTERS,
  type Filters,
  type Listing,
  applyFilters,
  brandName,
  countActive,
  countBy,
  fuelLabel,
  gearLabel,
} from "@/lib/carSearch";

const THIS_YEAR = new Date().getFullYear();
const YEARS = Array.from({ length: THIS_YEAR - 1999 }, (_, i) => String(THIS_YEAR - i));
const KM = ["10000", "25000", "50000", "75000", "100000", "150000", "200000"];
const ALL = "all";

type Props = {
  cars: Listing[];
  filters: Filters;
  onChange: (f: Filters) => void;
};

const toggle = (arr: string[], v: string) => (arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v]);

function CheckRow({
  label,
  count,
  checked,
  onToggle,
}: {
  label: string;
  count: number;
  checked: boolean;
  onToggle: () => void;
}) {
  const disabled = count === 0 && !checked;
  return (
    <label
      className={`flex items-center gap-3 py-1.5 text-sm cursor-pointer ${disabled ? "opacity-40 cursor-not-allowed" : ""}`}
    >
      <Checkbox checked={checked} onCheckedChange={onToggle} disabled={disabled} />
      <span className="flex-1 text-foreground">{label}</span>
      <span className="text-xs text-muted-foreground tabular-nums">{count}</span>
    </label>
  );
}

const CarFilters = ({ cars, filters: f, onChange }: Props) => {
  const set = (patch: Partial<Filters>) => onChange({ ...f, ...patch });

  const makeCounts = useMemo(() => countBy(applyFilters(cars, f, "makes"), (c) => brandName(c.make)), [cars, f]);
  const modelCounts = useMemo(
    () => countBy<string>(applyFilters(cars, f, "models"), (c) => `${brandName(c.make)}|${c.model}`),
    [cars, f],
  );
  const fuelCounts = useMemo(() => countBy(applyFilters(cars, f, "fuels"), (c) => fuelLabel(c)), [cars, f]);
  const gearCounts = useMemo(() => countBy(applyFilters(cars, f, "gearboxes"), (c) => gearLabel(c.gearbox)), [cars, f]);

  const models = useMemo(() => {
    const all = new Set<string>();
    cars.forEach((c) => {
      const m = brandName(c.make);
      if (f.makes.includes(m) && c.model) all.add(`${m}|${c.model}`);
    });
    return [...all].sort();
  }, [cars, f.makes]);

  const fuels = useMemo(() => [...new Set(cars.map((c) => fuelLabel(c)))].filter((x) => x !== "-").sort(), [cars]);
  const gears = useMemo(() => [...new Set(cars.map((c) => gearLabel(c.gearbox)))].filter((x) => x !== "-").sort(), [cars]);

  const active = countActive(f);

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <h2 className="font-bold text-foreground">Filtriraj ponudu</h2>
        {active > 0 && (
          <Button variant="ghost" size="sm" className="h-8 gap-1 text-accent" onClick={() => onChange(EMPTY_FILTERS)}>
            <X className="h-3.5 w-3.5" /> Očisti ({active})
          </Button>
        )}
      </div>

      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          value={f.q}
          onChange={(e) => set({ q: e.target.value })}
          placeholder="Traži model, npr. X5, GLC..."
          className="pl-9"
          aria-label="Pretraži vozila"
        />
      </div>

      <Accordion type="multiple" defaultValue={["marka", "model", "cijena", "godina", "km", "gorivo", "mjenjac", "snaga"]}>
        <AccordionItem value="marka">
          <AccordionTrigger className="text-sm font-semibold">Marka</AccordionTrigger>
          <AccordionContent>
            {BRANDS.map((b) => (
              <CheckRow
                key={b}
                label={b}
                count={makeCounts.get(b) ?? 0}
                checked={f.makes.includes(b)}
                onToggle={() => {
                  const makes = toggle(f.makes, b);
                  set({ makes, models: f.models.filter((m) => makes.includes(m.split("|")[0])) });
                }}
              />
            ))}
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="model">
          <AccordionTrigger className="text-sm font-semibold">Model</AccordionTrigger>
          <AccordionContent>
            {models.length === 0 ? (
              <p className="text-sm text-muted-foreground">Najprije odaberite marku vozila.</p>
            ) : (
              <div className="max-h-64 overflow-y-auto pr-1">
                {models.map((m) => {
                  const [make, model] = m.split("|");
                  return (
                    <CheckRow
                      key={m}
                      label={f.makes.length > 1 ? `${make} ${model}` : model}
                      count={modelCounts.get(m) ?? 0}
                      checked={f.models.includes(m)}
                      onToggle={() => set({ models: toggle(f.models, m) })}
                    />
                  );
                })}
              </div>
            )}
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="cijena">
          <AccordionTrigger className="text-sm font-semibold">Cijena (€)</AccordionTrigger>
          <AccordionContent>
            <div className="grid grid-cols-2 gap-2 p-1">
              <Input inputMode="numeric" placeholder="Od" value={f.priceMin} onChange={(e) => set({ priceMin: e.target.value })} aria-label="Cijena od" />
              <Input inputMode="numeric" placeholder="Do" value={f.priceMax} onChange={(e) => set({ priceMax: e.target.value })} aria-label="Cijena do" />
            </div>
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="godina">
          <AccordionTrigger className="text-sm font-semibold">Prva registracija</AccordionTrigger>
          <AccordionContent>
            <div className="grid grid-cols-2 gap-2 p-1">
              {(["yearFrom", "yearTo"] as const).map((k) => (
                <Select key={k} value={f[k] || ALL} onValueChange={(v) => set({ [k]: v === ALL ? "" : v })}>
                  <SelectTrigger aria-label={k === "yearFrom" ? "Godina od" : "Godina do"}>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value={ALL}>{k === "yearFrom" ? "Od godine" : "Do godine"}</SelectItem>
                    {YEARS.map((y) => (
                      <SelectItem key={y} value={y}>{y}</SelectItem>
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

        <AccordionItem value="gorivo">
          <AccordionTrigger className="text-sm font-semibold">Gorivo</AccordionTrigger>
          <AccordionContent>
            {fuels.length === 0 ? (
              <p className="text-sm text-muted-foreground">Nema podataka.</p>
            ) : (
              fuels.map((x) => (
                <CheckRow key={x} label={x} count={fuelCounts.get(x) ?? 0} checked={f.fuels.includes(x)} onToggle={() => set({ fuels: toggle(f.fuels, x) })} />
              ))
            )}
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="mjenjac">
          <AccordionTrigger className="text-sm font-semibold">Mjenjač</AccordionTrigger>
          <AccordionContent>
            {gears.length === 0 ? (
              <p className="text-sm text-muted-foreground">Nema podataka.</p>
            ) : (
              gears.map((x) => (
                <CheckRow key={x} label={x} count={gearCounts.get(x) ?? 0} checked={f.gearboxes.includes(x)} onToggle={() => set({ gearboxes: toggle(f.gearboxes, x) })} />
              ))
            )}
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="snaga" className="border-b-0">
          <AccordionTrigger className="text-sm font-semibold">Snaga (KS)</AccordionTrigger>
          <AccordionContent>
            <div className="p-1">
              <Input inputMode="numeric" placeholder="Najmanje KS, npr. 200" value={f.powerMin} onChange={(e) => set({ powerMin: e.target.value })} aria-label="Snaga od" />
            </div>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  );
};

export default CarFilters;
