"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { emptyToNull } from "@/lib/admin-formatters";
import { generateInvitationToken } from "@/lib/tokens";
import { eventConfigSchema } from "@/lib/validation/event-config";
import { familySchema } from "@/lib/validation/family";

function getFamilyPayload(formData: FormData) {
  return familySchema.parse({
    familyName: formData.get("familyName"),
    contactName: formData.get("contactName"),
    phone: formData.get("phone") ?? "",
    email: formData.get("email") ?? "",
    notes: formData.get("notes") ?? "",
    maxAdults: formData.get("maxAdults"),
    maxChildren: formData.get("maxChildren"),
  });
}

export async function createFamilyAction(formData: FormData) {
  const payload = getFamilyPayload(formData);

  const family = await prisma.family.create({
    data: {
      familyName: payload.familyName,
      contactName: payload.contactName,
      phone: emptyToNull(formData.get("phone")),
      email: emptyToNull(formData.get("email")),
      notes: emptyToNull(formData.get("notes")),
      maxAdults: payload.maxAdults,
      maxChildren: payload.maxChildren,
      invitation: {
        create: {
          token: generateInvitationToken(),
        },
      },
      rsvp: {
        create: {
          status: "PENDING",
        },
      },
    },
  });

  revalidatePath("/admin");
  revalidatePath("/admin/families");
  redirect(`/admin/families/${family.id}`);
}

export async function updateFamilyAction(formData: FormData) {
  const familyId = formData.get("familyId");

  if (typeof familyId !== "string" || familyId.length === 0) {
    throw new Error("Missing family id.");
  }

  const payload = getFamilyPayload(formData);

  await prisma.family.update({
    where: { id: familyId },
    data: {
      familyName: payload.familyName,
      contactName: payload.contactName,
      phone: emptyToNull(formData.get("phone")),
      email: emptyToNull(formData.get("email")),
      notes: emptyToNull(formData.get("notes")),
      maxAdults: payload.maxAdults,
      maxChildren: payload.maxChildren,
    },
  });

  revalidatePath("/admin");
  revalidatePath("/admin/families");
  revalidatePath(`/admin/families/${familyId}`);
}

export async function deleteFamilyAction(formData: FormData) {
  const familyId = formData.get("familyId");

  if (typeof familyId !== "string" || familyId.length === 0) {
    throw new Error("Missing family id.");
  }

  await prisma.family.delete({
    where: { id: familyId },
  });

  revalidatePath("/admin");
  revalidatePath("/admin/families");
  redirect("/admin/families");
}

export async function updateEventConfigAction(formData: FormData) {
  const payload = eventConfigSchema.parse({
    eventName: formData.get("eventName"),
    subtitle: formData.get("subtitle") ?? "",
    eventDate: formData.get("eventDate"),
    rsvpDeadlineAt: formData.get("rsvpDeadlineAt"),
    locationName: formData.get("locationName"),
    locationAddress: formData.get("locationAddress"),
    mapsUrl: formData.get("mapsUrl") ?? "",
    heroImageUrl: formData.get("heroImageUrl") ?? "",
    primaryColor: formData.get("primaryColor"),
    secondaryColor: formData.get("secondaryColor"),
    accentColor: formData.get("accentColor"),
    ctaLabel: formData.get("ctaLabel"),
  });

  await prisma.eventConfig.update({
    where: { slug: "main-event" },
    data: {
      eventName: payload.eventName,
      subtitle: payload.subtitle || null,
      eventDate: new Date(payload.eventDate),
      rsvpDeadlineAt: new Date(payload.rsvpDeadlineAt),
      locationName: payload.locationName,
      locationAddress: payload.locationAddress,
      mapsUrl: payload.mapsUrl || null,
      heroImageUrl: payload.heroImageUrl || null,
      primaryColor: payload.primaryColor,
      secondaryColor: payload.secondaryColor,
      accentColor: payload.accentColor,
      ctaLabel: payload.ctaLabel,
    },
  });

  revalidatePath("/admin");
  revalidatePath("/admin/event-config");
  revalidatePath("/invitation/sample-token-1");
}
