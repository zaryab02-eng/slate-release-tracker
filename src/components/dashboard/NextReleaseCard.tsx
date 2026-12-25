import { ArrowUpRight, Disc3, Film } from "lucide-react";
import type { Release } from "../../types";
import { daysUntil, formatDate } from "../../lib/dates";
import { isUpcoming } from "../../lib/releaseUtils";
import CoverArt from "../releases/CoverArt";
import StatusBadge from "../ui/StatusBadge";

export default function NextReleaseCard({
  releases,
  onOpen,
}: {
  releases: Release[];
  onOpen: (r: Release) => void;
}) {
  const next = releases
    .filter(isUpcoming)
    .sort((a, b) => a.date.localeCompare(b.date))[0];
  if (!next)
    return (
      <p className="rounded-2xl bg-surface p-8 text-muted">
        No upcoming release. Add one to start a countdown.
      </p>
    );
  const days = daysUntil(next.date);
  const Icon = next.type === "Song" ? Disc3 : Film;
  return (
    <button
      onClick={() => onOpen(next)}
      className="group relative isolate overflow-hidden rounded-2xl text-left text-white"
    >
      <CoverArt
        release={next}
        className="feature-art absolute inset-0 -z-10 size-full"
      />
      <span className="feature flex min-h-56 md:min-h-80 flex-col justify-between gap-8 p-5 lg:p-9">
        <span className="flex justify-between items-center">
          <span className="flex items-center gap-3 text-sm font-medium">
            Next release{" "}
            <span className="rounded-full bg-black/40 backdrop-blur-md border border-white/20 px-3 py-1 text-xs">
              {days === 0
                ? "Today"
                : `In ${days} ${days === 1 ? "day" : "days"}`}
            </span>
          </span>
          <span className="rounded-full bg-black/25 border border-white/30 p-2 transition group-hover:bg-white group-hover:text-ink">
            <ArrowUpRight size={18} />
          </span>
        </span>
        <span>
          <span className="block font-display text-[clamp(2.1rem,5vw,4.6rem)] tracking-[-0.045em] leading-none wrap-anywhere">
            {next.title}
          </span>
          <span className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm">
            <Icon size={16} />
            {next.type}
            <span className="border-x border-white/35 px-3">
              {formatDate(next.date)}
            </span>
            <StatusBadge status={next.status} />
          </span>
        </span>
      </span>
    </button>
  );
}
