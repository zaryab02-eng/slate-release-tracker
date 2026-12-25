import type { Release } from "../../types";
import { formatDate, formatMonth } from "../../lib/dates";
import { isUpcoming } from "../../lib/releaseUtils";

export default function ReleaseTimeline({ releases }: { releases: Release[] }) {
  const upcoming = releases
    .filter(isUpcoming)
    .sort((a, b) => a.date.localeCompare(b.date));
  const months = [...new Set(upcoming.map((r) => formatMonth(r.date)))];

  return (
    <aside
      tabIndex={0}
      aria-label="Coming up"
      className="max-h-80 overflow-y-auto rounded-2xl border border-line bg-surface p-5 lg:h-0 lg:max-h-none lg:min-h-full"
    >
      <h2 className="font-display text-xl">Coming up</h2>
      {!months.length && (
        <p className="mt-2 text-sm text-muted">Nothing scheduled.</p>
      )}
      {months.map((month) => (
        <section key={month} className="mt-4">
          <h3 className="text-sm text-accent">{month}</h3>
          <ul className="mt-1 border-l border-line">
            {upcoming
              .filter((r) => formatMonth(r.date) === month)
              .map((r) => (
                <li key={r.id} className="py-1.5 pl-3">
                  <p className="text-sm break-words">{r.title}</p>
                  <p className="text-sm text-muted">{formatDate(r.date)}</p>
                </li>
              ))}
          </ul>
        </section>
      ))}
    </aside>
  );
}
