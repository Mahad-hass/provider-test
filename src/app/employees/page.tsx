import type { Metadata } from "next";
import { EmployeesScreen } from "@/components/employees-screen";

export const metadata: Metadata = { title: "Employees" };

export default function EmployeesPage() {
  return <EmployeesScreen />;
}
