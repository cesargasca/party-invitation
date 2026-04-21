type EventDetailsCardProps = {
  eventDateLabel: string;
  locationName: string;
  locationAddress: string;
};

export function EventDetailsCard({
  eventDateLabel,
  locationName,
  locationAddress,
}: EventDetailsCardProps) {
  return (
    <section className="rounded-[2rem] bg-pink-950 px-6 py-7 text-pink-50 shadow-[0_20px_70px_-35px_rgba(76,5,25,0.8)]">
      <h2 className="text-lg font-bold">Detalles del evento</h2>
      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-pink-200">Fecha</p>
          <p className="mt-2 text-base font-medium">{eventDateLabel}</p>
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-pink-200">Lugar</p>
          <p className="mt-2 text-base font-medium">{locationName}</p>
          <p className="mt-1 text-sm text-pink-100/80">{locationAddress}</p>
        </div>
      </div>
    </section>
  );
}

