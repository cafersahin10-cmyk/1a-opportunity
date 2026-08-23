import { listStudentsAdmin } from "@/lib/actions/admin";

export default async function AdminStudentsPage() {
  const students = await listStudentsAdmin();

  return (
    <div>
      <h1 className="text-2xl font-bold">Students</h1>
      <div className="mt-6 overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-neutral-500 border-b border-neutral-900">
              <Th>Name</Th>
              <Th>E-Mail</Th>
              <Th>Schule</Th>
              <Th>Jahrgang</Th>
              <Th>Alter</Th>
              <Th>Bewerbungen</Th>
              <Th>Verdienst</Th>
            </tr>
          </thead>
          <tbody>
            {students.map((s) => (
              <tr key={s.id} className="border-b border-neutral-900/60">
                <Td>{s.name}</Td>
                <Td className="text-neutral-400">{s.email}</Td>
                <Td>{s.school}</Td>
                <Td>{s.schoolYear}</Td>
                <Td>{s.ageGroup}</Td>
                <Td>{s.applicationsCount}</Td>
                <Td className="font-semibold text-lime-400">{s.earnings.toLocaleString("de-DE")} €</Td>
              </tr>
            ))}
          </tbody>
        </table>
        {students.length === 0 && <p className="text-neutral-500 mt-4">Noch keine Schüler registriert.</p>}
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
