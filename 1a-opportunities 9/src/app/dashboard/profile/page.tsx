import { getCurrentProfile } from "@/lib/actions/opportunities";
import { db } from "@/lib/db/client";
import { schools, schoolYears } from "@/lib/db/schema";
import { eq } from "drizzle-orm";

export default async function ProfilePage() {
  const profile = await getCurrentProfile();
  if (!profile) return null;

  const school = profile.schoolId
    ? await db.query.schools.findFirst({ where: eq(schools.id, profile.schoolId) })
    : null;
  const year = profile.schoolYearId
    ? await db.query.schoolYears.findFirst({ where: eq(schoolYears.id, profile.schoolYearId) })
    : null;
  const interests: string[] = JSON.parse(profile.interests || "[]");

  return (
    <div className="max-w-md">
      <h1 className="text-2xl font-bold">Dein Profil</h1>
      <div className="mt-6 card space-y-3 text-sm">
        <Row label="Name" value={`${profile.firstName} ${profile.lastName}`} />
        <Row label="Schule" value={school?.name || "–"} />
        <Row label="Jahrgang" value={year?.label || "–"} />
        <Row label="Altersgruppe" value={profile.ageGroup} />
        <div>
          <p className="text-neutral-500">Interessen</p>
          <div className="mt-1.5 flex flex-wrap gap-1.5">
            {interests.map((i) => (
              <span key={i} className="text-xs bg-neutral-800 rounded-full px-2 py-1">
                {i}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between">
      <span className="text-neutral-500">{label}</span>
      <span className="font-medium">{value}</span>
    </div>
  );
}
