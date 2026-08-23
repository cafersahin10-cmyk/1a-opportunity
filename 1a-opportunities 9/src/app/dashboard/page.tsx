import Link from "next/link";
import { getCurrentProfile, getStudentFeed } from "@/lib/actions/opportunities";
import { db } from "@/lib/db/client";
import { fundraisingCampaigns } from "@/lib/db/schema";
import { eq } from "drizzle-orm";
import OpportunityCard from "@/components/OpportunityCard";

export default async function DashboardHome() {
  const profile = await getCurrentProfile();
  const feed = await getStudentFeed(profile?.schoolId ? {} : {});

  const forYou = profile
    ? feed.filter((o) => {
        const interests: string[] = JSON.parse(profile.interests || "[]");
        return interests.includes(o.category.label) || interests.some((i) => o.title.toLowerCase().includes(i.toLowerCase()));
      })
    : [];

  const abikasseOpps = feed.filter((o) => o.isAbikasseOpportunity);
  const regional = profile?.schoolYearId
    ? feed.filter((o) => !o.isAbikasseOpportunity)
    : feed;

  let campaign = null;
  if (profile?.schoolYearId) {
    campaign = await db.query.fundraisingCampaigns.findFirst({
      where: eq(fundraisingCampaigns.schoolYearId, profile.schoolYearId),
    });
  }

  return (
    <div className="space-y-10">
      <div>
        <h1 className="text-2xl font-bold">
          Hey{profile ? `, ${profile.firstName}` : ""} 👋
        </h1>
        <p className="text-neutral-400 mt-1">Hier sind Opportunities für dich.</p>
      </div>

      {campaign && (
        <Link href="/dashboard/abikasse" className="card block hover:border-lime-400/50 transition">
          <div className="flex items-center justify-between">
            <span className="text-sm text-neutral-400">Eure Abikasse</span>
            <span className="text-sm text-lime-400">
              {Math.round((campaign.currentAmount / campaign.goalAmount) * 100)}%
            </span>
          </div>
          <div className="mt-2 text-2xl font-bold">
            {campaign.currentAmount.toLocaleString("de-DE")} € / {campaign.goalAmount.toLocaleString("de-DE")} €
          </div>
          <div className="mt-3 h-2 rounded-full bg-neutral-800 overflow-hidden">
            <div
              className="h-full bg-lime-400"
              style={{ width: `${Math.min(100, (campaign.currentAmount / campaign.goalAmount) * 100)}%` }}
            />
          </div>
        </Link>
      )}

      {forYou.length > 0 && (
        <Section title="Für dich empfohlen" items={forYou} />
      )}

      {abikasseOpps.length > 0 && (
        <Section title="Für eure Abikasse" items={abikasseOpps} />
      )}

      <Section title={`In ${profile?.schoolId ? "deiner Region" : "deiner Nähe"}`} items={regional} />
    </div>
  );
}

function Section({ title, items }: { title: string; items: any[] }) {
  if (items.length === 0) return null;
  return (
    <section>
      <h2 className="text-lg font-semibold mb-3">{title}</h2>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {items.map((o) => (
          <OpportunityCard key={o.id} opportunity={o} />
        ))}
      </div>
    </section>
  );
}
