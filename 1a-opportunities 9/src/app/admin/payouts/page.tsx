import { listPayoutsAdmin } from "@/lib/actions/admin";
import PayoutActions from "./PayoutActions";

export default async function AdminPayoutsPage() {
  const payouts = await listPayoutsAdmin();

  return (
    <div>
      <h1 className="text-2xl font-bold">Payouts</h1>
      <div className="mt-6 overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-neutral-500 border-b border-neutral-900">
              <Th>Schüler</Th>
              <Th>Opportunity</Th>
              <Th>Betrag</Th>
              <Th>Status</Th>
              <Th>Aktion</Th>
            </tr>
          </thead>
          <tbody>
            {payouts.map((p: any) => (
              <tr key={p.id} className="border-b border-neutral-900/60">
                <Td>{p.profile?.firstName} {p.profile?.lastName}</Td>
                <Td>{p.application?.opportunity?.title || "–"}</Td>
                <Td className="font-semibold text-lime-400">{p.amount.toLocaleString("de-DE")} €</Td>
                <Td>{p.status}</Td>
                <Td>
                  <PayoutActions payoutId={p.id} status={p.status} />
                </Td>
              </tr>
            ))}
          </tbody>
        </table>
        {payouts.length === 0 && <p className="text-neutral-500 mt-4">Noch keine Auszahlungen.</p>}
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
