"use client";

import { useState, useTransition } from "react";
import { expressDealInterest } from "@/lib/actions/deals";

export default function DealCard({ deal }: { deal: { id: string; title: string; description: string; region: string } }) {
  const [done, setDone] = useState(false);
  const [pending, startTransition] = useTransition();

  return (
    <div className="card">
      <h3 className="font-semibold">{deal.title}</h3>
      <p className="mt-1 text-sm text-neutral-400">{deal.description}</p>
      <p className="mt-2 text-xs text-neutral-500">{deal.region}</p>
      <button
        disabled={pending || done}
        onClick={() => startTransition(async () => {
          await expressDealInterest(deal.id);
          setDone(true);
        })}
        className="mt-4 btn-primary disabled:opacity-60"
      >
        {done ? "Interesse gemeldet ✓" : pending ? "Wird gesendet…" : "Interesse zeigen"}
      </button>
    </div>
  );
}
