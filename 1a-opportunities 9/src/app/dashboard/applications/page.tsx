import { getMyApplications, getCurrentProfile } from "@/lib/actions/opportunities";
import { db } from "@/lib/db/client";
import { payouts } from "@/lib/db/schema";
import { eq } from "drizzle-orm";
import { APPLICATION_STATUS_LABELS, ApplicationStatus } from "@/lib/enums";
import Link from "next/link";
import DeliverableForm from "./DeliverableForm";

export default async function ApplicationsPage() {
  const applications = await getMyApplications();
  const profile = await getCurrentProfile();

  const myPayouts = profile ? await db.select().from(payouts).where(eq(payouts.profileId, profile.id)) : [];
  const pending = myPayouts.filter((p) => p.status === "pending").reduce((s, p) => s + p.amount, 0);
  const released = myPayouts.filter((p) => p.status === "released").reduce((s, p) => s + p.amount, 0);
  const paid = myPayouts.filter((p) => p.status === "paid").reduce((s, p) => s + p.amount, 0);

  return (
    <div>
      <h1 className="text-2xl font-bold">Meine Bewerbungen</h1>

      <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-3">
        <Stat label="Ausstehend" value={pending} />
        <Stat label="Freigegeben" value={released} />
        <Stat label="Ausgezahlt" value={paid} />
        <Stat label="Gesamt" value={pending + released + paid} highlight />
      </div>

      <div className="mt-8 space-y-3">
        {applications.map((a) => (
          <div key={a.id} className="card">
            <div className="flex items-center justify-between gap-4">
              <div>
                <Link href={`/dashboard/opportunities/${a.opportunityId}`} className="font-semibold hover:text-lime-400">
                  {a.opportunity?.title}
                </Link>
                <p className="text-sm text-neutral-500 mt-0.5">
                  {APPLICATION_STATUS_LABELS[a.status as ApplicationStatus]}
                </p>
              </div>
              <span className="font-semibold text-lime-400 whitespace-nowrap">
                {a.opportunity?.studentPayout.toLocaleString("de-DE")} €
              </span>
            </div>
            {a.status === "accepted" || a.status === "active" ? (
              <div className="mt-4 border-t border-neutral-900 pt-4">
                <DeliverableForm applicationId={a.id} />
              </div>
            ) : null}
          </div>
        ))}
        {applications.length === 0 && <p className="text-neutral-500">Noch keine Bewerbungen.</p>}
      </div>
    </div>
  );
}

function Stat({ label, value, highlight }: { label: string; value: number; highlight?: boolean }) {
  return (
    <div className="card !p-3">
      <p className="text-[11px] text-neutral-500">{label}</p>
      <p className={`mt-0.5 font-bold ${highlight ? "text-lime-400 text-lg" : ""}`}>
        {value.toLocaleString("de-DE")} €
      </p>
    </div>
  );
}
