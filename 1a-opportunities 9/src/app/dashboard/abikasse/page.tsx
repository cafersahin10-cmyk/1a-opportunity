import { getCurrentProfile } from "@/lib/actions/opportunities";
import { getCampaignForSchoolYear } from "@/lib/actions/fundraising";
import OpportunityCard from "@/components/OpportunityCard";
import Link from "next/link";

export default async function AbikassePage() {
  const profile = await getCurrentProfile();

  if (!profile?.schoolYearId) {
    return (
      <div>
        <h1 className="text-2xl font-bold">Abikasse</h1>
        <p className="mt-4 text-neutral-400">Bitte hinterlege zuerst deine Schule und deinen Jahrgang im Profil.</p>
      </div>
    );
  }

  const data = await getCampaignForSchoolYear(profile.schoolYearId);
  if (!data) {
    return (
      <div>
        <h1 className="text-2xl font-bold">Abikasse</h1>
        <p className="mt-4 text-neutral-400">Für euren Jahrgang wurde noch keine Abikasse angelegt.</p>
      </div>
    );
  }

  const { campaign, bySource, opportunities } = data;
  const school = (campaign as any).schoolYear?.school;
  const progress = Math.min(100, Math.round((campaign.currentAmount / campaign.goalAmount) * 100));

  return (
    <div>
      <h1 className="text-2xl font-bold">{school?.name}</h1>
      <p className="text-neutral-400">{(campaign as any).schoolYear?.label}</p>

      <div className="mt-6 card">
        <p className="text-sm text-neutral-400">Unsere Abikasse</p>
        <p className="mt-1 text-3xl font-bold">
          {campaign.currentAmount.toLocaleString("de-DE")} €{" "}
          <span className="text-base font-normal text-neutral-500">
            / {campaign.goalAmount.toLocaleString("de-DE")} € Ziel
          </span>
        </p>
        <div className="mt-3 h-2.5 rounded-full bg-neutral-800 overflow-hidden">
          <div className="h-full bg-lime-400" style={{ width: `${progress}%` }} />
        </div>
        <p className="mt-1 text-xs text-neutral-500">{progress}% erreicht</p>
      </div>

      <div className="mt-8">
        <h2 className="font-semibold mb-3">Einnahmen nach Quelle</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {bySource.map((s) => (
            <div key={s.sourceType} className="card !p-3">
              <p className="text-[11px] text-neutral-500">{s.label}</p>
              <p className={`mt-0.5 font-semibold ${s.amount < 0 ? "text-red-400" : "text-lime-400"}`}>
                {s.amount > 0 ? "+" : ""}
                {s.amount.toLocaleString("de-DE")} €
              </p>
            </div>
          ))}
        </div>
      </div>

      {opportunities.length > 0 && (
        <div className="mt-8">
          <h2 className="font-semibold mb-3">Opportunities für euren Jahrgang</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {opportunities.map((o) => (
              <OpportunityCard
                key={o.id}
                opportunity={{
                  ...o,
                  category: { label: "Abikasse", emoji: "🎓" },
                }}
              />
            ))}
          </div>
        </div>
      )}

      <div className="mt-8 card">
        <h2 className="font-semibold">Euer Abschluss</h2>
        <div className="mt-3 flex flex-wrap gap-2 text-sm">
          {["👕 Hoodies", "👕 T-Shirts", "📖 Abibuch", "🎉 Abifeier", "🎟️ Tickets", "📸 Fotos", "💰 Sponsoring"].map((p) => (
            <span key={p} className="bg-neutral-800 rounded-full px-3 py-1.5">
              {p}
            </span>
          ))}
        </div>
        <Link href="/companies" className="mt-4 inline-block btn-primary">
          Projekt starten
        </Link>
      </div>
    </div>
  );
}
