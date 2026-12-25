import { STATUSES, type Release, type Status } from "../../types";
import { isUpcoming } from "../../lib/releaseUtils";
import CoverArt from "../releases/CoverArt";

interface Props {
  releases: Release[];
  selected: Status | "All";
  onSelect: (s: Status | "All") => void;
}

const fan = [
  "-rotate-12 translate-y-3",
  "z-10 -mx-8",
  "rotate-12 translate-y-3",
];

export default function SummaryStats({ releases, selected, onSelect }: Props) {
  const upcoming = releases
    .filter(isUpcoming)
    .sort((a, b) => a.date.localeCompare(b.date));

  return (
    <section
      aria-label="Summary"
      className="mt-6 overflow-hidden rounded-3xl border border-line bg-linear-to-br from-[#262b45] via-surface to-ink"
    >
      <div className="flex items-center justify-between gap-6 p-6 sm:px-8">
        <div>
          <h2 className="font-display text-3xl leading-tight sm:text-5xl">
            {upcoming.length} {upcoming.length === 1 ? "release" : "releases"}{" "}
            on the way
          </h2>
          <p className="mt-2 text-muted">
            {releases.length} in total across songs and short films
          </p>
        </div>
        <div className="hidden shrink-0 pr-4 md:flex" aria-hidden="true">
          {upcoming.slice(0, 3).map((r, i) => (
            <div
              key={r.id}
              className={`size-32 overflow-hidden rounded-xl border border-white/20 shadow-xl shadow-black/60 ${fan[i]}`}
            >
              <CoverArt release={r} className="size-full" />
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-px border-t border-line bg-line md:grid-cols-4">
        {STATUSES.map((s) => {
          const count = releases.filter((r) => r.status === s).length;
          const share = releases.length ? (count / releases.length) * 100 : 0;
          return (
            <button
              key={s}
              aria-pressed={selected === s}
              onClick={() => onSelect(selected === s ? "All" : s)}
              className="bg-ink px-5 py-4 text-left transition hover:bg-surface aria-pressed:bg-line"
            >
              <span className="flex items-baseline justify-between gap-2">
                <span className="text-sm text-muted">{s}</span>
                <span className="font-display text-3xl tabular-nums">
                  {count}
                </span>
              </span>
              <span className="mt-2 block h-1 rounded-full bg-line">
                <span
                  className="block h-full rounded-full bg-accent transition-all duration-500"
                  style={{ width: `${share}%` }}
                />
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
