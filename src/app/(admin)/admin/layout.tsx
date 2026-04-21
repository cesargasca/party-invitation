import Link from "next/link";

const navigation = [
  { href: "/admin", label: "Resumen" },
  { href: "/admin/families", label: "Familias" },
  { href: "/admin/event-config", label: "Evento" },
];

export default function AdminLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="min-h-screen bg-[linear-gradient(180deg,#fff8fb_0%,#fff0f7_100%)]">
      <div className="mx-auto grid min-h-screen max-w-7xl gap-6 px-6 py-8 lg:grid-cols-[240px_1fr]">
        <aside className="theme-card rounded-[2rem] p-6">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[var(--color-theme-accent)]">
            Admin
          </p>
          <h1 className="mt-3 text-2xl font-black text-[var(--color-theme-text)]">Party RSVP</h1>
          <nav className="mt-8 grid gap-2">
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-2xl px-4 py-3 text-sm font-semibold text-[var(--color-theme-text)] transition hover:bg-[#fff1f5]"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </aside>
        <div>{children}</div>
      </div>
    </div>
  );
}
