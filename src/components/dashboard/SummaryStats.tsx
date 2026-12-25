import { STATUSES, type Status, type Release } from "../../types";
import { tone } from "../ui/statusColors";
interface Props {
  releases: Release[];
  selected: Status | "All";
  onSelect: (s: Status | "All") => void;
}
export default function SummaryStats({ releases, selected, onSelect }: Props) {
  return (
    <div
      role="group"
      aria-label="Filter by status"
      className="mb-4 grid grid-cols-[1fr_1.2fr_.85fr_1fr] divide-x divide-line rounded-xl border border-line bg-surface/60 sm:grid-cols-4 md:mb-5"
    >
      {STATUSES.map((status) => {
        const count = releases.filter((r) => r.status === status).length;
        const share = releases.length ? count / releases.length : 0;
        return (
          <button
            key={status}
            aria-label={`${status}, ${count} ${count === 1 ? "release" : "releases"}`}
            aria-pressed={selected === status}
            onClick={() => onSelect(selected === status ? "All" : status)}
            className="group relative flex min-w-0 flex-col items-center justify-center min-h-11 gap-0.5 py-1 text-muted transition-colors first:rounded-l-xl last:rounded-r-xl hover:bg-white/5 hover:text-paper aria-pressed:bg-white/10 aria-pressed:text-paper sm:flex-row sm:gap-2 sm:min-h-10"
          >
            <span className="text-base leading-none font-medium tabular-nums text-paper sm:text-lg">
              {count}
            </span>
            <span className="text-[clamp(.675rem,3vw,.8rem)] leading-tight sm:text-sm">
              {status === "In Production" ? (
                <>
                  <span className="sm:hidden">Production</span>
                  <span className="hidden sm:inline">{status}</span>
                </>
              ) : status}
            </span>
            <span className="absolute inset-x-2 bottom-0 h-0.5 rounded-full bg-line sm:inset-x-5">
              <span
                className={`block h-full origin-left rounded-full transition-transform duration-500 ${tone[status]}`}
                style={{ transform: `scaleX(${share})` }}
              />
            </span>
          </button>
        );
      })}
    </div>
  );
}
