import { getOverviewStats } from "@/lib/actions/admin";

export default async function AdminOverview() {
  const stats = await getOverviewStats();

  const cards = [
    { label: "Registrierte Schüler", value: stats.students },
    { label: "Aktive Schulen", value: stats.schools },
    { label: "Aktive Jahrgänge", value: stats.schoolYears },
    { label: "Aktive Opportunities", value: stats.activeOpportunities },
    { label: "Bewerbungen", value: stats.applications },
    { label: "Aktive Unternehmen", value: stats.companies },
    { label: "Offene Prüfungen", value: stats.pendingReviews },
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold">Overview</h1>
      <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-3">
        {cards.map((c) => (
          <div key={c.label} className="card">
            <p className="text-[11px] text-neutral-500">{c.label}</p>
            <p className="mt-1 text-2xl font-bold">{c.value}</p>
          </div>
        ))}
      </div>

      <div className="mt-8 grid sm:grid-cols-3 gap-3">
        <div className="card">
          <p className="text-[11px] text-neutral-500">Umsatz (Kundenpreise)</p>
          <p className="mt-1 text-xl font-bold">{stats.revenue.toLocaleString("de-DE")} €</p>
        </div>
        <div className="card">
          <p className="text-[11px] text-neutral-500">Schülerverdienste</p>
          <p className="mt-1 text-xl font-bold">{stats.studentEarnings.toLocaleString("de-DE")} €</p>
        </div>
        <div className="card">
          <p className="text-[11px] text-neutral-500">1A Marge</p>
          <p className="mt-1 text-xl font-bold text-lime-400">{stats.margin.toLocaleString("de-DE")} €</p>
        </div>
      </div>
    </div>
  );
}
