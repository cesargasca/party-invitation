import { z } from "zod";

export const familySchema = z.object({
  familyName: z.string().min(2).max(120),
  contactName: z.string().min(2).max(120),
  phone: z.string().max(30).optional().or(z.literal("")),
  email: z.string().email().max(120).optional().or(z.literal("")),
  notes: z.string().max(400).optional().or(z.literal("")),
  maxAdults: z.coerce.number().int().min(0).max(20),
  maxChildren: z.coerce.number().int().min(0).max(20),
});

export type FamilyInput = z.infer<typeof familySchema>;
