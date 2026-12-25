import { useState } from "react";
import { CalendarDays, ChevronDown } from "lucide-react";
import type { Release } from "../../types";
import { formatDate, formatMonth } from "../../lib/dates";
import { isUpcoming } from "../../lib/releaseUtils";
import CoverArt from "../releases/CoverArt";
export default function ReleaseTimeline({
  releases,
  onOpen,
}: {
  releases: Release[];
  onOpen: (r: Release) => void;
}) {
  const [open, setOpen] = useState(false);
  const upcoming = releases
    .filter(isUpcoming)
    .sort((a, b) => a.date.localeCompare(b.date));
  const heading = (
    <>
      <CalendarDays size={18} className="text-accent" />
      Coming up<span className="text-muted text-sm">{upcoming.length}</span>
    </>
  );
  return (
    <aside className="rounded-2xl bg-surface px-4 md:px-5 md:h-80 flex flex-col">
      <button
        className="flex md:hidden gap-3 items-center py-3 text-sm"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        {heading}
        <ChevronDown
          className={`ml-auto transition ${open ? "rotate-180" : ""}`}
          size={16}
        />
      </button>
      <h2 className="hidden md:flex items-center gap-3 py-5 text-lg font-medium">
        {heading}
      </h2>
      <div
        className={`min-h-0 overflow-y-auto pb-2 md:block ${open ? "block" : "hidden"}`}
      >
        {!upcoming.length && (
          <p className="text-sm text-muted">Nothing scheduled.</p>
        )}
        {upcoming.map((r, i) => (
          <button
            key={r.id}
            onClick={() => onOpen(r)}
            className="group w-full flex items-center gap-3 text-left border-t border-line py-2.5 focus-visible:-outline-offset-2"
          >
            <CoverArt release={r} className="size-9 shrink-0 rounded-md" />
            <span className="min-w-0 flex-1">
              {(!i ||
                formatMonth(upcoming[i - 1].date) !== formatMonth(r.date)) && (
                <span className="sr-only">{formatMonth(r.date)}</span>
              )}
              <span className="block truncate text-sm font-medium group-hover:text-accent">
                {r.title}
              </span>
              <span className="block text-xs text-muted">{r.type}</span>
            </span>
            <time
              dateTime={r.date}
              title={formatDate(r.date)}
              className="text-xs text-accent"
            >
              {formatDate(r.date).slice(0, -5)}
            </time>
          </button>
        ))}
      </div>
    </aside>
  );
}
