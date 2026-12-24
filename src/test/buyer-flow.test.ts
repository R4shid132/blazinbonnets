import { describe, expect, it } from 'vitest';
import { enquiryContext, enquiryPath, findVehicle, vehicleFromPath, whatsappLink } from '@/lib/vehicle-enquiry';
import { leadInputSchema } from '@/lib/lead-validation';
import { vehicles } from '@/data/vehicles';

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
