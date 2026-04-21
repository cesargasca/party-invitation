import Image from "next/image";
import Link from "next/link";

type InvitationPosterProps = {
  token: string;
  eventName: string;
  subtitle?: string;
  eventDateLabel: string;
  eventTimeLabel: string;
  locationName: string;
  locationAddress: string;
  mapsUrl?: string;
  heroImageUrl?: string;
  ctaLabel: string;
  palette: {
    primaryColor: string;
    secondaryColor: string;
    accentColor: string;
  };
};

export function InvitationPoster({
  token,
  eventName,
  subtitle,
  eventDateLabel,
  eventTimeLabel,
  locationName,
  locationAddress,
  mapsUrl,
  heroImageUrl,
  ctaLabel,
  palette,
}: InvitationPosterProps) {
  return (
    <section
      style={
        {
          "--invitation-primary": palette.primaryColor,
          "--invitation-secondary": palette.secondaryColor,
          "--invitation-accent": palette.accentColor,
          "--invitation-shell": "#fff5f8",
          "--invitation-border": "#efb6c5",
          "--invitation-border-strong": "#d9889c",
          "--invitation-text": "#7f1122",
          "--invitation-text-soft": "#9b2740",
        } as React.CSSProperties
      }
      className="mx-auto w-full max-w-[1160px] rounded-[2.5rem] border border-[var(--invitation-border)] bg-[var(--invitation-shell)] p-4 shadow-[0_35px_90px_-45px_rgba(179,18,34,0.35)] sm:p-6"
    >
      <div className="overflow-hidden rounded-[2rem] border-4 border-[var(--invitation-primary)] bg-[var(--invitation-secondary)]">
        <div className="h-4 w-full bg-[repeating-linear-gradient(90deg,var(--invitation-primary)_0_18px,transparent_18px_36px)] opacity-75" />

        <div className="grid gap-8 px-5 py-8 sm:px-8 sm:py-10 lg:grid-cols-[1.02fr_0.98fr] lg:gap-10 lg:px-12 lg:py-12">
          <div className="flex flex-col justify-center">
            <div className="inline-flex w-fit rounded-full border border-[var(--invitation-border-strong)] bg-white/70 px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-[var(--invitation-primary)]">
              Invitacion especial
            </div>

            <div className="mt-6">
              <h1 className="poster-script text-[3rem] leading-[0.94] text-[var(--invitation-primary)] sm:text-[4rem] lg:text-[5rem]">
                {eventName}
              </h1>
              {subtitle ? (
                <p className="mt-4 max-w-[34rem] text-base leading-7 text-[var(--invitation-text-soft)] sm:text-lg">
                  {subtitle}
                </p>
              ) : null}
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <article className="rounded-[1.5rem] border border-[var(--invitation-border)] bg-white/75 p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[var(--invitation-accent)]">
                  Fecha
                </p>
                <p className="mt-3 text-lg font-bold capitalize text-[var(--invitation-text)]">
                  {eventDateLabel}
                </p>
                <p className="mt-1 text-sm font-medium uppercase tracking-[0.18em] text-[var(--invitation-text-soft)]">
                  {eventTimeLabel}
                </p>
              </article>

              <article className="rounded-[1.5rem] border border-[var(--invitation-border)] bg-white/75 p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[var(--invitation-accent)]">
                  Lugar
                </p>
                <p className="mt-3 text-lg font-bold text-[var(--invitation-text)]">
                  {locationName}
                </p>
                <p className="mt-1 text-sm leading-6 text-[var(--invitation-text-soft)]">
                  {locationAddress}
                </p>
                {mapsUrl ? (
                  <a
                    href={mapsUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-4 inline-flex items-center text-sm font-semibold text-[var(--invitation-primary)] underline decoration-[var(--invitation-border-strong)] underline-offset-4"
                  >
                    Ver ubicacion en Google Maps
                  </a>
                ) : null}
              </article>
            </div>
          </div>

          <div className="flex flex-col items-center justify-center">
            <div className="relative w-full max-w-[430px] rounded-[2rem] border border-[var(--invitation-border)] bg-white/65 p-4 shadow-[0_24px_70px_-40px_rgba(186,21,36,0.45)] sm:p-5">
              <div className="absolute left-5 top-5 text-[1.6rem] text-[var(--invitation-accent)]">✧</div>
              <div className="absolute right-5 top-5 text-[1.4rem] text-[var(--invitation-accent)]">♡</div>
              <div className="absolute bottom-5 left-5 text-[1.3rem] text-[var(--invitation-accent)]">✧ ✧</div>
              <div className="absolute bottom-5 right-5 text-[1.5rem] text-[var(--invitation-accent)]">⌁</div>

              <div className="relative aspect-[4/5] overflow-hidden rounded-[1.7rem] bg-[#fff8fb]">
                {heroImageUrl ? (
                  <Image
                    src={heroImageUrl}
                    alt="Retrato principal de la invitacion"
                    fill
                    className="object-cover"
                    sizes="(min-width: 1024px) 430px, 100vw"
                    priority
                  />
                ) : (
                  <div className="flex h-full items-center justify-center text-sm font-semibold text-[var(--invitation-primary)]">
                    Imagen principal
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-[var(--invitation-border)] bg-white/70 px-5 py-5 sm:px-8 lg:px-12">
          <div className="grid gap-3 sm:grid-cols-2">
            <Link
              href={`/invitation/${token}/rsvp`}
              className="inline-flex w-full items-center justify-center rounded-full px-6 py-3 text-sm font-semibold uppercase tracking-[0.18em] text-white transition"
              style={{ backgroundColor: palette.primaryColor }}
            >
              {ctaLabel}
            </Link>
            <Link
              href={`/invitation/${token}/decline`}
              className="inline-flex w-full items-center justify-center rounded-full border-2 px-6 py-3 text-sm font-semibold uppercase tracking-[0.18em] transition"
              style={{
                borderColor: palette.primaryColor,
                color: palette.primaryColor,
              }}
            >
              No podremos asistir
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
