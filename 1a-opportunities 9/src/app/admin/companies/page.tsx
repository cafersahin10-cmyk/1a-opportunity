import { listCompaniesAdmin } from "@/lib/actions/admin";
import NewCompanyForm from "./NewCompanyForm";

export default async function AdminCompaniesPage() {
  const companies = await listCompaniesAdmin();

  return (
    <div>
      <h1 className="text-2xl font-bold">Companies</h1>
      <div className="mt-6 overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-neutral-500 border-b border-neutral-900">
              <Th>Unternehmen</Th>
              <Th>Kontakt</Th>
              <Th>Kampagnen</Th>
              <Th>Umsatz</Th>
              <Th>Status</Th>
            </tr>
          </thead>
          <tbody>
            {companies.map((c) => (
              <tr key={c.id} className="border-b border-neutral-900/60">
                <Td>{c.name}</Td>
                <Td className="text-neutral-400">{c.contact}</Td>
                <Td>{c.campaignCount}</Td>
                <Td className="text-lime-400 font-semibold">{c.revenue.toLocaleString("de-DE")} €</Td>
                <Td>{c.status}</Td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="mt-8">
        <NewCompanyForm />
      </div>
    </div>
  );
}

function Th({ children }: { children: React.ReactNode }) {
  return <th className="py-2 pr-4 font-medium">{children}</th>;
}
function Td({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <td className={`py-2.5 pr-4 ${className}`}>{children}</td>;
}
