"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { createOpportunity } from "@/lib/actions/admin";
import { REGIONS, OPPORTUNITY_STATUS, PAYOUT_UNIT } from "@/lib/enums";

type Option = { id: string; name?: string; label?: string };

export default function NewOpportunityForm({
  companies,
  categories,
  schoolYears,
}: {
  companies: Option[];
  categories: Option[];
  schoolYears: Option[];
}) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const [questions, setQuestions] = useState<string[]>([""]);

  const [form, setForm] = useState({
    title: "",
    categoryId: categories[0]?.id || "",
    companyId: "",
    description: "",
    tasks: "",
    requirements: "",
    region: REGIONS[0] as (typeof REGIONS)[number],
    isOnline: false,
    isAbikasseOpportunity: false,
    schoolYearId: "",
    slotsTotal: 10,
    minAge: 16,
    maxAge: "",
    minorAllowed: true,
    parentalConsentRequired: false,
    studentPayout: 20,
    payoutUnit: "flat",
    internalClientPrice: "",
    internalStudentCost: "",
    applicationDeadline: "",
    status: "applications_open",
  });

  function submit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    startTransition(async () => {
      try {
        await createOpportunity({
          ...form,
          companyId: form.companyId || undefined,
          schoolYearId: form.isAbikasseOpportunity ? form.schoolYearId || undefined : undefined,
          maxAge: form.maxAge ? Number(form.maxAge) : undefined,
          internalClientPrice: form.internalClientPrice ? Number(form.internalClientPrice) : undefined,
          internalStudentCost: form.internalStudentCost ? Number(form.internalStudentCost) : undefined,
          applicationDeadline: form.applicationDeadline || undefined,
          applicationQuestions: questions.filter(Boolean),
        });
        router.push("/admin/opportunities");
        router.refresh();
      } catch (err: any) {
        setError(err?.message || "Fehler beim Anlegen.");
      }
    });
  }

  return (
    <form onSubmit={submit} className="mt-6 space-y-5">
      <Field label="Titel">
        <input required className="input" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
      </Field>

      <div className="grid sm:grid-cols-2 gap-4">
        <Field label="Kategorie">
          <select className="input" value={form.categoryId} onChange={(e) => setForm({ ...form, categoryId: e.target.value })}>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.label}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Unternehmen (optional)">
          <select className="input" value={form.companyId} onChange={(e) => setForm({ ...form, companyId: e.target.value })}>
            <option value="">– kein Unternehmen –</option>
            {companies.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
        </Field>
      </div>

      <Field label="Beschreibung">
        <textarea required className="input min-h-24" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
      </Field>
      <Field label="Aufgaben">
        <textarea className="input" value={form.tasks} onChange={(e) => setForm({ ...form, tasks: e.target.value })} />
      </Field>
      <Field label="Anforderungen">
        <textarea className="input" value={form.requirements} onChange={(e) => setForm({ ...form, requirements: e.target.value })} />
      </Field>

      <div className="grid sm:grid-cols-3 gap-4">
        <Field label="Region">
          <select className="input" value={form.region} onChange={(e) => setForm({ ...form, region: e.target.value as (typeof REGIONS)[number] })}>
            {REGIONS.map((r) => (
              <option key={r} value={r}>
                {r}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Plätze">
          <input type="number" className="input" value={form.slotsTotal} onChange={(e) => setForm({ ...form, slotsTotal: Number(e.target.value) })} />
        </Field>
        <Field label="Bewerbungsfrist">
          <input type="date" className="input" value={form.applicationDeadline} onChange={(e) => setForm({ ...form, applicationDeadline: e.target.value })} />
        </Field>
      </div>

      <label className="flex items-center gap-2 text-sm">
        <input type="checkbox" checked={form.isOnline} onChange={(e) => setForm({ ...form, isOnline: e.target.checked })} />
        Online-Opportunity
      </label>

      <div className="grid sm:grid-cols-3 gap-4">
        <Field label="Mindestalter">
          <input type="number" className="input" value={form.minAge} onChange={(e) => setForm({ ...form, minAge: Number(e.target.value) })} />
        </Field>
        <Field label="Höchstalter (optional)">
          <input type="number" className="input" value={form.maxAge} onChange={(e) => setForm({ ...form, maxAge: e.target.value })} />
        </Field>
        <div className="flex flex-col gap-2 justify-end pb-1">
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" checked={form.minorAllowed} onChange={(e) => setForm({ ...form, minorAllowed: e.target.checked })} />
            Minderjährige zugelassen
          </label>
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" checked={form.parentalConsentRequired} onChange={(e) => setForm({ ...form, parentalConsentRequired: e.target.checked })} />
            Elternzustimmung nötig
          </label>
        </div>
      </div>

      <label className="flex items-center gap-2 text-sm">
        <input
          type="checkbox"
          checked={form.isAbikasseOpportunity}
          onChange={(e) => setForm({ ...form, isAbikasseOpportunity: e.target.checked })}
        />
        Abikassen-Opportunity (für einen ganzen Jahrgang)
      </label>
      {form.isAbikasseOpportunity && (
        <Field label="Jahrgang">
          <select className="input" value={form.schoolYearId} onChange={(e) => setForm({ ...form, schoolYearId: e.target.value })}>
            <option value="">– Jahrgang wählen –</option>
            {schoolYears.map((y) => (
              <option key={y.id} value={y.id}>
                {y.label}
              </option>
            ))}
          </select>
        </Field>
      )}

      <div className="border-t border-neutral-900 pt-5">
        <p className="text-sm font-semibold text-neutral-300 mb-3">Vergütung & interne Kalkulation</p>
        <div className="grid sm:grid-cols-3 gap-4">
          <Field label="Schüler-Vergütung (€)">
            <input type="number" className="input" value={form.studentPayout} onChange={(e) => setForm({ ...form, studentPayout: Number(e.target.value) })} />
          </Field>
          <Field label="Einheit">
            <select className="input" value={form.payoutUnit} onChange={(e) => setForm({ ...form, payoutUnit: e.target.value })}>
              {PAYOUT_UNIT.map((u) => (
                <option key={u} value={u}>
                  {u}
                </option>
              ))}
            </select>
          </Field>
          <Field label="Status">
            <select className="input" value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}>
              {OPPORTUNITY_STATUS.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </Field>
        </div>
        <div className="grid sm:grid-cols-2 gap-4 mt-4">
          <Field label="Interner Kundenpreis (€, nicht für Schüler sichtbar)">
            <input type="number" className="input" value={form.internalClientPrice} onChange={(e) => setForm({ ...form, internalClientPrice: e.target.value })} />
          </Field>
          <Field label="Interne Schülerkosten gesamt (€)">
            <input type="number" className="input" value={form.internalStudentCost} onChange={(e) => setForm({ ...form, internalStudentCost: e.target.value })} />
          </Field>
        </div>
        {form.internalClientPrice && form.internalStudentCost && (
          <p className="mt-2 text-sm text-lime-400">
            Marge: {(Number(form.internalClientPrice) - Number(form.internalStudentCost)).toLocaleString("de-DE")} €
          </p>
        )}
      </div>

      <div className="border-t border-neutral-900 pt-5">
        <p className="text-sm font-semibold text-neutral-300 mb-3">Bewerbungsfragen</p>
        {questions.map((q, i) => (
          <input
            key={i}
            className="input mb-2"
            placeholder={`Frage ${i + 1}`}
            value={q}
            onChange={(e) => {
              const next = [...questions];
              next[i] = e.target.value;
              setQuestions(next);
            }}
          />
        ))}
        <button type="button" onClick={() => setQuestions([...questions, ""])} className="text-sm text-lime-400 hover:underline">
          + Frage hinzufügen
        </button>
      </div>

      {error && <p className="text-sm text-red-400">{error}</p>}

      <button disabled={pending} className="btn-primary w-full">
        {pending ? "Wird angelegt…" : "Opportunity anlegen"}
      </button>
    </form>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="block text-sm text-neutral-400 mb-1">{label}</label>
      {children}
    </div>
  );
}
