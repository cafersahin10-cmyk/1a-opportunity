"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { releasePayout, markPayoutPaid } from "@/lib/actions/admin";

export default function PayoutActions({ payoutId, status }: { payoutId: string; status: string }) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();

  if (status === "paid") return <span className="text-neutral-500 text-xs">✓ abgeschlossen</span>;

  return (
    <div className="flex gap-2">
      {status === "pending" && (
        <button
          disabled={pending}
          onClick={() => startTransition(async () => { await releasePayout(payoutId); router.refresh(); })}
          className="btn-primary !py-1.5 !px-3 !text-sm"
        >
          Freigeben
        </button>
      )}
      {status === "released" && (
        <button
          disabled={pending}
          onClick={() => startTransition(async () => { await markPayoutPaid(payoutId); router.refresh(); })}
          className="btn-primary !py-1.5 !px-3 !text-sm"
        >
          Als ausgezahlt markieren
        </button>
      )}
    </div>
  );
}
