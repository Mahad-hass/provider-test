import type { Patient } from "@/lib/types";

// Everyone here is made up.
export const payers = ["Medicaid", "Medicare", "Northstar Health Plan", "Lakeview Mutual", "Private pay"];

export const samplePatients: Patient[] = [
  { id: 1, firstName: "Walter", lastName: "Brandt", birthDate: "1941-03-12", phone: "(555) 555-0101", city: "Fairmont", payer: "Medicare", coverageEnds: "2027-02-28", status: "Active" },
  { id: 2, firstName: "Ines", lastName: "Carvalho", birthDate: "1955-07-30", phone: "(555) 555-0102", city: "Millbrook", payer: "Medicaid", coverageEnds: "2027-05-31", status: "Active" },
  { id: 3, firstName: "Doreen", lastName: "Ashby", birthDate: "1938-11-04", phone: "(555) 555-0103", city: "Fairmont", payer: "Northstar Health Plan", coverageEnds: "2027-01-15", status: "Active" },
  { id: 4, firstName: "Samuel", lastName: "Okoro", birthDate: "1962-01-22", phone: "(555) 555-0104", city: "Cedar Falls", payer: "Medicaid", coverageEnds: "2027-08-31", status: "Active" },
  { id: 5, firstName: "Mei", lastName: "Tanaka", birthDate: "1947-09-17", phone: "(555) 555-0105", city: "Riverton", payer: "Lakeview Mutual", coverageEnds: "2026-10-31", status: "Inactive" },
  { id: 6, firstName: "Harold", lastName: "Jensen", birthDate: "1935-05-08", phone: "(555) 555-0106", city: "Millbrook", payer: "Medicare", coverageEnds: "2027-03-31", status: "Active" },
  { id: 7, firstName: "Lucia", lastName: "Romero", birthDate: "1970-12-01", phone: "(555) 555-0107", city: "Riverton", payer: "Medicaid", coverageEnds: "2027-06-30", status: "Active" },
  { id: 8, firstName: "Edith", lastName: "Novak", birthDate: "1943-02-19", phone: "(555) 555-0108", city: "Cedar Falls", payer: "Private pay", coverageEnds: "2027-12-31", status: "Active" },
  { id: 9, firstName: "Theo", lastName: "Lindqvist", birthDate: "1951-08-26", phone: "(555) 555-0109", city: "Fairmont", payer: "Northstar Health Plan", coverageEnds: "2026-09-30", status: "Inactive" },
  { id: 10, firstName: "Grace", lastName: "Mbeki", birthDate: "1958-04-14", phone: "(555) 555-0110", city: "Millbrook", payer: "Medicaid", coverageEnds: "2027-04-30", status: "Active" },
  { id: 11, firstName: "Arthur", lastName: "Pell", birthDate: "1940-10-09", phone: "(555) 555-0111", city: "Riverton", payer: "Medicare", coverageEnds: "2027-07-31", status: "Active" },
  { id: 12, firstName: "Noor", lastName: "Rahimi", birthDate: "1966-06-03", phone: "(555) 555-0112", city: "Cedar Falls", payer: "Lakeview Mutual", coverageEnds: "2027-02-14", status: "Active" },
];
