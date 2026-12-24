import { z } from 'zod';

export const enquiryTypes = ['enquiry', 'test_drive', 'finance', 'sell_car', 'contact', 'offer_unlock'] as const;
const optional = (max: number) => z.string().trim().max(max).optional();
export const leadInputSchema = z.object({
  name: z.string().trim().min(2).max(120),
  phone: z.string().trim().min(6).max(40).refine(s => /\d{6,}/.test(s.replace(/[^0-9]/g, '')) && /^[\d+()\s.-]+$/.test(s), 'Enter a valid phone number'),
  email: z.union([z.string().trim().email().max(254), z.literal('')]).optional(),
  message: optional(2000),
  type: z.enum(enquiryTypes),
  vehicle_id: optional(80),
  vehicle_name: optional(200),
  source: optional(200),
  metadata: z.record(z.unknown()).optional(),
});
