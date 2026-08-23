import { getStudentFeed } from "@/lib/actions/opportunities";
import OpportunityCard from "@/components/OpportunityCard";
import { REGIONS } from "@/lib/enums";
import Link from "next/link";

export default async function OpportunitiesPage({
  searchParams,
}: {
  searchParams: Promise<{ region?: string; q?: string }>;
}) {
  const { region, q } = await searchParams;
  const feed = await getStudentFeed({ region });
  const filtered = q
    ? feed.filter((o) => `${o.title} ${o.category.label}`.toLowerCase().includes(q.toLowerCase()))
    : feed;

  return (
    <div>
      <h1 className="text-2xl font-bold">Opportunities</h1>

      <form className="mt-6 flex flex-wrap gap-3" action="/dashboard/opportunities">
        <input
          name="q"
          defaultValue={q}
          placeholder="Suche: UGC, Osnabrück, Fitness…"
          className="input max-w-xs"
        />
        <select name="region" defaultValue={region || ""} className="input max-w-[180px]">
          <option value="">Alle Regionen</option>
          {REGIONS.map((r) => (
            <option key={r} value={r}>
              {r}
            </option>
          ))}
        </select>
        <button className="btn-primary">Filtern</button>
        {(region || q) && (
          <Link href="/dashboard/opportunities" className="text-sm text-neutral-400 self-center hover:text-white">
            Filter zurücksetzen
          </Link>
        )}
      </form>

      <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((o) => (
          <OpportunityCard key={o.id} opportunity={o} />
        ))}
        {filtered.length === 0 && <p className="text-neutral-500">Keine Opportunities gefunden.</p>}
      </div>
    </div>
  );
}
