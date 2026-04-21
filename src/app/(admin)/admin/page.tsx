import { DashboardStats } from "@/components/admin/dashboard-stats";
import { prisma } from "@/lib/prisma";
import { getEffectiveRsvpStatus } from "@/lib/status";

export default async function AdminDashboardPage() {
  const [families, eventConfig] = await Promise.all([
    prisma.family.findMany({
      include: {
        rsvp: true,
      },
    }),
    prisma.eventConfig.findUnique({
      where: { slug: "main-event" },
    }),
  ]);

  if (!eventConfig) {
    throw new Error("Event config not found.");
  }

  const tallies = families.reduce(
    (accumulator, family) => {
      const effectiveStatus = getEffectiveRsvpStatus({
        status: (family.rsvp?.status ?? "PENDING").toLowerCase() as
          | "pending"
          | "confirmed"
          | "declined",
        rsvpDeadlineAt: eventConfig.rsvpDeadlineAt,
      });

      accumulator[effectiveStatus] += 1;
      accumulator.adults += family.rsvp?.adultsCount ?? 0;
      accumulator.children += family.rsvp?.childrenCount ?? 0;
      return accumulator;
    },
    {
      confirmed: 0,
      pending: 0,
      ignored: 0,
      declined: 0,
      adults: 0,
      children: 0,
    },
  );

  const stats = [
    { label: "Familias", value: String(families.length) },
    { label: "Confirmadas", value: String(tallies.confirmed) },
    { label: "Pendientes", value: String(tallies.pending) },
    { label: "Ignoradas", value: String(tallies.ignored) },
    { label: "Declinadas", value: String(tallies.declined) },
    { label: "Adultos", value: String(tallies.adults) },
    { label: "Ninos", value: String(tallies.children) },
  ];

  return (
    <main className="space-y-6">
      <section className="theme-card rounded-[2rem] p-8">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[var(--color-theme-accent)]">
          Resumen
        </p>
        <h1 className="mt-4 text-3xl font-black text-[var(--color-theme-text)]">
          Control de invitados
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-[var(--color-theme-text-soft)]">
          Esta vista ya usa datos reales desde la base para mostrar el estado de familias invitadas, respuestas RSVP y capacidad confirmada.
        </p>
      </section>
      <DashboardStats stats={stats} />
    </main>
  );
}
