"use client";
import * as React from "react";
import { cn } from "../lib/utils";

export type TableColumn = { key: string; label: React.ReactNode; align?: "left" | "right" | "center"; width?: string };
export type TableRow = { id: string; cells: React.ReactNode[] };

/** Polaris IndexTable: toolbar-ready table with checkbox column, zebra-free hairline rows and hover. */
export function Table({
  columns,
  rows,
  selectable = true,
  onRowClick,
  empty,
  className,
}: {
  columns: TableColumn[];
  rows: TableRow[];
  selectable?: boolean;
  onRowClick?: (id: string) => void;
  empty?: React.ReactNode;
  className?: string;
}) {
  const [picked, setPicked] = React.useState<string[]>([]);
  const all = rows.length > 0 && picked.length === rows.length;
  const toggle = (id: string) => setPicked((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]));
  return (
    <div className={cn("w-full overflow-x-auto", className)}>
      <table className="w-full border-collapse text-left">
        <thead>
          <tr className="h-10 border-b border-border-secondary bg-surface-subtle text-body-sm font-medium text-content-secondary">
            {selectable ? (
              <th className="w-10 pl-4">
                <input
                  type="checkbox"
                  aria-label="Select all rows"
                  checked={all}
                  onChange={() => setPicked(all ? [] : rows.map((r) => r.id))}
                  className="size-4 cursor-pointer appearance-none rounded-xs border border-border-control bg-surface-card checked:bg-accent"
                />
              </th>
            ) : null}
            {columns.map((c) => (
              <th key={c.key} style={{ width: c.width }} className={cn("px-3 font-medium", c.align === "right" && "text-right", c.align === "center" && "text-center")}>
                {c.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.length === 0 ? (
            <tr>
              <td colSpan={columns.length + (selectable ? 1 : 0)} className="px-4 py-8 text-center text-body-md text-content-secondary">
                {empty ?? "No items yet"}
              </td>
            </tr>
          ) : (
            rows.map((r) => (
              <tr
                key={r.id}
                onClick={() => onRowClick?.(r.id)}
                className={cn("h-14 border-b border-border-secondary text-body-md text-content-primary transition-colors last:border-b-0 hover:bg-surface-hover", onRowClick && "cursor-pointer", picked.includes(r.id) && "bg-surface-selected")}
              >
                {selectable ? (
                  <td className="pl-4" onClick={(e) => e.stopPropagation()}>
                    <input
                      type="checkbox"
                      aria-label={`Select row ${r.id}`}
                      checked={picked.includes(r.id)}
                      onChange={() => toggle(r.id)}
                      className="size-4 cursor-pointer appearance-none rounded-xs border border-border-control bg-surface-card checked:bg-accent"
                    />
                  </td>
                ) : null}
                {r.cells.map((cell, i) => (
                  <td key={i} className={cn("px-3", columns[i]?.align === "right" && "text-right", columns[i]?.align === "center" && "text-center")}>
                    {cell}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
