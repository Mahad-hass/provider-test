"use client";

import { ArrowDown, ArrowUp, ChevronLeft, ChevronRight, ChevronsUpDown, Pencil, Search } from "lucide-react";
import { useState, type ReactNode } from "react";
import { Button, Input, Select } from "@/components/ui";
import type { Status } from "@/lib/types";

export type Column<T> = {
  header: string;
  /** The plain value, used for searching and sorting. */
  value: (row: T) => string | number;
  /** How to show it, if not just the plain value. */
  render?: (row: T) => ReactNode;
  align?: "right";
};

type Props<T> = {
  rows: T[];
  columns: Column<T>[];
  noun: string; // plural, such as "patients"
  rowName: (row: T) => string;
  onEdit: (row: T) => void;
};

const PAGE_SIZE = 10;

export function DataTable<T extends { id: number; status: Status }>({ rows, columns, noun, rowName, onEdit }: Props<T>) {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All");
  const [sort, setSort] = useState({ column: 0, descending: false });
  const [page, setPage] = useState(0);

  // 1. Filter
  const term = search.trim().toLowerCase();
  const matches = rows.filter(
    (row) =>
      (status === "All" || row.status === status) &&
      columns.some((column) => String(column.value(row)).toLowerCase().includes(term)),
  );

  // 2. Sort
  const { value } = columns[sort.column];
  const sorted = [...matches].sort((a, b) => {
    const [x, y] = [value(a), value(b)];
    const order = typeof x === "number" && typeof y === "number" ? x - y : String(x).localeCompare(String(y));
    return sort.descending ? -order : order;
  });

  // 3. Take one page
  const lastPage = Math.max(0, Math.ceil(sorted.length / PAGE_SIZE) - 1);
  const currentPage = Math.min(page, lastPage);
  const start = currentPage * PAGE_SIZE;
  const visible = sorted.slice(start, start + PAGE_SIZE);

  function changeSort(column: number) {
    setSort({ column, descending: sort.column === column && !sort.descending });
    setPage(0);
  }

  return (
    <section aria-label={noun}>
      <div className="flex flex-wrap gap-3">
        <div className="relative min-w-0 flex-1 basis-60 sm:max-w-sm">
          <Search size={18} aria-hidden className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-slate" />
          <Input
            type="search"
            aria-label={`Search ${noun}`}
            placeholder={`Search ${noun}`}
            className="pl-10"
            value={search}
            onChange={(event) => {
              setSearch(event.target.value);
              setPage(0);
            }}
          />
        </div>
        <div className="w-36">
          <Select
            aria-label="Filter by status"
            options={["All", "Active", "Inactive"]}
            value={status}
            onChange={(event) => {
              setStatus(event.target.value);
              setPage(0);
            }}
          />
        </div>
      </div>

      <div className="mt-5 overflow-x-auto border-y border-line">
        <table className="w-full text-left text-[15px] whitespace-nowrap">
          <thead className="bg-wash">
            <tr>
              {columns.map((column, index) => {
                const active = sort.column === index;
                const Icon = !active ? ChevronsUpDown : sort.descending ? ArrowDown : ArrowUp;
                return (
                  <th
                    key={column.header}
                    scope="col"
                    aria-sort={!active ? undefined : sort.descending ? "descending" : "ascending"}
                    className={column.align === "right" ? "text-right" : ""}
                  >
                    <button type="button" className="inline-flex h-11 items-center gap-1 px-2.5 font-semibold" onClick={() => changeSort(index)}>
                      {column.header}
                      <Icon size={14} aria-hidden className={active ? "" : "text-field"} />
                    </button>
                  </th>
                );
              })}
              <th scope="col">
                <span className="sr-only">Actions</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {visible.map((row) => (
              <tr key={row.id} className="border-t border-line hover:bg-wash">
                {columns.map((column, index) => (
                  <td
                    key={column.header}
                    className={`h-13 px-2.5 tabular-nums ${column.align === "right" ? "text-right" : ""} ${index === 0 ? "font-semibold" : ""}`}
                  >
                    {column.render ? column.render(row) : column.value(row)}
                  </td>
                ))}
                <td className="px-1 text-right">
                  <button
                    type="button"
                    aria-label={`Edit ${rowName(row)}`}
                    className="inline-grid size-11 place-items-center rounded-md hover:bg-line"
                    onClick={() => onEdit(row)}
                  >
                    <Pencil size={17} aria-hidden />
                  </button>
                </td>
              </tr>
            ))}
            {visible.length === 0 && (
              <tr>
                <td colSpan={columns.length + 1} className="px-3 py-14 text-center text-slate">
                  No {noun} match. Try a different search or status.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="mt-4 flex items-center justify-between gap-3">
        <p className="text-sm text-slate" aria-live="polite">
          {sorted.length === 0 ? `0 ${noun}` : `${start + 1}–${start + visible.length} of ${sorted.length} ${noun}`}
        </p>
        <div className="flex gap-2">
          <Button variant="secondary" aria-label="Previous page" disabled={currentPage === 0} onClick={() => setPage(currentPage - 1)}>
            <ChevronLeft size={18} aria-hidden />
          </Button>
          <Button variant="secondary" aria-label="Next page" disabled={currentPage === lastPage} onClick={() => setPage(currentPage + 1)}>
            <ChevronRight size={18} aria-hidden />
          </Button>
        </div>
      </div>
    </section>
  );
}
