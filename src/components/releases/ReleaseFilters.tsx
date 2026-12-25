import { ArrowDownUp } from "lucide-react";
import { STATUSES, TYPES } from "../../types";
import type { Filters } from "../../lib/releaseUtils";

export default function ReleaseFilters({
  filters,
  onChange,
}: {
  filters: Filters;
  onChange: (f: Filters) => void;
}) {
  const set = (patch: Partial<Filters>) => onChange({ ...filters, ...patch });

  return (
    <div className="space-y-3">
      <div className="flex gap-1" role="group" aria-label="View">
        {(["All", "Upcoming", "Past"] as const).map((v) => (
          <button
            key={v}
            aria-pressed={filters.view === v}
            onClick={() => set({ view: v })}
            className="rounded-md px-4 py-2 text-sm text-muted aria-pressed:bg-surface aria-pressed:text-paper"
          >
            {v}
          </button>
        ))}
      </div>
      <div className="grid grid-cols-2 gap-2 md:grid-cols-[1fr_auto_auto_auto]">
        <input
          type="search"
          aria-label="Search by title"
          placeholder="Search by title"
          className="field col-span-2 md:col-span-1"
          value={filters.query}
          onChange={(e) => set({ query: e.target.value })}
        />
        <select
          aria-label="Type"
          className="field"
          value={filters.type}
          onChange={(e) => set({ type: e.target.value as Filters["type"] })}
        >
          <option value="All">All types</option>
          {TYPES.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
        <select
          aria-label="Status"
          className="field"
          value={filters.status}
          onChange={(e) => set({ status: e.target.value as Filters["status"] })}
        >
          <option value="All">All statuses</option>
          {STATUSES.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
        <button
          className="btn col-span-2 md:col-span-1"
          onClick={() => set({ sort: filters.sort === "asc" ? "desc" : "asc" })}
        >
          <ArrowDownUp size={16} />
          {filters.sort === "asc" ? "Oldest first" : "Latest first"}
        </button>
      </div>
    </div>
  );
}
