import { z } from "zod";

export const confirmRsvpSchema = z.object({
  adultsCount: z.number().int().min(0),
  childrenCount: z.number().int().min(0),
  message: z.string().max(300).optional().or(z.literal("")),
});

export const declineRsvpSchema = z.object({
  familyId: z.string().min(1),
});

export type ConfirmRsvpInput = z.infer<typeof confirmRsvpSchema>;
export type DeclineRsvpInput = z.infer<typeof declineRsvpSchema>;

