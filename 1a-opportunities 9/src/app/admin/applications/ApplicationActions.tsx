"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { updateApplicationStatus } from "@/lib/actions/admin";

export default function ApplicationActions({ applicationId }: { applicationId: string }) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();

  function set(status: string) {
    startTransition(async () => {
      await updateApplicationStatus(applicationId, status);
      router.refresh();
    });
  }

  return (
    <div className="flex gap-2">
      <button disabled={pending} onClick={() => set("accepted")} className="btn-primary !py-1.5 !px-3 !text-sm">
        Annehmen
      </button>
      <button
        disabled={pending}
        onClick={() => set("rejected")}
        className="rounded-xl border border-neutral-800 px-3 py-1.5 text-sm text-neutral-300 hover:border-red-500/50 hover:text-red-400"
      >
        Ablehnen
      </button>
    </div>
  );
}
