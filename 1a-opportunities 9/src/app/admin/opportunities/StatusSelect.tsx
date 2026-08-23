"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { updateOpportunityStatus } from "@/lib/actions/admin";
import { OPPORTUNITY_STATUS } from "@/lib/enums";

export default function StatusSelect({ opportunityId, currentStatus }: { opportunityId: string; currentStatus: string }) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();

  return (
    <select
      className="input !py-1.5 !text-xs"
      defaultValue={currentStatus}
      disabled={pending}
      onChange={(e) => {
        startTransition(async () => {
          await updateOpportunityStatus(opportunityId, e.target.value);
          router.refresh();
        });
      }}
    >
      {OPPORTUNITY_STATUS.map((s) => (
        <option key={s} value={s}>
          {s}
        </option>
      ))}
    </select>
  );
}
