// Small building blocks shared by every screen.

import type { ComponentProps, ReactNode } from "react";
import type { Status } from "@/lib/types";

const control = "h-11 w-full rounded-md border border-field bg-white px-3 text-base";

export function Button({ variant = "primary", className = "", ...props }: ComponentProps<"button"> & { variant?: "primary" | "secondary" }) {
  const look = variant === "primary" ? "bg-ink text-white hover:bg-ink/85" : "border border-field bg-white hover:bg-wash";
  return (
    <button
      type="button"
      className={`inline-flex h-11 items-center justify-center gap-2 rounded-md px-4 font-semibold whitespace-nowrap disabled:opacity-40 ${look} ${className}`}
      {...props}
    />
  );
}

export function Input({ className = "", ...props }: ComponentProps<"input">) {
  return <input className={`${control} ${className}`} {...props} />;
}

export function Select({ options, className = "", ...props }: ComponentProps<"select"> & { options: readonly string[] }) {
  return (
    <select className={`${control} ${className}`} {...props}>
      {options.map((option) => (
        <option key={option}>{option}</option>
      ))}
    </select>
  );
}

export function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-semibold">{label}</span>
      {children}
    </label>
  );
}

export function StatusLabel({ status }: { status: Status }) {
  return (
    <span className={`inline-flex items-center gap-2 ${status === "Active" ? "" : "text-slate"}`}>
      <span aria-hidden className={`size-2.5 rounded-full border-2 border-current ${status === "Active" ? "bg-current" : ""}`} />
      {status}
    </span>
  );
}
