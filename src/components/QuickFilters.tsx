import { useMemo } from "react";
import { Button } from "@/components/ui/button";
import { BRAND_OPTIONS, type Car, type CarFilters as Filters, filterCars, tally } from "@/lib/cars";

type Props = { cars: Car[]; filters: Filters; onChange: (f: Filters) => void };

const toggle = (arr: string[], v: string) => (arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v]);

function Chip({ label, count, active, onClick }: { label: string; count?: number; active: boolean; onClick: () => void }) {
  return (
    <Button
      type="button"
      size="sm"
      variant={active ? "default" : "outline"}
      aria-pressed={active}
      onClick={onClick}
      className={`rounded-full gap-1.5 ${active ? "bg-accent text-accent-foreground hover:bg-accent/90" : ""}`}
    >
      {label}
      {count != null && <span className="text-xs opacity-70 tabular-nums">{count}</span>}
    </Button>
  );
}

const QuickFilters = ({ cars, filters: f, onChange }: Props) => {
  const brandCounts = useMemo(() => new Map(tally(filterCars(cars, f, "brands"), (c) => c.brand)), [cars, f]);
  const typeCounts = useMemo(
    () => new Map(tally(filterCars(cars, f, "vehicleTypes").filter((c) => c.vehicleType), (c) => c.vehicleType!)),
    [cars, f],
  );
  const types = useMemo(() => tally(cars.filter((c) => c.vehicleType), (c) => c.vehicleType!).map(([t]) => t), [cars]);

  return (
    <div className="space-y-4 mb-6 bg-card border border-border rounded-lg p-4">
      <div>
        <p className="text-sm font-semibold text-foreground mb-2">Marka</p>
        <div className="flex flex-wrap gap-2">
          <Chip label="Sve marke" active={f.brands.length === 0} onClick={() => onChange({ ...f, brands: [] })} />
          {BRAND_OPTIONS.map((b) => (
            <Chip key={b} label={b} count={brandCounts.get(b) ?? 0} active={f.brands.includes(b)} onClick={() => onChange({ ...f, brands: toggle(f.brands, b) })} />
          ))}
        </div>
      </div>
      <div>
        <p className="text-sm font-semibold text-foreground mb-2">Tip vozila</p>
        <div className="flex flex-wrap gap-2">
          <Chip label="Svi tipovi" active={f.vehicleTypes.length === 0} onClick={() => onChange({ ...f, vehicleTypes: [] })} />
          {types.length === 0 ? (
            <span className="text-sm text-muted-foreground self-center">Tipovi će se prikazati kad vozila budu u ponudi.</span>
          ) : (
            types.map((t) => (
              <Chip key={t} label={t} count={typeCounts.get(t) ?? 0} active={f.vehicleTypes.includes(t)} onClick={() => onChange({ ...f, vehicleTypes: toggle(f.vehicleTypes, t) })} />
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default QuickFilters;
