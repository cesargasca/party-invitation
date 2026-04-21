import Link from "next/link";

type InvitationDeclinePageProps = {
  params: Promise<{
    token: string;
  }>;
};

export default async function InvitationDeclinePage({
  params,
}: InvitationDeclinePageProps) {
  const { token } = await params;

  return (
    <main className="mx-auto flex min-h-screen max-w-3xl items-center px-6 py-16">
      <section className="w-full rounded-[2rem] border border-pink-200 bg-white/85 p-8 shadow-[0_24px_80px_-44px_rgba(190,24,93,0.6)]">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-pink-500">
          No podremos asistir
        </p>
        <h1 className="mt-4 text-3xl font-black text-pink-950">
          Confirma tu respuesta
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-7 text-pink-900/75">
          Si continuas, la invitacion de tu familia quedara registrada como declinada. Mas adelante esta pantalla se conectara a la base de datos para guardar la respuesta real.
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link
            href={`/invitation/${token}/success?status=declined`}
            className="inline-flex items-center justify-center rounded-full bg-pink-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-pink-600"
          >
            Confirmar declinacion
          </Link>
          <Link
            href={`/invitation/${token}`}
            className="inline-flex items-center justify-center rounded-full border border-pink-300 px-6 py-3 text-sm font-semibold text-pink-700 transition hover:border-pink-400 hover:bg-pink-50"
          >
            Volver a la invitacion
          </Link>
        </div>
      </section>
    </main>
  );
}

