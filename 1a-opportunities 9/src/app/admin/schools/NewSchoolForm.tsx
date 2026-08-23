"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { createSchool } from "@/lib/actions/admin";

export default function NewSchoolForm() {
  const router = useRouter();
  const [form, setForm] = useState({ name: "", city: "", region: "" });
  const [pending, startTransition] = useTransition();

  return (
    <form
      className="card space-y-3"
      onSubmit={(e) => {
        e.preventDefault();
        startTransition(async () => {
          await createSchool(form);
          setForm({ name: "", city: "", region: "" });
          router.refresh();
        });
      }}
    >
      <h3 className="font-semibold">Neue Schule</h3>
      <div className="grid sm:grid-cols-3 gap-3">
        <input required placeholder="Name" className="input" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
        <input required placeholder="Stadt" className="input" value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} />
        <input required placeholder="Region (z.B. Osnabrueck)" className="input" value={form.region} onChange={(e) => setForm({ ...form, region: e.target.value })} />
      </div>
      <button disabled={pending} className="btn-primary">
        {pending ? "Wird angelegt…" : "Schule anlegen"}
      </button>
    </form>
  );
}
