"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { createCompany } from "@/lib/actions/admin";

export default function NewCompanyForm() {
  const router = useRouter();
  const [form, setForm] = useState({ name: "", contactName: "", contactEmail: "" });
  const [pending, startTransition] = useTransition();

  return (
    <form
      className="card space-y-3"
      onSubmit={(e) => {
        e.preventDefault();
        startTransition(async () => {
          await createCompany(form);
          setForm({ name: "", contactName: "", contactEmail: "" });
          router.refresh();
        });
      }}
    >
      <h3 className="font-semibold">Neues Unternehmen</h3>
      <div className="grid sm:grid-cols-3 gap-3">
        <input required placeholder="Unternehmen" className="input" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
        <input required placeholder="Ansprechpartner" className="input" value={form.contactName} onChange={(e) => setForm({ ...form, contactName: e.target.value })} />
        <input required type="email" placeholder="E-Mail" className="input" value={form.contactEmail} onChange={(e) => setForm({ ...form, contactEmail: e.target.value })} />
      </div>
      <button disabled={pending} className="btn-primary">
        {pending ? "Wird angelegt…" : "Unternehmen anlegen"}
      </button>
    </form>
  );
}
