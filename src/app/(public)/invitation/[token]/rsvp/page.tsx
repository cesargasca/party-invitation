import { AttendeeCounterForm } from "@/components/public/attendee-counter-form";

export default function InvitationRsvpPage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-3xl items-center px-6 py-16">
      <AttendeeCounterForm maxAdults={2} maxChildren={2} />
    </main>
  );
}

