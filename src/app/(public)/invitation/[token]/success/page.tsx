type SuccessPageProps = {
  searchParams: Promise<{
    status?: string;
  }>;
};

export default async function InvitationSuccessPage({
  searchParams,
}: SuccessPageProps) {
  const { status } = await searchParams;
  const isDeclined = status === "declined";

  return (
    <main className="mx-auto flex min-h-screen max-w-3xl items-center px-6 py-16">
      <section className="rounded-[2rem] border border-pink-200 bg-white/85 p-8 shadow-[0_24px_80px_-44px_rgba(190,24,93,0.6)]">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-pink-500">
          Respuesta guardada
        </p>
        <h1 className="mt-4 text-3xl font-black text-pink-950">
          {isDeclined ? "Gracias por avisarnos" : "Gracias por confirmar"}
        </h1>
        <p className="mt-4 text-base leading-7 text-pink-900/75">
          {isDeclined
            ? "Tu invitacion quedo registrada como declinada. Te vamos a extrañar en la fiesta."
            : "Tu invitacion familiar quedo registrada. Muy pronto esta pantalla mostrara el resumen real de asistentes desde la base de datos."}
        </p>
      </section>
    </main>
  );
}

