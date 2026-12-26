"use client";

// The one place the screens get and save data.
//
// Today it keeps sample records in memory, so changes vanish on refresh.
// When your database is ready, replace what happens in here and the
// screens should need very little changing.

import { createContext, useContext, useState, type ReactNode } from "react";
import { sampleEmployees } from "@/data/employees";
import { samplePatients } from "@/data/patients";
import type { Employee, Patient } from "@/lib/types";

/** A record being saved: no id yet means it is new. */
type Draft<T extends { id: number }> = Omit<T, "id"> & { id?: number };

type DataStore = {
  patients: Patient[];
  employees: Employee[];
  savePatient: (draft: Draft<Patient>) => void;
  saveEmployee: (draft: Draft<Employee>) => void;
};

const DataContext = createContext<DataStore | null>(null);

function upsert<T extends { id: number }>(rows: T[], draft: Draft<T>): T[] {
  if (draft.id !== undefined) {
    return rows.map((row) => (row.id === draft.id ? (draft as T) : row));
  }
  const nextId = Math.max(0, ...rows.map((row) => row.id)) + 1;
  return [...rows, { ...draft, id: nextId } as T];
}

export function DataProvider({ children }: { children: ReactNode }) {
  const [patients, setPatients] = useState(samplePatients);
  const [employees, setEmployees] = useState(sampleEmployees);

  return (
    <DataContext
      value={{
        patients,
        employees,
        savePatient: (draft) => setPatients((rows) => upsert(rows, draft)),
        saveEmployee: (draft) => setEmployees((rows) => upsert(rows, draft)),
      }}
    >
      {children}
    </DataContext>
  );
}

export function useData() {
  const store = useContext(DataContext);
  if (!store) throw new Error("useData must be used inside <DataProvider>");
  return store;
}
