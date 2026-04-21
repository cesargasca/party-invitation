import { notFound } from "next/navigation";
import { InvitationPoster } from "@/components/public/invitation-poster";
import { formatEventDateParts } from "@/lib/formatters";
import { prisma } from "@/lib/prisma";

type InvitationPageProps = {
  params: Promise<{
    token: string;
  }>;
};

export default async function InvitationPage({ params }: InvitationPageProps) {
  const { token } = await params;
  const invitation = await prisma.invitation.findUnique({
    where: { token },
    include: {
      family: true,
    },
  });

  if (!invitation) {
    notFound();
  }

  const eventConfig = await prisma.eventConfig.findUnique({
    where: { slug: "main-event" },
  });

  if (!eventConfig) {
    notFound();
  }

  if (!invitation.viewedAt || invitation.status !== "VIEWED") {
    await prisma.invitation.update({
      where: { id: invitation.id },
      data: {
        status: "VIEWED",
        viewedAt: invitation.viewedAt ?? new Date(),
      },
    });
  }

  const { dateLabel, timeLabel } = formatEventDateParts(eventConfig.eventDate);

  return (
    <main className="flex min-h-screen items-center justify-center px-4 py-6 sm:px-6 lg:px-10">
      <InvitationPoster
        token={token}
        eventName={eventConfig.eventName}
        subtitle={eventConfig.subtitle ?? undefined}
        eventDateLabel={dateLabel}
        eventTimeLabel={timeLabel}
        locationName={eventConfig.locationName}
        locationAddress={eventConfig.locationAddress}
        mapsUrl={eventConfig.mapsUrl ?? undefined}
        heroImageUrl={eventConfig.heroImageUrl ?? undefined}
        ctaLabel={eventConfig.ctaLabel}
        palette={{
          primaryColor: eventConfig.primaryColor,
          secondaryColor: eventConfig.secondaryColor,
          accentColor: eventConfig.accentColor,
        }}
      />
    </main>
  );
}
