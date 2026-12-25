import { Link } from 'react-router-dom';
import { Fuel, Gauge, Calendar, ArrowRight, Heart, Cog } from 'lucide-react';
import { getMotEvidence, type Vehicle } from '@/data/vehicles';
import { useGarage } from '@/hooks/useGarage';
import MediaCarousel, { buildMediaItems } from '@/components/MediaCarousel';

interface VehicleCardProps { vehicle: Vehicle; index?: number; featured?: boolean; }

export default function VehicleCard({ vehicle, featured = false }: VehicleCardProps) {
  const { toggle, isSaved } = useGarage();
  const saved = isSaved(vehicle.id);
  const media = buildMediaItems(vehicle.images, vehicle.videos);
  const path = '/cars/' + vehicle.slug;
  const mot = getMotEvidence(vehicle);
  return (
    <article className={`h-full flex flex-col rounded-2xl border border-border bg-card overflow-hidden hover:border-accent/50 transition-colors ${featured ? 'sm:col-span-2' : ''}`}>
      <div className="relative bg-background">
        {media.length ? <MediaCarousel items={media} alt={vehicle.name} autoPlay={false} rounded="rounded-none" fit="contain" /> : <div className="aspect-[16/10] grid place-items-center text-muted-foreground"><Gauge className="w-10 h-10" /></div>}
        <button type="button" onClick={() => toggle(vehicle.id)} aria-label={saved ? 'Remove from saved cars' : 'Save car'} aria-pressed={saved} className="absolute top-3 right-3 z-10 grid place-items-center min-h-11 min-w-11 rounded-full border border-border bg-background/90 text-foreground">
          <Heart aria-hidden="true" className={`w-5 h-5 ${saved ? 'fill-primary text-primary' : ''}`} />
        </button>
      </div>
      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <span className="text-xs text-muted-foreground mb-2">{vehicle.status === 'sold' ? 'Sold' : vehicle.status === 'reserved' ? 'Reserved — confirm status' : 'Enquire for availability'}</span>
        <Link to={path} className="font-heading font-bold text-lg leading-tight hover:text-accent">{vehicle.name}</Link>
        <div className="flex flex-wrap gap-x-4 gap-y-2 text-sm text-muted-foreground mt-3">
          <span className="inline-flex items-center gap-1"><Calendar className="w-4 h-4" aria-hidden="true" /> {vehicle.year}</span>
          <span className="inline-flex items-center gap-1"><Gauge className="w-4 h-4" aria-hidden="true" /> {vehicle.mileage.toLocaleString('en-GB')} recorded mi</span>
          <span className="inline-flex items-center gap-1"><Fuel className="w-4 h-4" aria-hidden="true" /> {vehicle.fuelType}</span>
          <span className="inline-flex items-center gap-1"><Cog className="w-4 h-4" aria-hidden="true" /> {vehicle.transmission}</span>
        </div>
        <div className="mt-3 rounded-lg border border-border p-2 text-xs text-muted-foreground">
          <p className="font-semibold text-foreground">{mot.label}: {vehicle.motExpiry ?? 'Not confirmed'}</p>
          <p className="mt-1">DVSA checked {mot.checked} · current mileage and condition to confirm</p>
        </div>
        <p className="text-xs text-muted-foreground mt-3">{vehicle.condition}</p>
        <div className="mt-auto pt-5 flex items-end justify-between gap-2">
          <div><p className="text-xs text-muted-foreground">Guide price</p><p className="font-heading font-bold text-xl text-foreground">£{vehicle.price.toLocaleString('en-GB')}</p></div>
          <Link to={path} aria-label={`View details for ${vehicle.name}`} className="inline-flex min-h-11 items-center gap-1 text-sm text-accent font-heading font-semibold hover:underline">Details <ArrowRight className="w-4 h-4" /></Link>
        </div>
      </div>
    </article>
  );
}
