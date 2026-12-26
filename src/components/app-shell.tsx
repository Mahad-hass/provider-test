"use client";

import { CalendarDays, ChartColumn, ClipboardCheck, IdCard, Landmark, Menu, ReceiptText, Users, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, type ReactNode } from "react";

// Give an item an `href` once its screen exists.
const navItems = [
  { label: "Patients", icon: Users, href: "/patients" },
  { label: "Employees", icon: IdCard, href: "/employees" },
  { label: "Payers", icon: Landmark },
  { label: "Schedule", icon: CalendarDays },
  { label: "Timesheets", icon: ClipboardCheck },
  { label: "Claims", icon: ReceiptText },
  { label: "Reports", icon: ChartColumn },
];

export function AppShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="min-h-dvh lg:grid lg:grid-cols-[232px_minmax(0,1fr)]">
      <aside className="bg-ink text-white lg:sticky lg:top-0 lg:h-dvh">
        <div className="flex h-16 items-center justify-between px-5">
          <Link href="/patients" className="text-xl font-bold focus-visible:outline-white">
            Carebook
          </Link>
          <button
            type="button"
            className="grid size-11 place-items-center rounded-md focus-visible:outline-white lg:hidden"
            aria-expanded={menuOpen}
            aria-controls="main-nav"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        <nav id="main-nav" aria-label="Main" className={`${menuOpen ? "block" : "hidden"} px-3 pb-4 lg:block lg:pt-2`}>
          <ul className="space-y-1">
            {navItems.map(({ label, icon: Icon, href }) => {
              const base = "flex h-11 items-center gap-3 rounded-md px-3 text-[15px]";
              if (!href) {
                return (
                  <li key={label} className={`${base} text-white/60`}>
                    <Icon size={18} aria-hidden />
                    {label}
                    <span className="ml-auto text-[13px]">Later</span>
                  </li>
                );
              }
              const current = pathname.startsWith(href);
              return (
                <li key={label}>
                  <Link
                    href={href}
                    aria-current={current ? "page" : undefined}
                    onClick={() => setMenuOpen(false)}
                    className={`${base} font-semibold focus-visible:outline-white ${
                      current ? "bg-signal text-ink" : "text-white hover:bg-white/10"
                    }`}
                  >
                    <Icon size={18} aria-hidden />
                    {label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </aside>

      <main className="min-w-0 px-4 py-6 sm:px-8 sm:py-8">{children}</main>
    </div>
  );
}
