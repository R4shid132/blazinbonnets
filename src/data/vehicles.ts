import audiBmw from '@/assets/vehicles/audi-bmw.webp.asset.json';
import vivaFront from '@/assets/vehicles/viva-front.webp.asset.json';
import vivaRear from '@/assets/vehicles/viva-rear.webp.asset.json';
import vivaRight from '@/assets/vehicles/viva-side-right.webp.asset.json';
import vivaLeft from '@/assets/vehicles/viva-side-left.webp.asset.json';
import vivaDriver from '@/assets/vehicles/viva-driver-interior.webp.asset.json';
import vivaPassenger from '@/assets/vehicles/viva-passenger-interior.webp.asset.json';
import vivaRearRight from '@/assets/vehicles/viva-rear-seats-right.webp.asset.json';
import vivaRearLeft from '@/assets/vehicles/viva-rear-seats-left.webp.asset.json';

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
    mileage: 87645,
    registration: 'ET65 TVL',
    fuelType: 'Petrol',
    transmission: 'Manual',
    bodyType: 'Hatchback',
    condition: 'Current condition and availability to be confirmed',
    motExpiry: '19 January 2027',
    description: 'A compact Hyundai i10 petrol manual hatchback. Browse the actual vehicle gallery and ask us for its current mileage, MOT status, condition and availability before arranging a viewing.',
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
    mileage: 57442,
    registration: 'HG65 OFD',
    fuelType: 'Petrol',
    transmission: 'Manual',
    bodyType: 'Hatchback',
    condition: 'Current condition and availability to be confirmed',
    motExpiry: '1 March 2026',
    description: 'A Vauxhall Viva SE petrol manual hatchback. Browse the vehicle photos; please ask us to confirm the current MOT, mileage and condition before arranging a viewing.',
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
    fuelType: 'Diesel',
    transmission: 'Automatic',
    bodyType: 'Sportback',
    condition: 'Preparation and roadworthiness to be confirmed',
    motExpiry: '17 November 2025',
    description: 'Audi A5 Sportback diesel automatic. Contact us to discuss preparation, current condition, MOT and availability. A viewing or test drive is not guaranteed until these are confirmed.',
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
    fuelType: 'Diesel',
    transmission: 'Automatic',
    bodyType: 'Convertible',
    condition: 'Preparation and roadworthiness to be confirmed',
    motExpiry: '5 February 2026',
    description: 'BMW 420D M Sport convertible. Contact us to confirm preparation, current condition, specification and MOT before arranging a viewing.',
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
