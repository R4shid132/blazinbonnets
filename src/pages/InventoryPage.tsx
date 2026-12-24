import { useSearchParams } from 'react-router-dom';
import VehicleCard from '@/components/VehicleCard';
import BodyTypeChips from '@/components/BodyTypeChips';
import { vehicles, makes, fuelTypes, transmissions, bodyTypes } from '@/data/vehicles';
import { useGarage } from '@/hooks/useGarage';

export default function InventoryPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { savedIds } = useGarage();
  const savedOnly = searchParams.get('saved') === '1';
  const filters = {
    make: searchParams.get('make') || '',
    fuelType: searchParams.get('fuelType') || '',
    transmission: searchParams.get('transmission') || '',
    bodyType: searchParams.get('bodyType') || '',
    priceMax: searchParams.get('priceMax') || '',
    yearMin: searchParams.get('yearMin') || '',
    mileageMax: searchParams.get('mileageMax') || '',
  };
  const setFilters = (update: typeof filters | ((current: typeof filters) => typeof filters)) => {
    const next = typeof update === 'function' ? update(filters) : update;
    const params = new URLSearchParams();
    Object.entries(next).forEach(([key, value]) => { if (value) params.set(key, value); });
    if (savedOnly) params.set('saved', '1');
    setSearchParams(params, { replace: true });
  };

  const filtered = vehicles.filter(v => {
      if (v.status === 'sold') return false;
      if (savedOnly && !savedIds.includes(v.id)) return false;
      if (filters.make && v.make !== filters.make) return false;
      if (filters.fuelType && v.fuelType !== filters.fuelType) return false;
      if (filters.transmission && v.transmission !== filters.transmission) return false;
      if (filters.bodyType && v.bodyType !== filters.bodyType) return false;
      if (filters.priceMax && v.price > Number(filters.priceMax)) return false;
      if (filters.yearMin && v.year < Number(filters.yearMin)) return false;
      if (filters.mileageMax && v.mileage > Number(filters.mileageMax)) return false;
      return true;
  });

  const selectClass = "bg-muted text-foreground text-base rounded-xl px-3 py-2.5 min-h-12 border border-border focus:border-primary focus:outline-none font-body w-full";

  return (
    <div className="min-h-screen pt-20 md:pt-24">
      <div className="container mx-auto px-4 py-8">
        <div>
          <p className="text-accent font-heading font-semibold text-xs tracking-widest uppercase mb-2">Our Inventory</p>
          <h1 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-2">Browse cars</h1>
          <p className="text-sm text-muted-foreground mb-6">Guide prices and recorded details are subject to confirmation.</p>
        </div>

        {/* Filters */}
        <div className="gradient-card rounded-lg border border-border p-4 mb-6">
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3 mb-4">
            <select aria-label="Make" value={filters.make} onChange={e => setFilters(f => ({...f, make: e.target.value}))} className={selectClass}>
              <option value="">All Makes</option>
              {makes.map(m => <option key={m}>{m}</option>)}
            </select>
            <select aria-label="Fuel type" value={filters.fuelType} onChange={e => setFilters(f => ({...f, fuelType: e.target.value}))} className={selectClass}>
              <option value="">Fuel Type</option>
              {fuelTypes.map(f => <option key={f}>{f}</option>)}
            </select>
            <select aria-label="Transmission" value={filters.transmission} onChange={e => setFilters(f => ({...f, transmission: e.target.value}))} className={selectClass}>
              <option value="">Transmission</option>
              {transmissions.map(t => <option key={t}>{t}</option>)}
            </select>
            <select aria-label="Maximum guide price" value={filters.priceMax} onChange={e => setFilters(f => ({...f, priceMax: e.target.value}))} className={selectClass}>
              <option value="">Max Price</option>
              <option value="3000">£3,000</option>
              <option value="5000">£5,000</option>
              <option value="7500">£7,500</option>
              <option value="10000">£10,000</option>
              <option value="15000">£15,000</option>
            </select>
            <select aria-label="Maximum recorded mileage" value={filters.mileageMax} onChange={e => setFilters(f => ({...f, mileageMax: e.target.value}))} className={selectClass}>
              <option value="">Max Mileage</option>
              <option value="50000">50,000</option>
              <option value="100000">100,000</option>
              <option value="150000">150,000</option>
            </select>
            <button
              onClick={() => setFilters({ make: '', fuelType: '', transmission: '', bodyType: '', priceMax: '', yearMin: '', mileageMax: '' })}
              className="text-sm text-primary font-heading font-semibold hover:underline"
            >
              Clear Filters
            </button>
          </div>
          <label className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold mb-1"><input type="checkbox" checked={savedOnly} onChange={e => { const next = new URLSearchParams(searchParams); if (e.target.checked) next.set('saved', '1'); else next.delete('saved'); setSearchParams(next, { replace: true }); }} /> Saved cars only ({savedIds.length})</label>
          <BodyTypeChips
            bodyTypes={bodyTypes}
            active={filters.bodyType}
            onChange={(val) => setFilters(f => ({ ...f, bodyType: val }))}
          />
        </div>

        <p className="text-sm text-muted-foreground mb-6" role="status">{filtered.length} vehicle{filtered.length !== 1 ? 's' : ''} found</p>

        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {filtered.map(v => <VehicleCard key={v.id} vehicle={v} />)}
          </div>
        ) : (
          <div className="text-center py-20">
            <p className="text-muted-foreground font-heading">No vehicles match your filters.</p>
          </div>
        )}
      </div>
    </div>
  );
}
