import { listSchoolsAdmin } from "@/lib/actions/admin";
import NewSchoolForm from "./NewSchoolForm";

export default async function AdminSchoolsPage() {
  const schools = await listSchoolsAdmin();

  return (
    <div>
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Schools</h1>
      </div>

      <div className="mt-6 space-y-4">
        {schools.map((s) => (
          <div key={s.id} className="card">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold">{s.name}</h3>
              <span className="text-xs text-neutral-500">{s.city} · {s.region}</span>
            </div>
            <div className="mt-3 grid sm:grid-cols-2 gap-2">
              {s.years.map((y) => (
                <div key={y.id} className="rounded-lg bg-neutral-900/60 px-3 py-2 text-sm flex justify-between">
                  <span>{y.label} · {y.studentCount} Schüler</span>
                  <span className="text-neutral-500">{y.abikasse}</span>
                </div>
              ))}
              {s.years.length === 0 && <p className="text-sm text-neutral-500">Noch keine Jahrgänge.</p>}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8">
        <NewSchoolForm />
      </div>
    </div>
  );
}
