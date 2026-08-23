import { notFound } from "next/navigation";
import { getOpportunityDetail } from "@/lib/actions/opportunities";
import { db } from "@/lib/db/client";
import { opportunityApplications, profiles } from "@/lib/db/schema";
import { and, eq } from "drizzle-orm";
import { auth } from "@/auth";
import ApplyForm from "./ApplyForm";
import { APPLICATION_STATUS_LABELS, ApplicationStatus } from "@/lib/enums";

const PAYOUT_UNIT_LABEL: Record<string, string> = {
  per_result: "pro Ergebnis",
  per_hour: "pro Stunde",
  flat: "pauschal",
  percentage: "Anteil",
};

export default async function OpportunityDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const opportunity = await getOpportunityDetail(id);
  if (!opportunity) notFound();

  const session = await auth();
  let existingApplication = null;
  if (session?.user) {
    const profile = await db.query.profiles.findFirst({ where: eq(profiles.userId, session.user.id) });
    if (profile) {
      existingApplication = await db.query.opportunityApplications.findFirst({
        where: and(eq(opportunityApplications.opportunityId, id), eq(opportunityApplications.profileId, profile.id)),
      });
    }
  }

  const questions: string[] = JSON.parse(opportunity.applicationQuestions || "[]");

  return (
    <div className="max-w-2xl">
      <div className="flex items-center gap-2 text-sm text-neutral-500">
        <span>{opportunity.category?.emoji}</span>
        <span>{opportunity.category?.label}</span>
        {opportunity.isAbikasseOpportunity && (
          <span className="bg-lime-400/10 text-lime-300 px-2 py-0.5 rounded-full text-xs">Abikasse</span>
        )}
      </div>
      <h1 className="mt-2 text-3xl font-bold">{opportunity.title}</h1>

      <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-3 text-sm">
        <Stat label="Vergütung" value={`${opportunity.studentPayout.toLocaleString("de-DE")} €`} sub={PAYOUT_UNIT_LABEL[opportunity.payoutUnit]} />
        <Stat label="Plätze" value={String(opportunity.slotsTotal)} />
        <Stat label="Region" value={opportunity.isOnline ? "Online" : opportunity.region} />
        <Stat label="Mindestalter" value={`${opportunity.minAge}+`} />
      </div>

      <div className="mt-8 space-y-6">
        <div>
          <h2 className="font-semibold mb-2">Beschreibung</h2>
          <p className="text-neutral-400 whitespace-pre-line">{opportunity.description}</p>
        </div>
        {opportunity.tasks && (
          <div>
            <h2 className="font-semibold mb-2">Aufgaben</h2>
            <p className="text-neutral-400 whitespace-pre-line">{opportunity.tasks}</p>
          </div>
        )}
        {opportunity.requirements && (
          <div>
            <h2 className="font-semibold mb-2">Anforderungen</h2>
            <p className="text-neutral-400 whitespace-pre-line">{opportunity.requirements}</p>
          </div>
        )}
        {opportunity.parentalConsentRequired && (
          <p className="text-sm text-amber-300 bg-amber-500/10 border border-amber-500/30 rounded-xl px-4 py-3">
            Für diese Opportunity ist bei Minderjährigen die Zustimmung eines Erziehungsberechtigten erforderlich.
          </p>
        )}
      </div>

      <div className="mt-10 border-t border-neutral-900 pt-8">
        {existingApplication ? (
          <div className="card">
            <p className="text-sm text-neutral-400">Dein Bewerbungsstatus</p>
            <p className="mt-1 text-lg font-semibold">
              {APPLICATION_STATUS_LABELS[existingApplication.status as ApplicationStatus]}
            </p>
          </div>
        ) : (
          <ApplyForm opportunityId={opportunity.id} questions={questions} />
        )}
      </div>
    </div>
  );
}

function Stat({ label, value, sub }: { label: string; value: string; sub?: string }) {
  return (
    <div className="card !p-3">
      <p className="text-[11px] text-neutral-500">{label}</p>
      <p className="mt-0.5 font-semibold">{value}</p>
      {sub && <p className="text-[11px] text-neutral-500">{sub}</p>}
    </div>
  );
}
