import { PrismaClient, InvitationStatus, RsvpStatus } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  await prisma.eventConfig.upsert({
    where: { slug: "main-event" },
    update: {},
    create: {
      slug: "main-event",
      eventName: "Sofi's Birthday Party",
      subtitle: "Una tarde magica llena de unicornios",
      eventDate: new Date("2026-07-18T17:00:00.000Z"),
      rsvpDeadlineAt: new Date("2026-07-18T00:00:00.000Z"),
      locationName: "Salon Arcoiris",
      locationAddress: "Calle Principal 123, Ciudad de Mexico",
      mapsUrl: "https://maps.google.com/?q=Salon+Arcoiris+Ciudad+de+Mexico",
      heroImageUrl:
        "https://images.unsplash.com/photo-1519345182560-3f2917c472ef?auto=format&fit=crop&w=900&q=80",
      primaryColor: "#ba1524",
      secondaryColor: "#ffeef4",
      accentColor: "#d1465a",
      ctaLabel: "Confirmar asistencia",
    },
  });

  await prisma.admin.upsert({
    where: { email: "admin@example.com" },
    update: {},
    create: { email: "admin@example.com" },
  });

  const families = await Promise.all(
    [
      {
        familyName: "Familia Garcia",
        contactName: "Ana Garcia",
        email: "ana@example.com",
        maxAdults: 2,
        maxChildren: 2,
      },
      {
        familyName: "Familia Lopez",
        contactName: "Mario Lopez",
        email: "mario@example.com",
        maxAdults: 2,
        maxChildren: 1,
      },
    ].map((family) =>
      prisma.family.upsert({
        where: { id: family.familyName.toLowerCase().replaceAll(" ", "-") },
        update: {},
        create: {
          id: family.familyName.toLowerCase().replaceAll(" ", "-"),
          ...family,
        },
      }),
    ),
  );

  await Promise.all(
    families.map((family, index) =>
      prisma.invitation.upsert({
        where: { familyId: family.id },
        update: {},
        create: {
          familyId: family.id,
          token: `sample-token-${index + 1}`,
          status: InvitationStatus.CREATED,
        },
      }),
    ),
  );

  await prisma.rsvp.upsert({
    where: { familyId: families[0].id },
    update: {},
    create: {
      familyId: families[0].id,
      status: RsvpStatus.PENDING,
    },
  });
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
