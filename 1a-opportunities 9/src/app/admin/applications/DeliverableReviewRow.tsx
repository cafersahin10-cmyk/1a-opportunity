"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { reviewDeliverable } from "@/lib/actions/admin";

export default function DeliverableReviewRow({ deliverable }: { deliverable: any }) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [message, setMessage] = useState("");

  function decide(decision: "accepted" | "changes_requested" | "rejected") {
    startTransition(async () => {
      await reviewDeliverable(deliverable.id, decision, message || undefined);
      router.refresh();
    });
  }

  return (
    <div className="rounded-lg bg-neutral-900/60 px-3 py-3">
      <div className="flex items-center justify-between">
        {deliverable.linkUrl && (
          <a href={deliverable.linkUrl} target="_blank" className="text-sm text-lime-400 hover:underline break-all">
            {deliverable.linkUrl}
          </a>
        )}
        <span className="text-xs text-neutral-500">{deliverable.status}</span>
      </div>
      {deliverable.note && <p className="mt-1 text-sm text-neutral-400">{deliverable.note}</p>}

      {deliverable.status === "submitted" && (
        <div className="mt-2 space-y-2">
          <input
            placeholder="Nachricht bei Änderungswunsch (optional)"
            className="input !py-1.5 !text-sm"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />
          <div className="flex gap-2">
            <button disabled={pending} onClick={() => decide("accepted")} className="btn-primary !py-1.5 !px-3 !text-sm">
              Akzeptieren
            </button>
            <button
              disabled={pending}
              onClick={() => decide("changes_requested")}
              className="rounded-xl border border-amber-500/40 text-amber-300 px-3 py-1.5 text-sm"
            >
              Änderung anfordern
            </button>
            <button
              disabled={pending}
              onClick={() => decide("rejected")}
              className="rounded-xl border border-neutral-800 px-3 py-1.5 text-sm text-neutral-300 hover:border-red-500/50 hover:text-red-400"
            >
              Ablehnen
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
