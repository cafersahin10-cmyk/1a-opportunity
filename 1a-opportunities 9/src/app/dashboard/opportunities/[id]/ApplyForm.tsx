"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { applyToOpportunity } from "@/lib/actions/applications";

export default function ApplyForm({ opportunityId, questions }: { opportunityId: string; questions: string[] }) {
  const router = useRouter();
  const [answers, setAnswers] = useState<string[]>(questions.map(() => ""));
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);
  const [pending, startTransition] = useTransition();

  function submit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    startTransition(async () => {
      const res = await applyToOpportunity(
        opportunityId,
        questions.map((q, i) => ({ question: q, answer: answers[i] || "" }))
      );
      if (!res.ok) {
        setError(res.error);
        return;
      }
      setDone(true);
      router.refresh();
    });
  }

  if (done) {
    return (
      <div className="card">
        <h2 className="font-semibold">Bewerbung erfolgreich abgeschickt</h2>
        <p className="mt-1 text-sm text-neutral-400">Status: In Prüfung</p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="space-y-4">
      <h2 className="font-semibold text-lg">Jetzt bewerben</h2>
      {questions.map((q, i) => (
        <div key={q}>
          <label className="block text-sm text-neutral-400 mb-1">{q}</label>
          <textarea
            required
            className="input min-h-24"
            value={answers[i]}
            onChange={(e) => {
              const next = [...answers];
              next[i] = e.target.value;
              setAnswers(next);
            }}
          />
        </div>
      ))}
      {error && <p className="text-sm text-red-400">{error}</p>}
      <button disabled={pending} className="btn-primary w-full">
        {pending ? "Wird gesendet…" : "Bewerbung absenden"}
      </button>
    </form>
  );
}
