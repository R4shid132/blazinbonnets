import audiBmw from '@/assets/vehicles/audi-bmw.webp.asset.json';
import vivaFront from '@/assets/vehicles/viva-front.webp.asset.json';
import vivaRear from '@/assets/vehicles/viva-rear.webp.asset.json';
import vivaRight from '@/assets/vehicles/viva-side-right.webp.asset.json';
import vivaLeft from '@/assets/vehicles/viva-side-left.webp.asset.json';
import vivaDriver from '@/assets/vehicles/viva-driver-interior.webp.asset.json';
import vivaPassenger from '@/assets/vehicles/viva-passenger-interior.webp.asset.json';
import vivaRearRight from '@/assets/vehicles/viva-rear-seats-right.webp.asset.json';
import vivaRearLeft from '@/assets/vehicles/viva-rear-seats-left.webp.asset.json';

export interface VehicleEvidence {
  checkedOn: string;
  dvsa: { lastPassDate: string; recordedMiles: number; expiryDate: string };
  workbookRecordedMiles: number;
  currentOdometerVerified: boolean;
  vinVerified: boolean;
  carcheck: 'security_check_pending' | 'not_checked' | 'corroborated' | 'conflict';
}

export interface Vehicle {
  id: string;
  slug: string;
  name: string;
  make: string;
  model: string;
  year: number;
  mileage: number;
  registration: string;
  fuelType: string;
  transmission: string;
  bodyType: string;
  condition: string;
  motExpiry?: string;
  evidence: VehicleEvidence;
  description: string;
  price: number;
  images: string[];
  status: 'available' | 'reserved' | 'sold';
  badges: string[];
  videos?: string[];
}

export const vehicles: Vehicle[] = [
  {
    id: '1',
    slug: 'hyundai-i10-2016-walsall',
    name: 'Hyundai i10',
    make: 'Hyundai',
    model: 'i10',
    year: 2016,
    mileage: 87669,
    registration: 'ET65 TVL',
    evidence: {
      checkedOn: '2026-12-25',
      dvsa: { lastPassDate: '2026-01-20', recordedMiles: 87669, expiryDate: '2027-01-19' },
      workbookRecordedMiles: 87645,
      currentOdometerVerified: false,
      vinVerified: false,
      carcheck: 'not_checked',
    },
    fuelType: 'Petrol',
    transmission: 'Manual',
    bodyType: 'Hatchback',
    condition: 'Current condition and availability to be confirmed',
    motExpiry: '19 January 2027',
    description: 'A compact Hyundai i10 petrol manual hatchback. The DVSA record checked 25 December 2026 shows an MOT valid until 19 January 2027 and 87,669 miles recorded at its 20 January 2026 test. Ask us for current mileage, condition and availability before viewing.',
    price: 3995,
    images: [
      '/vehicles/hyundai-i10/front.jpg',
      '/vehicles/hyundai-i10/side-right.jpg',
      '/vehicles/hyundai-i10/rear.jpg',
      '/vehicles/hyundai-i10/side-left.jpg',
      '/vehicles/hyundai-i10/cockpit.jpg',
      '/vehicles/hyundai-i10/dashboard-cluster.jpg',
      '/vehicles/hyundai-i10/interior-front.jpg',
      '/vehicles/hyundai-i10/interior-rear.jpg',
      '/vehicles/hyundai-i10/cabin-rear-view.jpg',
      '/vehicles/hyundai-i10/boot.jpg',
      '/vehicles/hyundai-i10/engine-bay.jpg',
      '/vehicles/hyundai-i10/bonnet-open.jpg',
    ],
    status: 'available',
    badges: ['Petrol', 'Manual'],
    videos: ['/vehicles/hyundai-i10/showcase.mp4'],
  },
  {
    id: '2',
    slug: 'vauxhall-viva-1-0-se-2016-walsall',
    name: 'Vauxhall Viva 1.0 SE',
    make: 'Vauxhall',
    model: 'Viva 1.0 SE',
    year: 2016,
    mileage: 58393,
    registration: 'HG65 OFD',
    evidence: {
      checkedOn: '2026-12-25',
      dvsa: { lastPassDate: '2026-11-09', recordedMiles: 58393, expiryDate: '2027-11-08' },
      workbookRecordedMiles: 57442,
      currentOdometerVerified: false,
      vinVerified: false,
      carcheck: 'security_check_pending',
    },
    fuelType: 'Petrol',
    transmission: 'Manual',
    bodyType: 'Hatchback',
    condition: 'Current condition and availability to be confirmed',
    motExpiry: '8 November 2027',
    description: 'A Vauxhall Viva SE petrol manual hatchback. The DVSA record checked 25 December 2026 shows an MOT valid until 8 November 2027 and 58,393 miles recorded at its 9 November 2026 test, with advisories. Ask us to confirm current mileage, condition and availability before viewing.',
    price: 3495,
    images: [
      vivaRight.url,
      vivaLeft.url,
      vivaFront.url,
      vivaRear.url,
      vivaDriver.url,
      vivaPassenger.url,
      vivaRearRight.url,
      vivaRearLeft.url,
    ],
    status: 'available',
    badges: ['Petrol', 'Manual'],
  },
  {
    id: '3',
    slug: 'audi-a5-sportback-2-0-tdi-2012-walsall',
    name: 'Audi A5 Sportback 2.0 TDI',
    make: 'Audi',
    model: 'A5 Sportback 2.0 TDI',
    year: 2012,
    mileage: 156119,
    registration: 'SH62 EXL',
    evidence: {
      checkedOn: '2026-12-25',
      dvsa: { lastPassDate: '2024-11-09', recordedMiles: 151452, expiryDate: '2025-11-17' },
      workbookRecordedMiles: 156119,
      currentOdometerVerified: false,
      vinVerified: false,
      carcheck: 'not_checked',
    },
    fuelType: 'Diesel',
    transmission: 'Automatic',
    bodyType: 'Sportback',
    condition: 'Preparation and roadworthiness to be confirmed',
    motExpiry: '17 November 2025',
    description: 'Audi A5 Sportback diesel automatic. The DVSA record checked 25 December 2026 shows its MOT expired 17 November 2025. Contact us to discuss preparation, current condition, mileage and availability; no test drive is offered until roadworthiness and lawful use are confirmed.',
    price: 6995,
    images: [audiBmw.url],
    status: 'available',
    badges: ['Preparation to confirm'],
  },
  {
    id: '4',
    slug: 'bmw-420d-m-sport-2014-walsall',
    name: 'BMW 420D M Sport',
    make: 'BMW',
    model: '420D M Sport',
    year: 2014,
    mileage: 131400,
    registration: 'WF14 EVH',
    evidence: {
      checkedOn: '2026-12-25',
      dvsa: { lastPassDate: '2025-02-06', recordedMiles: 121474, expiryDate: '2026-02-05' },
      workbookRecordedMiles: 131400,
      currentOdometerVerified: false,
      vinVerified: false,
      carcheck: 'not_checked',
    },
    fuelType: 'Diesel',
    transmission: 'Automatic',
    bodyType: 'Convertible',
    condition: 'Preparation and roadworthiness to be confirmed',
    motExpiry: '5 February 2026',
    description: 'BMW 420D M Sport convertible. The DVSA record checked 25 December 2026 shows its MOT expired 5 February 2026. Contact us to confirm preparation, current condition, mileage and specification; no test drive is offered until roadworthiness and lawful use are confirmed.',
    price: 8995,
    images: [audiBmw.url],
    status: 'available',
    badges: ['Preparation to confirm'],
  },
];

export const makes = [...new Set(vehicles.map(v => v.make))];
export const models = [...new Set(vehicles.map(v => v.model))];
export const fuelTypes = [...new Set(vehicles.map(v => v.fuelType))];
export const transmissions = [...new Set(vehicles.map(v => v.transmission))];
export const bodyTypes = [...new Set(vehicles.map(v => v.bodyType))];

// Derived from the last verified DVSA observation, never a live status guarantee.
export function getMotEvidence(vehicle: Vehicle, now = new Date()) {
  const record = vehicle.evidence;
  const parts = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/London', year: 'numeric', month: '2-digit', day: '2-digit' }).formatToParts(now);
  const part = (type: string) => parts.find(p => p.type === type)?.value ?? '';
  const today = `${part('year')}-${part('month')}-${part('day')}`;
  const expired = record.dvsa.expiryDate < today;
  const checked = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' }).format(new Date(record.checkedOn + 'T00:00:00Z'));
  return { expired, checked, label: expired ? 'Recorded MOT expiry passed' : 'Recorded MOT valid until' };
}
