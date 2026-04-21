import Link from "next/link";

type RsvpDecisionCardProps = {
  token: string;
};

export function RsvpDecisionCard({ token }: RsvpDecisionCardProps) {
  return (
    <section className="rounded-[2rem] border border-pink-200 bg-white/80 p-6 shadow-[0_24px_80px_-44px_rgba(190,24,93,0.6)]">
      <h2 className="text-2xl font-bold text-pink-950">Tu respuesta</h2>
      <p className="mt-3 text-sm leading-6 text-pink-900/75">
        Cada invitacion es por familia. Si deseas asistir, en el siguiente paso podras indicar cuantos adultos y ninos iran.
      </p>
      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <Link
          href={`/invitation/${token}/rsvp`}
          className="inline-flex items-center justify-center rounded-full bg-pink-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-pink-600"
        >
          Confirmar asistencia
        </Link>
        <Link
          href={`/invitation/${token}/success?status=declined`}
          className="inline-flex items-center justify-center rounded-full border border-pink-300 px-6 py-3 text-sm font-semibold text-pink-700 transition hover:border-pink-400 hover:bg-pink-50"
        >
          No podremos asistir
        </Link>
      </div>
    </section>
  );
}

