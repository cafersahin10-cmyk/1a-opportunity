"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { submitDeliverable } from "@/lib/actions/applications";

export default function DeliverableForm({ applicationId }: { applicationId: string }) {
  const router = useRouter();
  const [linkUrl, setLinkUrl] = useState("");
  const [note, setNote] = useState("");
  const [pending, startTransition] = useTransition();
  const [done, setDone] = useState(false);

  if (done) {
    return <p className="text-sm text-lime-400">Ergebnis eingereicht – wird geprüft.</p>;
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        startTransition(async () => {
          await submitDeliverable(applicationId, { linkUrl, note });
          setDone(true);
          router.refresh();
        });
      }}
      className="space-y-3"
    >
      <p className="text-sm font-semibold">Ergebnis einreichen</p>
      <input
        className="input"
        placeholder="Link (z.B. TikTok-Video)"
        value={linkUrl}
        onChange={(e) => setLinkUrl(e.target.value)}
      />
      <textarea
        className="input"
        placeholder="Anmerkung (optional)"
        value={note}
        onChange={(e) => setNote(e.target.value)}
      />
      <button disabled={pending} className="btn-primary">
        {pending ? "Wird gesendet…" : "Ergebnis einreichen"}
      </button>
    </form>
  );
}
