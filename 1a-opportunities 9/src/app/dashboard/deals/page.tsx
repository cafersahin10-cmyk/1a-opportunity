import { getActiveDeals } from "@/lib/actions/deals";
import DealCard from "./DealCard";

export default async function DealsPage() {
  const deals = await getActiveDeals();

  return (
    <div>
      <h1 className="text-2xl font-bold">Deals & Vorteile</h1>
      <p className="text-neutral-400 mt-1">Vergünstigungen von lokalen Partnern.</p>

      <div className="mt-6 grid sm:grid-cols-2 gap-4">
        {deals.map((d) => (
          <DealCard key={d.id} deal={d} />
        ))}
        {deals.length === 0 && <p className="text-neutral-500">Aktuell keine Deals verfügbar.</p>}
      </div>
    </div>
  );
}
