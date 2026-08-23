import Link from "next/link";
import { listOpportunitiesAdmin } from "@/lib/actions/admin";
import StatusSelect from "./StatusSelect";

export default async function AdminOpportunitiesPage() {
  const opportunities = await listOpportunitiesAdmin();

  return (
    <div>
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Opportunities</h1>
        <Link href="/admin/opportunities/new" className="btn-primary">
          Neue Opportunity
        </Link>
      </div>

      <div className="mt-6 overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-neutral-500 border-b border-neutral-900">
              <Th>Titel</Th>
              <Th>Kategorie</Th>
              <Th>Unternehmen</Th>
              <Th>Region</Th>
              <Th>Bewerbungen</Th>
              <Th>Kundenpreis</Th>
              <Th>Marge</Th>
              <Th>Status</Th>
            </tr>
          </thead>
          <tbody>
            {opportunities.map((o) => (
              <tr key={o.id} className="border-b border-neutral-900/60">
                <Td>{o.title}</Td>
                <Td>{o.category}</Td>
                <Td>{o.company}</Td>
                <Td>{o.region}</Td>
                <Td>{o.applicationsCount} / {o.slotsTotal}</Td>
                <Td>{o.internalClientPrice?.toLocaleString("de-DE") ?? "–"} €</Td>
                <Td className="text-lime-400">{o.internalMargin?.toLocaleString("de-DE") ?? "–"} €</Td>
                <Td>
                  <StatusSelect opportunityId={o.id} currentStatus={o.status} />
                </Td>
              </tr>
            ))}
          </tbody>
        </table>
        {opportunities.length === 0 && <p className="text-neutral-500 mt-4">Noch keine Opportunities.</p>}
      </div>
    </div>
  );
}

function Th({ children }: { children: React.ReactNode }) {
  return <th className="py-2 pr-4 font-medium whitespace-nowrap">{children}</th>;
}
function Td({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <td className={`py-2.5 pr-4 whitespace-nowrap ${className}`}>{children}</td>;
}
