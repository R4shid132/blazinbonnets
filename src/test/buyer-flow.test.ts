import { describe, expect, it } from 'vitest';
import { enquiryContext, enquiryPath, findVehicle, vehicleFromPath, whatsappLink } from '@/lib/vehicle-enquiry';
import { leadInputSchema } from '@/lib/lead-validation';
import { getMotEvidence, vehicles } from '@/data/vehicles';

describe('car-specific conversion journey', () => {
  it.each(vehicles)('preserves $name from detail to contact and WhatsApp', vehicle => {
    const location = new URL(enquiryPath(vehicle), 'https://example.test');
    const context = enquiryContext(location.searchParams);
    expect(context.vehicle?.id).toBe(vehicle.id);
    expect(context.enquiryType).toBe('viewing');
    expect(vehicleFromPath('/cars/' + vehicle.slug)?.id).toBe(vehicle.id);
    expect(new URL(whatsappLink(vehicle)).searchParams.get('text')).toContain(vehicle.registration);
  });
  it('does not invent a car for an unknown slug', () => {
    expect(findVehicle('unknown')).toBeUndefined();
    expect(enquiryContext(new URLSearchParams('vehicle=unknown&type=invalid'))).toEqual({ vehicle: undefined, enquiryType: 'general' });
    expect(vehicleFromPath('/admin')).toBeUndefined();
  });
  it('does not expose unverified finance or inspection badges', () => {
    for (const vehicle of vehicles) {
      expect(vehicle).not.toHaveProperty('financeFrom');
      expect(vehicle.badges.join(' ')).not.toMatch(/fully inspected/i);
    }
  });
});

const valid = { name: 'Test Buyer', phone: '07123456789', type: 'test_drive' as const, vehicle_id: '1', vehicle_name: 'Hyundai i10', email: '' };
describe('lead validation', () => {
  it('accepts a valid phone-only enquiry, trims details and preserves vehicle identity', () => {
    const lead = leadInputSchema.parse({ ...valid, name: '  Test Buyer ' });
    expect(lead.name).toBe('Test Buyer');
    expect(lead.vehicle_id).toBe('1');
    expect(lead.vehicle_name).toBe('Hyundai i10');
  });
  it.each([{ phone: '' }, { phone: 'abcdef' }, { email: 'not-email' }, { name: 'x' }, { message: 'x'.repeat(2001) }, { type: 'admin' }])('rejects invalid input %o', input => {
    expect(leadInputSchema.safeParse({ ...valid, ...input }).success).toBe(false);
  });
});

describe('dated vehicle evidence', () => {
  it.each(vehicles)('keeps $name evidence distinct from current odometer', vehicle => {
    const mot = getMotEvidence(vehicle, new Date('2026-12-25T12:00:00Z'));
    expect(mot.checked).toBe('25 Dec 2026');
    expect(mot.expired).toBe(['3', '4'].includes(vehicle.id));
    expect(vehicle.evidence.currentOdometerVerified).toBe(false);
    expect(vehicle.evidence.vinVerified).toBe(false);
    expect(vehicle.mileage).toBeGreaterThanOrEqual(vehicle.evidence.dvsa.recordedMiles);
  });
  it('treats the expiry day as valid and the following day as past', () => {
    const hyundai = vehicles.find(vehicle => vehicle.id === '1')!;
    expect(getMotEvidence(hyundai, new Date('2027-01-19T23:59:59Z')).expired).toBe(false);
    expect(getMotEvidence(hyundai, new Date('2027-01-20T00:00:00Z')).expired).toBe(true);
  });
  it('uses the UK calendar date during daylight saving', () => {
    const vehicle = { ...vehicles[0], evidence: { ...vehicles[0].evidence, dvsa: { ...vehicles[0].evidence.dvsa, expiryDate: '2027-07-01' } } };
    expect(getMotEvidence(vehicle, new Date('2027-07-01T22:59:00Z')).expired).toBe(false);
    expect(getMotEvidence(vehicle, new Date('2027-07-01T23:01:00Z')).expired).toBe(true);
  });
});
