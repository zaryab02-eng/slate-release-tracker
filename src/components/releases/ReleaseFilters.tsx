import { useState } from "react";
import { ArrowDownUp, Search, SlidersHorizontal } from "lucide-react";
import { TYPES, type Release } from "../../types";
import { defaultFilters, type Filters } from "../../lib/releaseUtils";
import SummaryStats from "../dashboard/SummaryStats";

export default function ReleaseFilters({
  filters,
  onChange,
  releases,
}: {
  filters: Filters;
  onChange: (f: Filters) => void;
  releases: Release[];
}) {
  const [expanded, toggle] = useState(false);
  const set = (patch: Partial<Filters>) => onChange({ ...filters, ...patch });
  const active = filters.type !== "All";
  return (
    <>
      <SummaryStats
        releases={releases}
        selected={filters.status}
        onSelect={(status) => set({ status })}
      />
      <div className="flex flex-wrap items-center gap-2 mb-3 md:mb-5">
        <h2 className="font-display text-3xl sm:text-4xl mr-auto">
          Releases{" "}
          <span className="align-middle font-sans text-sm text-muted">
            {releases.length}
          </span>
        </h2>
        <label className="relative order-last w-full sm:order-none sm:w-56">
          <Search size={16} className="absolute left-3 top-3 text-muted" />
          <input
            type="search"
            aria-label="Search by title"
            placeholder="Search releases"
            className="field h-10 pl-10 sm:text-sm"
            value={filters.query}
            onChange={(e) => set({ query: e.target.value })}
          />
        </label>
        <button
          aria-expanded={expanded}
          aria-label="Filters"
          className={`btn rounded-xl px-3 ${active || expanded ? "border-accent text-accent" : ""}`}
          onClick={() => toggle(!expanded)}
        >
          <SlidersHorizontal size={16} />
          <span className="hidden sm:inline">Filters</span>
        </button>
        <button
          aria-label="Toggle date order"
          className="btn rounded-xl px-3"
          onClick={() => set({ sort: filters.sort === "asc" ? "desc" : "asc" })}
        >
          <ArrowDownUp size={16} />
          <span className="hidden sm:inline">
            {filters.sort === "asc" ? "Oldest first" : "Latest first"}
          </span>
        </button>
      </div>
      {expanded && (
        <div className="filter-panel mb-3 flex gap-2">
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
          <button className="btn" onClick={() => onChange(defaultFilters)}>
            Reset
          </button>
        </div>
      )}
      <div
        className="flex items-center gap-6 border-b border-line"
        role="group"
        aria-label="View"
      >
        {(["All", "Upcoming", "Past"] as const).map((v) => (
          <button
            key={v}
            aria-pressed={filters.view === v}
            onClick={() => set({ view: v })}
            className="border-b-2 border-transparent pb-3 pt-1 text-sm font-medium text-muted transition hover:text-paper aria-pressed:text-accent aria-pressed:border-accent"
          >
            {v}
          </button>
        ))}
      </div>
    </>
  );
}
