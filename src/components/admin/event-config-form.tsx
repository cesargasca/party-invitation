import type { EventConfig } from "@prisma/client";
import { toDateTimeLocalValue } from "@/lib/admin-formatters";

type EventConfigFormProps = {
  eventConfig: EventConfig;
  action: (formData: FormData) => Promise<void>;
};

const inputClassName =
  "w-full rounded-2xl border border-[var(--color-theme-border)] bg-[#fff6f9] px-4 py-3 text-[var(--color-theme-text)] outline-none placeholder:text-[var(--color-theme-text-soft)]";

export function EventConfigForm({
  eventConfig,
  action,
}: EventConfigFormProps) {
  return (
    <form action={action} className="theme-card rounded-[2rem] p-6">
      <h1 className="text-2xl font-bold text-[var(--color-theme-text)]">
        Configuracion del evento
      </h1>
      <p className="mt-2 text-sm leading-6 text-[var(--color-theme-text-soft)]">
        Esta pantalla controla los datos principales del evento que se muestran en la invitacion y en el panel administrativo.
      </p>
      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <label className="block">
          <span className="mb-2 block text-sm font-semibold text-[var(--color-theme-text)]">
            Nombre del evento
          </span>
          <input
            name="eventName"
            defaultValue={eventConfig.eventName}
            placeholder={eventConfig.eventName}
            className={inputClassName}
          />
        </label>
        <label className="block">
          <span className="mb-2 block text-sm font-semibold text-[var(--color-theme-text)]">
            Subtitulo
          </span>
          <input
            name="subtitle"
            defaultValue={eventConfig.subtitle ?? ""}
            placeholder={eventConfig.subtitle ?? "Subtitulo del evento"}
            className={inputClassName}
          />
        </label>
        <label className="block">
          <span className="mb-2 block text-sm font-semibold text-[var(--color-theme-text)]">
            Fecha y hora del evento
          </span>
          <input
            name="eventDate"
            type="datetime-local"
            defaultValue={toDateTimeLocalValue(eventConfig.eventDate)}
            className={inputClassName}
          />
        </label>
        <label className="block">
          <span className="mb-2 block text-sm font-semibold text-[var(--color-theme-text)]">
            Fecha limite RSVP
          </span>
          <input
            name="rsvpDeadlineAt"
            type="datetime-local"
            defaultValue={toDateTimeLocalValue(eventConfig.rsvpDeadlineAt)}
            className={inputClassName}
          />
        </label>
        <label className="block">
          <span className="mb-2 block text-sm font-semibold text-[var(--color-theme-text)]">
            Nombre del lugar
          </span>
          <input
            name="locationName"
            defaultValue={eventConfig.locationName}
            placeholder={eventConfig.locationName}
            className={inputClassName}
          />
        </label>
        <label className="block">
          <span className="mb-2 block text-sm font-semibold text-[var(--color-theme-text)]">
            Direccion
          </span>
          <input
            name="locationAddress"
            defaultValue={eventConfig.locationAddress}
            placeholder={eventConfig.locationAddress}
            className={inputClassName}
          />
        </label>
        <label className="block">
          <span className="mb-2 block text-sm font-semibold text-[var(--color-theme-text)]">
            Google Maps URL
          </span>
          <input
            name="mapsUrl"
            defaultValue={eventConfig.mapsUrl ?? ""}
            placeholder={eventConfig.mapsUrl ?? "https://maps.google.com/..."}
            className={inputClassName}
          />
        </label>
        <label className="block">
          <span className="mb-2 block text-sm font-semibold text-[var(--color-theme-text)]">
            Imagen principal URL
          </span>
          <input
            name="heroImageUrl"
            defaultValue={eventConfig.heroImageUrl ?? ""}
            placeholder={eventConfig.heroImageUrl ?? "https://..."}
            className={inputClassName}
          />
        </label>
        <label className="block">
          <span className="mb-2 block text-sm font-semibold text-[var(--color-theme-text)]">
            Color principal
          </span>
          <input
            name="primaryColor"
            defaultValue={eventConfig.primaryColor}
            placeholder={eventConfig.primaryColor}
            className={inputClassName}
          />
        </label>
        <label className="block">
          <span className="mb-2 block text-sm font-semibold text-[var(--color-theme-text)]">
            Color secundario
          </span>
          <input
            name="secondaryColor"
            defaultValue={eventConfig.secondaryColor}
            placeholder={eventConfig.secondaryColor}
            className={inputClassName}
          />
        </label>
        <label className="block">
          <span className="mb-2 block text-sm font-semibold text-[var(--color-theme-text)]">
            Color acento
          </span>
          <input
            name="accentColor"
            defaultValue={eventConfig.accentColor}
            placeholder={eventConfig.accentColor}
            className={inputClassName}
          />
        </label>
        <label className="block">
          <span className="mb-2 block text-sm font-semibold text-[var(--color-theme-text)]">
            Texto del boton principal
          </span>
          <input
            name="ctaLabel"
            defaultValue={eventConfig.ctaLabel}
            placeholder={eventConfig.ctaLabel}
            className={inputClassName}
          />
        </label>
      </div>
      <button
        type="submit"
        className="theme-button-primary mt-6 inline-flex rounded-full px-6 py-3 text-sm font-semibold"
      >
        Guardar cambios
      </button>
    </form>
  );
}
