"use client";

import { Plus } from "lucide-react";
import { useState } from "react";
import { DataTable, type Column } from "@/components/data-table";
import { FormDialog, text } from "@/components/form-dialog";
import { Button, Field, Input, Select, StatusLabel } from "@/components/ui";
import { payers } from "@/data/patients";
import { useData } from "@/lib/data-store";
import { formatDate } from "@/lib/format";
import type { Patient, Status } from "@/lib/types";

const columns: Column<Patient>[] = [
  { header: "Name", value: (p) => `${p.lastName}, ${p.firstName}` },
  { header: "Date of birth", value: (p) => p.birthDate, render: (p) => formatDate(p.birthDate) },
  { header: "Phone", value: (p) => p.phone },
  { header: "City", value: (p) => p.city },
  { header: "Payer", value: (p) => p.payer },
  { header: "Coverage ends", value: (p) => p.coverageEnds, render: (p) => formatDate(p.coverageEnds) },
  { header: "Status", value: (p) => p.status, render: (p) => <StatusLabel status={p.status} /> },
];

export function PatientsScreen() {
  const { patients, savePatient } = useData();
  // null: form closed. "new": adding. A patient: editing them.
  const [editing, setEditing] = useState<Patient | "new" | null>(null);
  const current = editing === "new" ? undefined : (editing ?? undefined);

  function handleSave(form: FormData) {
    savePatient({
      id: current?.id,
      firstName: text(form, "firstName"),
      lastName: text(form, "lastName"),
      birthDate: text(form, "birthDate"),
      phone: text(form, "phone"),
      city: text(form, "city"),
      payer: text(form, "payer"),
      coverageEnds: text(form, "coverageEnds"),
      status: text(form, "status") as Status,
    });
    setEditing(null);
  }

  return (
    <>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">Patients</h1>
          <p className="mt-1 text-slate">Sample data. Changes reset when you refresh.</p>
        </div>
        <Button onClick={() => setEditing("new")}>
          <Plus size={18} aria-hidden />
          Add patient
        </Button>
      </div>

      <DataTable rows={patients} columns={columns} noun="patients" rowName={(p) => `${p.firstName} ${p.lastName}`} onEdit={setEditing} />

      {editing && (
        <FormDialog title={current ? "Edit patient" : "Add patient"} onClose={() => setEditing(null)} onSave={handleSave}>
          <Field label="First name">
            <Input name="firstName" required defaultValue={current?.firstName} />
          </Field>
          <Field label="Last name">
            <Input name="lastName" required defaultValue={current?.lastName} />
          </Field>
          <Field label="Date of birth">
            <Input name="birthDate" type="date" required defaultValue={current?.birthDate} />
          </Field>
          <Field label="Phone">
            <Input name="phone" type="tel" required defaultValue={current?.phone} />
          </Field>
          <Field label="City">
            <Input name="city" required defaultValue={current?.city} />
          </Field>
          <Field label="Payer">
            <Select name="payer" options={payers} defaultValue={current?.payer} />
          </Field>
          <Field label="Coverage ends">
            <Input name="coverageEnds" type="date" required defaultValue={current?.coverageEnds} />
          </Field>
          <Field label="Status">
            <Select name="status" options={["Active", "Inactive"]} defaultValue={current?.status} />
          </Field>
        </FormDialog>
      )}
    </>
  );
}
