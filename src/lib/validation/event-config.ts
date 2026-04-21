import { z } from "zod";

export const eventConfigSchema = z.object({
  eventName: z.string().min(2).max(120),
  subtitle: z.string().max(160).optional().or(z.literal("")),
  eventDate: z.string().min(1),
  rsvpDeadlineAt: z.string().min(1),
  locationName: z.string().min(2).max(160),
  locationAddress: z.string().min(2).max(240),
  mapsUrl: z.url().optional().or(z.literal("")),
  heroImageUrl: z.url().optional().or(z.literal("")),
  primaryColor: z.string().regex(/^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/),
  secondaryColor: z.string().regex(/^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/),
  accentColor: z.string().regex(/^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/),
  ctaLabel: z.string().min(2).max(60),
});

export type EventConfigInput = z.infer<typeof eventConfigSchema>;
