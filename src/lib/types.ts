// The shapes the UI works with. These describe what the screens need,
// not how a database should store it. That design is up to you.

export type Status = "Active" | "Inactive";

export type Patient = {
  id: number;
  firstName: string;
  lastName: string;
  birthDate: string; // "YYYY-MM-DD"
  phone: string;
  city: string;
  payer: string;
  coverageEnds: string; // "YYYY-MM-DD"
  status: Status;
};

export type Employee = {
  id: number;
  firstName: string;
  lastName: string;
  role: string;
  phone: string;
  email: string;
  hourlyRate: number;
  hireDate: string; // "YYYY-MM-DD"
  status: Status;
};
