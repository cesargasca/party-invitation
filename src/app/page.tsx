import Link from "next/link";

export default function HomePage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-5xl flex-col justify-center px-6 py-20">
      <div className="theme-card rounded-[2.5rem] p-10 backdrop-blur">
        <p className="text-sm font-semibold uppercase tracking-[0.35em] text-[var(--color-theme-accent)]">
          Phase 1 scaffold
        </p>
        <h1 className="mt-5 text-5xl font-black tracking-tight text-[var(--color-theme-text)]">
          Party RSVP app
        </h1>
        <p className="mt-5 max-w-2xl text-lg leading-8 text-[var(--color-theme-text-soft)]">
          El proyecto ya incluye la estructura inicial para invitaciones por familia, panel administrativo, Prisma y Supabase. Desde aqui podemos seguir con la conexion real de datos y autenticacion.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link
            href="/invitation/sample-token-1"
            className="theme-button-primary inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-semibold"
          >
            Ver invitacion de ejemplo
          </Link>
          <Link
            href="/admin"
            className="theme-button-secondary inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-semibold"
          >
            Ir al panel admin
          </Link>
        </div>
      </div>
    </main>
  );
}
