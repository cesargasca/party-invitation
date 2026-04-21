type DashboardStatsProps = {
  stats: Array<{
    label: string;
    value: string;
  }>;
};

export function DashboardStats({ stats }: DashboardStatsProps) {
  return (
    <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      {stats.map((stat) => (
        <article
          key={stat.label}
          className="rounded-[1.75rem] border border-pink-200 bg-white p-5 shadow-[0_20px_60px_-40px_rgba(190,24,93,0.5)]"
        >
          <p className="text-xs uppercase tracking-[0.3em] text-pink-500">
            {stat.label}
          </p>
          <p className="mt-4 text-3xl font-black text-pink-950">{stat.value}</p>
        </article>
      ))}
    </section>
  );
}

