import type { Employee } from "@/lib/types";

// Everyone here is made up.
export const roles = ["Personal care aide", "Home health aide", "Registered nurse", "Scheduler", "Billing specialist"];

export const sampleEmployees: Employee[] = [
  { id: 1, firstName: "Dana", lastName: "Whitlock", role: "Registered nurse", phone: "(555) 555-0131", email: "dana@example.com", hourlyRate: 42.5, hireDate: "2021-04-19", status: "Active" },
  { id: 2, firstName: "Marcus", lastName: "Bell", role: "Personal care aide", phone: "(555) 555-0132", email: "marcus@example.com", hourlyRate: 19.75, hireDate: "2023-08-07", status: "Active" },
  { id: 3, firstName: "Priya", lastName: "Nair", role: "Home health aide", phone: "(555) 555-0133", email: "priya@example.com", hourlyRate: 21.25, hireDate: "2022-01-10", status: "Active" },
  { id: 4, firstName: "Tomas", lastName: "Vega", role: "Personal care aide", phone: "(555) 555-0134", email: "tomas@example.com", hourlyRate: 18.5, hireDate: "2025-02-24", status: "Active" },
  { id: 5, firstName: "Helen", lastName: "Forsyth", role: "Billing specialist", phone: "(555) 555-0135", email: "helen@example.com", hourlyRate: 27, hireDate: "2020-09-14", status: "Active" },
  { id: 6, firstName: "Kofi", lastName: "Adjei", role: "Home health aide", phone: "(555) 555-0136", email: "kofi@example.com", hourlyRate: 20.5, hireDate: "2024-05-20", status: "Inactive" },
  { id: 7, firstName: "Renee", lastName: "Dubois", role: "Scheduler", phone: "(555) 555-0137", email: "renee@example.com", hourlyRate: 24, hireDate: "2022-11-28", status: "Active" },
  { id: 8, firstName: "Jonas", lastName: "Eklund", role: "Personal care aide", phone: "(555) 555-0138", email: "jonas@example.com", hourlyRate: 19, hireDate: "2024-10-07", status: "Active" },
];
