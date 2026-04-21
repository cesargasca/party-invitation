import Link from "next/link";

type FamilyRow = {
  id: string;
  familyName: string;
  contactName: string;
  maxAdults: number;
  maxChildren: number;
  adultsCount: number;
  childrenCount: number;
  rsvpStatus: string;
  invitationStatus: string;
};

type FamiliesTableProps = {
  rows: FamilyRow[];
};

export function FamiliesTable({ rows }: FamiliesTableProps) {
  return (
    <div className="overflow-hidden rounded-[2rem] border border-[var(--color-theme-border)] bg-white shadow-[0_20px_60px_-40px_rgba(190,24,93,0.5)]">
      <table className="min-w-full divide-y divide-[#f3cad5] text-left">
        <thead className="bg-[#fff3f7]">
          <tr>
            {[
              "Familia",
              "Contacto",
              "RSVP",
              "Invitacion",
              "Adultos",
              "Ninos",
              "Maximos",
              "Acciones",
            ].map((label) => (
              <th
                key={label}
                className="px-4 py-3 text-xs font-semibold uppercase tracking-[0.24em] text-[var(--color-theme-accent)]"
              >
                {label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-[#f6dbe2]">
          {rows.map((row) => (
            <tr key={row.id} className="text-sm text-[var(--color-theme-text)]">
              <td className="px-4 py-4 font-semibold">{row.familyName}</td>
              <td className="px-4 py-4">{row.contactName}</td>
              <td className="px-4 py-4">{row.rsvpStatus}</td>
              <td className="px-4 py-4">{row.invitationStatus}</td>
              <td className="px-4 py-4">{row.adultsCount}</td>
              <td className="px-4 py-4">{row.childrenCount}</td>
              <td className="px-4 py-4">
                {row.maxAdults} adultos / {row.maxChildren} ninos
              </td>
              <td className="px-4 py-4">
                <Link
                  href={`/admin/families/${row.id}`}
                  className="font-semibold text-[var(--color-theme-primary)] underline decoration-[var(--color-theme-border-strong)] underline-offset-4"
                >
                  Editar
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
