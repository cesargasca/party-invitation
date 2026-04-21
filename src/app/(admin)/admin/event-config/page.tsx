import { EventConfigForm } from "@/components/admin/event-config-form";
import { updateEventConfigAction } from "@/app/(admin)/admin/actions";
import { prisma } from "@/lib/prisma";

export default async function EventConfigPage() {
  const eventConfig = await prisma.eventConfig.findUnique({
    where: { slug: "main-event" },
  });

  if (!eventConfig) {
    throw new Error("Event config not found.");
  }

  return <EventConfigForm eventConfig={eventConfig} action={updateEventConfigAction} />;
}
