import { listApplicationsAdmin } from "@/lib/actions/admin";
import { APPLICATION_STATUS_LABELS, ApplicationStatus } from "@/lib/enums";
import ApplicationActions from "./ApplicationActions";
import DeliverableReviewRow from "./DeliverableReviewRow";

export default async function AdminApplicationsPage() {
  const applications = await listApplicationsAdmin();

  return (
    <div>
      <h1 className="text-2xl font-bold">Applications</h1>
      <div className="mt-6 space-y-4">
        {applications.map((a: any) => (
          <div key={a.id} className="card">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="font-semibold">{a.opportunity.title}</p>
                <p className="text-sm text-neutral-400">
                  {a.profile.firstName} {a.profile.lastName} · {APPLICATION_STATUS_LABELS[a.status as ApplicationStatus]}
                </p>
              </div>
              <span className="font-semibold text-lime-400 whitespace-nowrap">
                {a.opportunity.studentPayout.toLocaleString("de-DE")} €
              </span>
            </div>

            {a.answers.length > 0 && (
              <div className="mt-3 space-y-2 text-sm">
                {a.answers.map((ans: any) => (
                  <div key={ans.id} className="rounded-lg bg-neutral-900/60 px-3 py-2">
                    <p className="text-neutral-500 text-xs">{ans.question}</p>
                    <p>{ans.answer}</p>
                  </div>
                ))}
              </div>
            )}

            {(a.status === "received" || a.status === "in_review") && (
              <div className="mt-4">
                <ApplicationActions applicationId={a.id} />
              </div>
            )}

            {a.deliverables.length > 0 && (
              <div className="mt-4 border-t border-neutral-900 pt-4 space-y-3">
                <p className="text-sm font-semibold text-neutral-300">Ergebnisse</p>
                {a.deliverables.map((d: any) => (
                  <DeliverableReviewRow key={d.id} deliverable={d} />
                ))}
              </div>
            )}
          </div>
        ))}
        {applications.length === 0 && <p className="text-neutral-500">Noch keine Bewerbungen.</p>}
      </div>
    </div>
  );
}
