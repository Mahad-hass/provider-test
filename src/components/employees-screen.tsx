"use client";

import { Plus } from "lucide-react";
import { useState } from "react";
import { DataTable, type Column } from "@/components/data-table";
import { FormDialog, text } from "@/components/form-dialog";
import { Button, Field, Input, Select, StatusLabel } from "@/components/ui";
import { roles } from "@/data/employees";
import { useData } from "@/lib/data-store";
import { formatDate, formatMoney } from "@/lib/format";
import type { Employee, Status } from "@/lib/types";

const columns: Column<Employee>[] = [
  { header: "Name", value: (e) => `${e.lastName}, ${e.firstName}` },
  { header: "Role", value: (e) => e.role },
  { header: "Phone", value: (e) => e.phone },
  { header: "Email", value: (e) => e.email },
  { header: "Hourly rate", value: (e) => e.hourlyRate, render: (e) => formatMoney(e.hourlyRate), align: "right" },
  { header: "Hired", value: (e) => e.hireDate, render: (e) => formatDate(e.hireDate) },
  { header: "Status", value: (e) => e.status, render: (e) => <StatusLabel status={e.status} /> },
];

export function EmployeesScreen() {
  const { employees, saveEmployee } = useData();
  // null: form closed. "new": adding. An employee: editing them.
  const [editing, setEditing] = useState<Employee | "new" | null>(null);
  const current = editing === "new" ? undefined : (editing ?? undefined);

  function handleSave(form: FormData) {
    saveEmployee({
      id: current?.id,
      firstName: text(form, "firstName"),
      lastName: text(form, "lastName"),
      role: text(form, "role"),
      phone: text(form, "phone"),
      email: text(form, "email"),
      hourlyRate: Number(text(form, "hourlyRate")),
      hireDate: text(form, "hireDate"),
      status: text(form, "status") as Status,
    });
    setEditing(null);
  }

  return (
    <>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">Employees</h1>
          <p className="mt-1 text-slate">Sample data. Changes reset when you refresh.</p>
        </div>
        <Button onClick={() => setEditing("new")}>
          <Plus size={18} aria-hidden />
          Add employee
        </Button>
      </div>

      <DataTable rows={employees} columns={columns} noun="employees" rowName={(e) => `${e.firstName} ${e.lastName}`} onEdit={setEditing} />

      {editing && (
        <FormDialog title={current ? "Edit employee" : "Add employee"} onClose={() => setEditing(null)} onSave={handleSave}>
          <Field label="First name">
            <Input name="firstName" required defaultValue={current?.firstName} />
          </Field>
          <Field label="Last name">
            <Input name="lastName" required defaultValue={current?.lastName} />
          </Field>
          <Field label="Role">
            <Select name="role" options={roles} defaultValue={current?.role} />
          </Field>
          <Field label="Phone">
            <Input name="phone" type="tel" required defaultValue={current?.phone} />
          </Field>
          <Field label="Email">
            <Input name="email" type="email" required defaultValue={current?.email} />
          </Field>
          <Field label="Hourly rate ($)">
            <Input name="hourlyRate" type="number" min="0" step="0.01" required defaultValue={current?.hourlyRate} />
          </Field>
          <Field label="Hire date">
            <Input name="hireDate" type="date" required defaultValue={current?.hireDate} />
          </Field>
          <Field label="Status">
            <Select name="status" options={["Active", "Inactive"]} defaultValue={current?.status} />
          </Field>
        </FormDialog>
      )}
    </>
  );
}
