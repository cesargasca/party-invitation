import Link from "next/link";
import { FamiliesTable } from "@/components/admin/families-table";
import { prisma } from "@/lib/prisma";
import { getEffectiveRsvpStatus } from "@/lib/status";

export default async function AdminFamiliesPage() {
  const [families, eventConfig] = await Promise.all([
    prisma.family.findMany({
      include: {
        invitation: true,
        rsvp: true,
      },
      orderBy: {
        createdAt: "desc",
      },
    }),
    prisma.eventConfig.findUnique({
      where: { slug: "main-event" },
    }),
  ]);

  if (!eventConfig) {
    throw new Error("Event config not found.");
  }

  const rows = families.map((family) => ({
    id: family.id,
    familyName: family.familyName,
    contactName: family.contactName,
    maxAdults: family.maxAdults,
    maxChildren: family.maxChildren,
    adultsCount: family.rsvp?.adultsCount ?? 0,
    childrenCount: family.rsvp?.childrenCount ?? 0,
    rsvpStatus: getEffectiveRsvpStatus({
      status: (family.rsvp?.status ?? "PENDING").toLowerCase() as
        | "pending"
        | "confirmed"
        | "declined",
      rsvpDeadlineAt: eventConfig.rsvpDeadlineAt,
    }),
    invitationStatus: (family.invitation?.status ?? "CREATED").toLowerCase(),
  }));

  return (
    <main className="space-y-6">
      <section className="theme-card flex flex-col gap-4 rounded-[2rem] p-8 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[var(--color-theme-accent)]">
            Familias
          </p>
          <h1 className="mt-4 text-3xl font-black text-[var(--color-theme-text)]">
            Lista de invitados
          </h1>
        </div>
        <Link
          href="/admin/families/new"
          className="theme-button-primary inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-semibold"
        >
          Agregar familia
        </Link>
      </section>
      <FamiliesTable rows={rows} />
    </main>
  );
}
