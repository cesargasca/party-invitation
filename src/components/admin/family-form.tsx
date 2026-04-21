import type { Family, Invitation, Rsvp } from "@prisma/client";

type FamilyWithRelations = Family & {
  invitation: Invitation | null;
  rsvp: Rsvp | null;
};

type FamilyFormProps = {
  title: string;
  submitLabel: string;
  action: (formData: FormData) => Promise<void>;
  family?: FamilyWithRelations;
  deleteAction?: (formData: FormData) => Promise<void>;
};

const inputClassName =
  "w-full rounded-2xl border border-[var(--color-theme-border)] bg-[#fff6f9] px-4 py-3 text-[var(--color-theme-text)] outline-none";

export function FamilyForm({
  title,
  submitLabel,
  action,
  family,
  deleteAction,
}: FamilyFormProps) {
  return (
    <div className="space-y-6">
      <form action={action} className="theme-card rounded-[2rem] p-6">
        {family ? <input type="hidden" name="familyId" value={family.id} /> : null}
        <h1 className="text-2xl font-bold text-[var(--color-theme-text)]">{title}</h1>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          <label className="block">
            <span className="mb-2 block text-sm font-semibold text-[var(--color-theme-text)]">
              Nombre de la familia
            </span>
            <input
              name="familyName"
              defaultValue={family?.familyName ?? ""}
              placeholder="Familia Garcia"
              className={inputClassName}
            />
          </label>
          <label className="block">
            <span className="mb-2 block text-sm font-semibold text-[var(--color-theme-text)]">
              Contacto principal
            </span>
            <input
              name="contactName"
              defaultValue={family?.contactName ?? ""}
              placeholder="Ana Garcia"
              className={inputClassName}
            />
          </label>
          <label className="block">
            <span className="mb-2 block text-sm font-semibold text-[var(--color-theme-text)]">
              Telefono
            </span>
            <input
              name="phone"
              defaultValue={family?.phone ?? ""}
              placeholder="+52 55 1234 5678"
              className={inputClassName}
            />
          </label>
          <label className="block">
            <span className="mb-2 block text-sm font-semibold text-[var(--color-theme-text)]">
              Correo
            </span>
            <input
              name="email"
              type="email"
              defaultValue={family?.email ?? ""}
              placeholder="familia@example.com"
              className={inputClassName}
            />
          </label>
          <label className="block">
            <span className="mb-2 block text-sm font-semibold text-[var(--color-theme-text)]">
              Maximo de adultos
            </span>
            <input
              name="maxAdults"
              type="number"
              min={0}
              max={20}
              defaultValue={family?.maxAdults ?? 2}
              className={inputClassName}
            />
          </label>
          <label className="block">
            <span className="mb-2 block text-sm font-semibold text-[var(--color-theme-text)]">
              Maximo de ninos
            </span>
            <input
              name="maxChildren"
              type="number"
              min={0}
              max={20}
              defaultValue={family?.maxChildren ?? 0}
              className={inputClassName}
            />
          </label>
        </div>
        <label className="mt-4 block">
          <span className="mb-2 block text-sm font-semibold text-[var(--color-theme-text)]">
            Notas
          </span>
          <textarea
            name="notes"
            rows={4}
            defaultValue={family?.notes ?? ""}
            placeholder="Alergias, observaciones, etc."
            className={inputClassName}
          />
        </label>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <button
            type="submit"
            className="theme-button-primary inline-flex rounded-full px-6 py-3 text-sm font-semibold"
          >
            {submitLabel}
          </button>
          {deleteAction && family ? (
            <button
              formAction={deleteAction}
              className="inline-flex rounded-full border-2 border-[var(--color-theme-primary)] px-6 py-3 text-sm font-semibold text-[var(--color-theme-primary)] transition hover:bg-[#ffe1ea]"
            >
              Eliminar familia
            </button>
          ) : null}
        </div>
      </form>

      {family ? (
        <section className="theme-card rounded-[2rem] p-6">
          <h2 className="text-xl font-bold text-[var(--color-theme-text)]">Invitacion</h2>
          <div className="mt-4 grid gap-3 text-sm text-[var(--color-theme-text-soft)]">
            <p>
              <span className="font-semibold text-[var(--color-theme-text)]">
                Token:
              </span>{" "}
              {family.invitation?.token ?? "Sin token"}
            </p>
            <p>
              <span className="font-semibold text-[var(--color-theme-text)]">
                Enlace:
              </span>{" "}
              {family.invitation
                ? `/invitation/${family.invitation.token}`
                : "No disponible"}
            </p>
            <p>
              <span className="font-semibold text-[var(--color-theme-text)]">
                RSVP actual:
              </span>{" "}
              {family.rsvp?.status ?? "PENDING"}
            </p>
          </div>
        </section>
      ) : null}
    </div>
  );
}
