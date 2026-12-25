import type { Release } from "../../types";
import { daysUntil, formatDate } from "../../lib/dates";
import { isUpcoming } from "../../lib/releaseUtils";
import CoverArt from "../releases/CoverArt";
import StatusBadge from "../ui/StatusBadge";

export default function NextReleaseCard({ releases }: { releases: Release[] }) {
  const next = releases
    .filter(isUpcoming)
    .sort((a, b) => a.date.localeCompare(b.date))[0];
  if (!next)
    return (
      <p className="rounded-2xl border border-line p-8 text-muted">
        No upcoming release. Add one to start a countdown.
      </p>
    );

  const days = daysUntil(next.date);

  return (
    <section
      aria-label="Next release"
      className="relative overflow-hidden rounded-2xl ring-1 ring-white/10"
    >
      <CoverArt release={next} className="absolute inset-0 size-full" />
      <div className="relative flex h-full min-h-72 flex-col justify-between gap-8 bg-linear-to-t from-ink via-ink/60 to-ink/10 p-6">
        <div className="self-start rounded-full bg-ink/80 px-4 py-2">
          <StatusBadge status={next.status} />
        </div>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="min-w-0">
            <h2 className="font-display text-3xl leading-tight break-words sm:text-4xl">
              {next.title}
            </h2>
            <p className="mt-1 text-paper/80">
              Next release: {next.type}, {formatDate(next.date)}
            </p>
          </div>
          <p className="shrink-0 font-display leading-none text-accent">
            <span className="text-6xl font-light tabular-nums">{days}</span>
            <span className="ml-2 text-xl">{days === 1 ? "day" : "days"}</span>
          </p>
        </div>
      </div>
    </section>
  );
}
