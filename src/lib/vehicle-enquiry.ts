import { vehicles, type Vehicle } from '@/data/vehicles';

const phone = '447436624578';

export function findVehicle(slug: string | null | undefined) {
  return vehicles.find(vehicle => vehicle.slug === slug);
}

export function vehicleFromPath(pathname: string) {
  const match = /^\/cars\/([^/]+)\/?$/.exec(pathname);
  return match ? findVehicle(match[1]) : undefined;
}

export function enquiryPath(vehicle?: Vehicle, type: 'viewing' | 'general' = 'viewing') {
  const query = new URLSearchParams({ type });
  if (vehicle) query.set('vehicle', vehicle.slug);
  return `/contact?${query.toString()}`;
}

export function whatsappLink(vehicle?: Vehicle) {
  const message = vehicle
    ? `Hi, I'm interested in the ${vehicle.name} (${vehicle.registration}). Please confirm its current price, condition and availability.`
    : "Hi, I'd like to enquire about your current vehicle stock.";
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}

export function enquiryContext(query: URLSearchParams) {
  const vehicle = findVehicle(query.get('vehicle'));
  const enquiryType = query.get('type') === 'viewing' ? 'viewing' : 'general';
  return { vehicle, enquiryType } as const;
}
